import fs from "node:fs";
import path from "node:path";
import { createRunnerD1Client } from "./d1-client";
import { runAutonomousExecutor } from "./autonomous-executor";

type RunnerMode = "daily" | "weekly";

interface TaskRow {
  id: string;
  task_type: string;
  target_slug: string;
  priority: number;
  status: string;
  assigned_agent: string;
  payload_json: string;
}

const mode: RunnerMode = process.argv.includes("--mode=weekly") ? "weekly" : "daily";
const dryRun = process.argv.includes("--dry-run");
const localOnly = process.argv.includes("--local-only");
const executeRepairsInDaily = process.argv.includes("--execute");

const SITE_URL = process.env.SITE_URL || "https://machinespecs.in";
const CRON_SECRET = process.env.CRON_SECRET || "";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "";

async function triggerLiveDailyAudit() {
  if (!CRON_SECRET && !ADMIN_PASSWORD) {
    return { skipped: true, reason: "CRON_SECRET / ADMIN_PASSWORD not set in env" };
  }
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (CRON_SECRET) headers["x-cron-secret"] = CRON_SECRET;
  else if (ADMIN_PASSWORD) headers["x-admin-password"] = ADMIN_PASSWORD;

  const res = await fetch(`${SITE_URL}/api/cron/daily`, { method: "POST", headers });
  const text = await res.text();
  try {
    return { status: res.status, body: JSON.parse(text) };
  } catch {
    return { status: res.status, body: text };
  }
}

async function getSnapshot() {
  const d1 = createRunnerD1Client({ localOnly });
  try {
    const [pendingTasks, zeroResultQueries, revRow, policyRow] = await Promise.all([
      d1
        .queryAll<TaskRow>(
          `SELECT id, task_type, target_slug, priority, status, assigned_agent, payload_json
           FROM agent_tasks WHERE status = 'pending' ORDER BY priority DESC LIMIT 20`
        )
        .catch(() => [] as TaskRow[]),
      d1
        .queryAll<{ normalized_query: string; searches: number }>(
          `SELECT normalized_query, COUNT(*) as searches
           FROM search_logs WHERE result_count = 0
           GROUP BY normalized_query ORDER BY searches DESC LIMIT 10`
        )
        .catch(() => []),
      d1
        .queryFirst<{ total: number }>(
          `SELECT COALESCE(SUM(amount_inr), 0) as total FROM agent_budget_ledger WHERE entry_type = 'revenue_credit'`
        )
        .catch(() => null),
      d1
        .queryFirst<{ value_json: string }>(
          `SELECT value_json FROM system_state WHERE key = 'budget_policy'`
        )
        .catch(() => null),
    ]);

    const policy = policyRow?.value_json ? JSON.parse(policyRow.value_json) : {};
    return {
      source: d1.isRemote ? "remote-d1" : "local-sqlite",
      pendingTasks,
      zeroResultQueries,
      revenueInr: Number(revRow?.total || 0),
      upgradeThresholdInr: Number(policy.upgradeThresholdInr || 1700),
    };
  } catch (err) {
    return {
      source: "unavailable",
      error: err instanceof Error ? err.message : String(err),
      pendingTasks: [] as TaskRow[],
      zeroResultQueries: [] as Array<{ normalized_query: string; searches: number }>,
      revenueInr: 0,
      upgradeThresholdInr: 1700,
    };
  }
}

async function main() {
  const lines: string[] = [];
  lines.push(`# MachineSpecs.in Autonomous Orchestrator Report (${mode.toUpperCase()})`);
  lines.push(`- Timestamp: ${new Date().toISOString()}`);
  lines.push(`- Dry Run: ${dryRun}`);

  if (!dryRun && !localOnly) {
    const liveAudit = await triggerLiveDailyAudit().catch((err) => ({
      error: err instanceof Error ? err.message : String(err),
    }));
    lines.push(`- Live Edge Audit: \`${JSON.stringify(liveAudit)}\``);
  }

  const snapshot = await getSnapshot();
  lines.push(`- Database Source: ${snapshot.source}`);
  lines.push(`- Pending Tasks: ${snapshot.pendingTasks.length}`);
  lines.push(`- Zero-Result Demand Signals: ${snapshot.zeroResultQueries.length}`);
  lines.push(
    `- Settled Revenue: ₹${snapshot.revenueInr} / Upgrade Threshold: ₹${snapshot.upgradeThresholdInr}`
  );

  if (snapshot.revenueInr >= snapshot.upgradeThresholdInr) {
    lines.push(
      `\n> **HUMAN ACTION REQUIRED:** Settled revenue reached ₹${snapshot.revenueInr}. Approve upgrading Cloudflare to Workers Paid ($5/mo).`
    );
  }

  const execSummary = await runAutonomousExecutor({
    mode,
    execute: mode === "weekly" || executeRepairsInDaily,
    dryRun,
    localOnly,
  });

  lines.push("\n## Closed-Loop Execution Summary");
  lines.push(`- LLM Grounded Research Available: ${execSummary.llmAvailable}`);
  lines.push(`- Repaired OEM Images: ${execSummary.repairedImages}`);
  lines.push(`- Repaired PDF Brochures: ${execSummary.repairedBrochures}`);
  lines.push(`- Enriched Consumables: ${execSummary.enrichedConsumables}`);
  lines.push(
    `- Created Categories: ${
      execSummary.createdCategories.length > 0 ? execSummary.createdCategories.join(", ") : "none"
    }`
  );
  lines.push(
    `- Added Models: ${
      execSummary.addedModels.length > 0 ? execSummary.addedModels.join(", ") : "none"
    }`
  );
  lines.push(`- Completed Tasks: ${execSummary.processedTaskIds.length}`);
  lines.push(`- Migration Generated: ${execSummary.migrationFile || "none"}`);
  lines.push(`- R2 Assets Uploaded: ${execSummary.r2Uploaded} (failed: ${execSummary.r2Failed})`);

  if (execSummary.skippedModels.length > 0) {
    lines.push(
      `- Skipped Candidates: \`${JSON.stringify(execSummary.skippedModels.slice(0, 10))}\``
    );
  }

  const report = lines.join("\n");
  console.log(report);

  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${report}\n`);
  }
}

main().catch((err) => {
  console.error("Autonomous runner failed:", err);
  process.exit(1);
});
