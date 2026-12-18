import { getD1 } from "@/lib/cloudflare/d1";

export type AgentTaskType =
  | "new_category"
  | "new_product"
  | "repair_image"
  | "repair_brochure"
  | "enrich_consumables"
  | "optimize_monetization"
  | "infra_upgrade_alert";

export type AgentRole =
  | "ms-orchestrator"
  | "ms-category"
  | "ms-product"
  | "ms-images"
  | "ms-brochures"
  | "ms-revenue"
  | "ms-qa";

export type MonetizationStream =
  | "consumables_affiliate"
  | "lead_gen"
  | "display_ads"
  | "oem_sponsorship"
  | "data_api";

export type MonetizationEventType =
  | "impression"
  | "click"
  | "rfq"
  | "conversion"
  | "settled_revenue";

export interface BudgetPolicy {
  reinvestmentRate: number;
  upgradeThresholdInr: number;
  cloudflareTier: "free" | "paid";
  autoDeploy: boolean;
  maxModelsPerWeeklyBatch: number;
}

const DEFAULT_POLICY: BudgetPolicy = {
  reinvestmentRate: 0.25,
  upgradeThresholdInr: 1700,
  cloudflareTier: "free",
  autoDeploy: true,
  maxModelsPerWeeklyBatch: 15,
};

function makeId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

export async function getBudgetPolicy(): Promise<BudgetPolicy> {
  try {
    const d1 = getD1();
    const row = await d1
      .prepare(`SELECT value_json FROM system_state WHERE key = 'budget_policy'`)
      .first<{ value_json: string }>();
    if (!row?.value_json) return DEFAULT_POLICY;
    return { ...DEFAULT_POLICY, ...JSON.parse(row.value_json) };
  } catch {
    return DEFAULT_POLICY;
  }
}

export async function enqueueAgentTask(input: {
  taskType: AgentTaskType;
  targetSlug: string;
  priority?: number;
  assignedAgent: AgentRole;
  payload?: Record<string, unknown>;
}): Promise<{ id: string; created: boolean }> {
  const d1 = getD1();
  const existing = await d1
    .prepare(
      `SELECT id FROM agent_tasks WHERE task_type = ? AND target_slug = ? AND status IN ('pending', 'in_progress') LIMIT 1`
    )
    .bind(input.taskType, input.targetSlug)
    .first<{ id: string }>();

  if (existing?.id) {
    return { id: existing.id, created: false };
  }

  const id = makeId("task");
  await d1
    .prepare(
      `INSERT INTO agent_tasks (id, task_type, target_slug, priority, status, assigned_agent, payload_json)
       VALUES (?, ?, ?, ?, 'pending', ?, ?)`
    )
    .bind(
      id,
      input.taskType,
      input.targetSlug,
      input.priority ?? 50,
      input.assignedAgent,
      JSON.stringify(input.payload || {})
    )
    .run();

  return { id, created: true };
}

export async function updateAgentTaskStatus(input: {
  id: string;
  status: "pending" | "in_progress" | "done" | "failed" | "skipped";
  result?: Record<string, unknown>;
}): Promise<void> {
  const d1 = getD1();
  const completedClause =
    input.status === "done" || input.status === "failed" || input.status === "skipped"
      ? ", completed_at = datetime('now')"
      : "";

  await d1
    .prepare(
      `UPDATE agent_tasks
       SET status = ?, result_json = COALESCE(?, result_json), updated_at = datetime('now')${completedClause}
       WHERE id = ?`
    )
    .bind(input.status, input.result ? JSON.stringify(input.result) : null, input.id)
    .run();
}

export async function logSearchQuery(query: string, resultCount: number): Promise<void> {
  try {
    const trimmed = query.trim();
    if (trimmed.length < 2) return;

    const d1 = getD1();
    const normalized = trimmed.toLowerCase().replace(/\s+/g, " ");
    await d1
      .prepare(
        `INSERT INTO search_logs (id, query, normalized_query, result_count) VALUES (?, ?, ?, ?)`
      )
      .bind(makeId("srch"), trimmed.slice(0, 120), normalized.slice(0, 120), resultCount)
      .run();

    if (resultCount === 0 && normalized.length >= 3) {
      const countRow = await d1
        .prepare(
          `SELECT COUNT(*) as cnt FROM search_logs WHERE normalized_query = ? AND result_count = 0`
        )
        .bind(normalized)
        .first<{ cnt: number }>();

      if (Number(countRow?.cnt || 0) >= 2) {
        const targetSlug = slugify(normalized);
        if (targetSlug) {
          await enqueueAgentTask({
            taskType: "new_product",
            targetSlug,
            priority: 75,
            assignedAgent: "ms-product",
            payload: {
              demandQuery: trimmed,
              zeroResultCount: Number(countRow?.cnt || 2),
              source: "search_demand",
            },
          });
        }
      }
    }
  } catch (err) {
    console.warn("Search telemetry skipped:", err);
  }
}

export async function dispatchLeadForQuote(input: {
  quoteRequestId: string;
  equipmentModelId?: string;
  city: string;
  requestType?: string;
  companyName?: string;
}): Promise<{ dispatchId: string; leadScore: number; matchedDealerId: string | null }> {
  const d1 = getD1();
  let categorySlug: string | null = null;

  if (input.equipmentModelId) {
    const catRow = await d1
      .prepare(
        `SELECT c.slug as category_slug
         FROM equipment_models m
         INNER JOIN categories c ON c.id = m.category_id
         WHERE m.id = ?`
      )
      .bind(input.equipmentModelId)
      .first<{ category_slug: string }>();
    categorySlug = catRow?.category_slug || null;
  }

  let leadScore = 40;
  if (input.companyName && input.companyName.trim().length > 1) leadScore += 20;
  if (input.equipmentModelId) leadScore += 20;
  if ((input.requestType || "").toLowerCase().includes("quote")) leadScore += 10;
  if (/(pune|mumbai|delhi|ncr|chennai|bengaluru|bangalore|ahmedabad|hyderabad|coimbatore|rajkot|surat)/i.test(input.city)) {
    leadScore += 10;
  }
  leadScore = Math.min(leadScore, 100);

  let matchedDealer: { id: string; lead_price_inr: number } | null = null;
  if (categorySlug) {
    matchedDealer = await d1
      .prepare(
        `SELECT id, lead_price_inr
         FROM dealers
         WHERE is_active = 1
           AND (category_slug = ? OR category_slug = 'all')
           AND (LOWER(city) = LOWER(?) OR LOWER(city) = 'all india')
         ORDER BY CASE WHEN LOWER(city) = LOWER(?) THEN 0 ELSE 1 END, credit_balance_inr DESC
         LIMIT 1`
      )
      .bind(categorySlug, input.city, input.city)
      .first<{ id: string; lead_price_inr: number }>();
  }

  const policyRow = await d1
    .prepare(`SELECT value_json FROM system_state WHERE key = 'monetization_config'`)
    .first<{ value_json: string }>();
  const baseLeadValue = policyRow?.value_json
    ? Number(JSON.parse(policyRow.value_json).leadBaseValueInr || 250)
    : 250;

  const estimatedValue = matchedDealer ? Number(matchedDealer.lead_price_inr) : baseLeadValue;
  const dispatchId = makeId("disp");

  await d1
    .prepare(
      `INSERT INTO lead_dispatches (
        id, quote_request_id, dealer_id, category_slug, city, lead_score, estimated_value_inr, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      dispatchId,
      input.quoteRequestId,
      matchedDealer?.id || null,
      categorySlug,
      input.city,
      leadScore,
      estimatedValue,
      matchedDealer ? "routed" : "unmatched"
    )
    .run();

  await recordMonetizationEvent({
    stream: "lead_gen",
    eventType: "rfq",
    modelId: input.equipmentModelId,
    categorySlug: categorySlug || undefined,
    revenueInr: 0,
    metadata: { quoteRequestId: input.quoteRequestId, dispatchId, leadScore, city: input.city },
  });

  if (!matchedDealer && categorySlug) {
    await enqueueAgentTask({
      taskType: "optimize_monetization",
      targetSlug: `dealer-coverage-${categorySlug}-${slugify(input.city)}`,
      priority: 65,
      assignedAgent: "ms-revenue",
      payload: { reason: "unmatched_quote_lead", categorySlug, city: input.city, leadScore },
    });
  }

  return {
    dispatchId,
    leadScore,
    matchedDealerId: matchedDealer?.id || null,
  };
}

export async function recordMonetizationEvent(input: {
  stream: MonetizationStream;
  eventType: MonetizationEventType;
  modelId?: string;
  categorySlug?: string;
  revenueInr?: number;
  metadata?: Record<string, unknown>;
}): Promise<{ eventId: string; allocatedAgentBudgetInr: number }> {
  const d1 = getD1();
  const eventId = makeId("mon");
  const revenueInr = Number(input.revenueInr || 0);

  await d1
    .prepare(
      `INSERT INTO monetization_events (id, stream, event_type, model_id, category_slug, metadata_json, revenue_inr)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      eventId,
      input.stream,
      input.eventType,
      input.modelId || null,
      input.categorySlug || null,
      JSON.stringify(input.metadata || {}),
      revenueInr
    )
    .run();

  let allocatedAgentBudgetInr = 0;

  if (input.eventType === "settled_revenue" && revenueInr > 0) {
    const policy = await getBudgetPolicy();
    allocatedAgentBudgetInr = Math.round(revenueInr * policy.reinvestmentRate * 100) / 100;

    await d1
      .prepare(
        `INSERT INTO agent_budget_ledger (id, entry_type, amount_inr, stream, notes, approved_by)
         VALUES (?, 'revenue_credit', ?, ?, ?, 'system')`
      )
      .bind(makeId("led"), revenueInr, input.stream, `Settled revenue event ${eventId}`)
      .run();

    if (allocatedAgentBudgetInr > 0) {
      await d1
        .prepare(
          `INSERT INTO agent_budget_ledger (id, entry_type, amount_inr, stream, notes, approved_by)
           VALUES (?, 'reinvestment_allocation', ?, ?, ?, 'autonomous_policy')`
        )
        .bind(
          makeId("led"),
          allocatedAgentBudgetInr,
          input.stream,
          `${Math.round(policy.reinvestmentRate * 100)}% reinvestment from ${eventId}`
        )
        .run();
    }

    const totalRevenueRow = await d1
      .prepare(
        `SELECT COALESCE(SUM(amount_inr), 0) as total FROM agent_budget_ledger WHERE entry_type = 'revenue_credit'`
      )
      .first<{ total: number }>();

    if (
      policy.cloudflareTier === "free" &&
      Number(totalRevenueRow?.total || 0) >= policy.upgradeThresholdInr
    ) {
      await enqueueAgentTask({
        taskType: "infra_upgrade_alert",
        targetSlug: "cloudflare-workers-paid-upgrade",
        priority: 95,
        assignedAgent: "ms-orchestrator",
        payload: {
          settledRevenueInr: Number(totalRevenueRow?.total || 0),
          thresholdInr: policy.upgradeThresholdInr,
          recommendation: "Approve $5/mo Cloudflare Workers Paid upgrade",
        },
      });
    }
  }

  return { eventId, allocatedAgentBudgetInr };
}

export async function runCatalogHealthAudit(): Promise<{
  queuedTasks: number;
  missingImages: number;
  missingBrochures: number;
  missingConsumables: number;
  unmatchedDemandQueries: number;
}> {
  const d1 = getD1();
  let queuedTasks = 0;

  const { results: missingImages } = await d1
    .prepare(
      `SELECT m.id, m.slug, m.model_code, c.slug as category_slug
       FROM equipment_models m
       INNER JOIN categories c ON c.id = m.category_id
       WHERE m.image_url IS NULL OR m.image_url = ''`
    )
    .all<any>();

  for (const row of missingImages || []) {
    const res = await enqueueAgentTask({
      taskType: "repair_image",
      targetSlug: row.slug,
      priority: 85,
      assignedAgent: "ms-images",
      payload: { modelId: row.id, modelCode: row.model_code, categorySlug: row.category_slug },
    });
    if (res.created) queuedTasks++;
  }

  const { results: missingBrochures } = await d1
    .prepare(
      `SELECT m.id, m.slug, m.model_code, c.slug as category_slug
       FROM equipment_models m
       INNER JOIN categories c ON c.id = m.category_id
       WHERE m.brochure_r2_url IS NULL OR m.brochure_r2_url = ''`
    )
    .all<any>();

  for (const row of missingBrochures || []) {
    const res = await enqueueAgentTask({
      taskType: "repair_brochure",
      targetSlug: row.slug,
      priority: 90,
      assignedAgent: "ms-brochures",
      payload: { modelId: row.id, modelCode: row.model_code, categorySlug: row.category_slug },
    });
    if (res.created) queuedTasks++;
  }

  const { results: missingConsumables } = await d1
    .prepare(
      `SELECT m.id, m.slug, m.model_code, c.slug as category_slug
       FROM equipment_models m
       INNER JOIN categories c ON c.id = m.category_id
       LEFT JOIN consumables con ON con.equipment_model_id = m.id
       GROUP BY m.id
       HAVING COUNT(con.id) = 0
       LIMIT 25`
    )
    .all<any>();

  for (const row of missingConsumables || []) {
    const res = await enqueueAgentTask({
      taskType: "enrich_consumables",
      targetSlug: row.slug,
      priority: 60,
      assignedAgent: "ms-product",
      payload: { modelId: row.id, modelCode: row.model_code, categorySlug: row.category_slug },
    });
    if (res.created) queuedTasks++;
  }

  const { results: zeroSearches } = await d1
    .prepare(
      `SELECT normalized_query, COUNT(*) as hits
       FROM search_logs
       WHERE result_count = 0 AND created_at >= datetime('now', '-14 days')
       GROUP BY normalized_query
       HAVING hits >= 2
       ORDER BY hits DESC
       LIMIT 10`
    )
    .all<{ normalized_query: string; hits: number }>();

  for (const s of zeroSearches || []) {
    const slug = slugify(s.normalized_query);
    if (!slug) continue;
    const res = await enqueueAgentTask({
      taskType: "new_product",
      targetSlug: slug,
      priority: 75,
      assignedAgent: "ms-product",
      payload: { demandQuery: s.normalized_query, hits: Number(s.hits), source: "audit" },
    });
    if (res.created) queuedTasks++;
  }

  await d1
    .prepare(
      `INSERT OR REPLACE INTO system_state (key, value_json, updated_at)
       VALUES ('last_runs', json_set(COALESCE((SELECT value_json FROM system_state WHERE key = 'last_runs'), '{}'), '$.daily', datetime('now')), datetime('now'))`
    )
    .run();

  return {
    queuedTasks,
    missingImages: (missingImages || []).length,
    missingBrochures: (missingBrochures || []).length,
    missingConsumables: (missingConsumables || []).length,
    unmatchedDemandQueries: (zeroSearches || []).length,
  };
}

export async function getAutonomousOverview() {
  const d1 = getD1();
  const policy = await getBudgetPolicy();

  const [
    { results: tasks },
    { results: demandSignals },
    { results: revenueByStream },
    { results: ledgerSummary },
    { results: leadStats },
    { results: dealers },
  ] = await Promise.all([
    d1
      .prepare(
        `SELECT id, task_type, target_slug, priority, status, assigned_agent, payload_json, created_at, completed_at
         FROM agent_tasks
         ORDER BY CASE status WHEN 'pending' THEN 0 WHEN 'in_progress' THEN 1 ELSE 2 END, priority DESC, created_at DESC
         LIMIT 50`
      )
      .all<any>(),
    d1
      .prepare(
        `SELECT normalized_query, COUNT(*) as searches, MAX(created_at) as last_seen
         FROM search_logs
         WHERE result_count = 0
         GROUP BY normalized_query
         ORDER BY searches DESC, last_seen DESC
         LIMIT 15`
      )
      .all<any>(),
    d1
      .prepare(
        `SELECT stream, event_type, COUNT(*) as events, COALESCE(SUM(revenue_inr), 0) as revenue_inr
         FROM monetization_events
         GROUP BY stream, event_type
         ORDER BY revenue_inr DESC, events DESC`
      )
      .all<any>(),
    d1
      .prepare(
        `SELECT entry_type, COALESCE(SUM(amount_inr), 0) as total_inr
         FROM agent_budget_ledger
         GROUP BY entry_type`
      )
      .all<any>(),
    d1
      .prepare(
        `SELECT status, COUNT(*) as count, COALESCE(SUM(estimated_value_inr), 0) as pipeline_inr
         FROM lead_dispatches
         GROUP BY status`
      )
      .all<any>(),
    d1
      .prepare(
        `SELECT id, name, city, category_slug, lead_price_inr, credit_balance_inr, is_active
         FROM dealers
         ORDER BY created_at DESC
         LIMIT 20`
      )
      .all<any>(),
  ]);

  const ledgerMap = new Map<string, number>();
  for (const row of ledgerSummary || []) {
    ledgerMap.set(row.entry_type, Number(row.total_inr || 0));
  }

  const totalRevenueInr = ledgerMap.get("revenue_credit") || 0;
  const allocatedBudgetInr = ledgerMap.get("reinvestment_allocation") || 0;
  const spentBudgetInr =
    (ledgerMap.get("agent_spend") || 0) + (ledgerMap.get("infra_upgrade") || 0);
  const availableBudgetInr = Math.max(0, allocatedBudgetInr - spentBudgetInr);

  return {
    policy,
    budget: {
      totalRevenueInr,
      allocatedBudgetInr,
      spentBudgetInr,
      availableBudgetInr,
      upgradeReady: totalRevenueInr >= policy.upgradeThresholdInr && policy.cloudflareTier === "free",
    },
    tasks: tasks || [],
    demandSignals: demandSignals || [],
    revenueByStream: revenueByStream || [],
    leadStats: leadStats || [],
    dealers: dealers || [],
  };
}
