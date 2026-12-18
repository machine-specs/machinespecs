import { Database } from "bun:sqlite";
import fs from "node:fs";
import path from "node:path";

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

const SITE_URL = process.env.SITE_URL || "https://machinespecs.in";
const CRON_SECRET = process.env.CRON_SECRET || "";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "";
const CF_ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID || "";
const CF_API_TOKEN = process.env.CLOUDFLARE_API_TOKEN || "";
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";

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

async function askFreeLlm(prompt: string): Promise<string | null> {
  // 1. Prefer Google Gemini free-tier API if key is configured
  if (GEMINI_API_KEY) {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.2, maxOutputTokens: 1200 },
        }),
      }
    );
    if (res.ok) {
      const json = (await res.json()) as any;
      return json?.candidates?.[0]?.content?.parts?.[0]?.text || null;
    }
  }

  // 2. Fallback to Cloudflare Workers AI (10,000 Neurons/day free tier)
  if (CF_ACCOUNT_ID && CF_API_TOKEN) {
    const res = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${CF_ACCOUNT_ID}/ai/run/@cf/zai-org/glm-4.7-flash`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${CF_API_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [
            {
              role: "system",
              content:
                "You are the MachineSpecs.in Technical Catalog & Monetization Strategist. Output concise JSON only.",
            },
            { role: "user", content: prompt },
          ],
        }),
      }
    );
    if (res.ok) {
      const json = (await res.json()) as any;
      return json?.result?.response || null;
    }
  }

  return null;
}

function getLocalSnapshot() {
  const dbPath = path.resolve(process.cwd(), "data", "machinespecs-d1.sqlite");
  if (!fs.existsSync(dbPath)) {
    return {
      dbPresent: false,
      pendingTasks: [] as TaskRow[],
      zeroResultQueries: [] as Array<{ normalized_query: string; searches: number }>,
      revenueInr: 0,
      upgradeThresholdInr: 1700,
    };
  }

  const db = new Database(dbPath, { readonly: true });
  try {
    const hasAgentTasks = db
      .query("SELECT name FROM sqlite_master WHERE type='table' AND name='agent_tasks'")
      .get();
    if (!hasAgentTasks) {
      return {
        dbPresent: true,
        pendingTasks: [] as TaskRow[],
        zeroResultQueries: [] as Array<{ normalized_query: string; searches: number }>,
        revenueInr: 0,
        upgradeThresholdInr: 1700,
      };
    }

    const pendingTasks = db
      .query(
        `SELECT id, task_type, target_slug, priority, status, assigned_agent, payload_json
         FROM agent_tasks WHERE status = 'pending' ORDER BY priority DESC LIMIT 20`
      )
      .all() as TaskRow[];

    const zeroResultQueries = db
      .query(
        `SELECT normalized_query, COUNT(*) as searches
         FROM search_logs WHERE result_count = 0
         GROUP BY normalized_query ORDER BY searches DESC LIMIT 10`
      )
      .all() as Array<{ normalized_query: string; searches: number }>;

    const revRow = db
      .query(
        `SELECT COALESCE(SUM(amount_inr), 0) as total FROM agent_budget_ledger WHERE entry_type = 'revenue_credit'`
      )
      .get() as { total: number };

    const policyRow = db
      .query(`SELECT value_json FROM system_state WHERE key = 'budget_policy'`)
      .get() as { value_json: string } | null;
    const policy = policyRow?.value_json ? JSON.parse(policyRow.value_json) : {};

    return {
      dbPresent: true,
      pendingTasks,
      zeroResultQueries,
      revenueInr: Number(revRow?.total || 0),
      upgradeThresholdInr: Number(policy.upgradeThresholdInr || 1700),
    };
  } finally {
    db.close();
  }
}

async function main() {
  const lines: string[] = [];
  lines.push(`# MachineSpecs.in Autonomous Orchestrator Report (${mode.toUpperCase()})`);
  lines.push(`- Timestamp: ${new Date().toISOString()}`);
  lines.push(`- Dry Run: ${dryRun}`);

  if (!dryRun) {
    const liveAudit = await triggerLiveDailyAudit().catch((err) => ({
      error: err instanceof Error ? err.message : String(err),
    }));
    lines.push(`- Live Edge Audit: \`${JSON.stringify(liveAudit)}\``);
  }

  const snapshot = getLocalSnapshot();
  lines.push(`- Local Pending Tasks: ${snapshot.pendingTasks.length}`);
  lines.push(`- Zero-Result Demand Signals: ${snapshot.zeroResultQueries.length}`);
  lines.push(
    `- Settled Revenue: ₹${snapshot.revenueInr} / Upgrade Threshold: ₹${snapshot.upgradeThresholdInr}`
  );

  if (snapshot.revenueInr >= snapshot.upgradeThresholdInr) {
    lines.push(
      `\n> **HUMAN ACTION REQUIRED:** Settled revenue reached ₹${snapshot.revenueInr}. Approve upgrading Cloudflare to Workers Paid ($5/mo).`
    );
  }

  if (mode === "weekly" && (snapshot.pendingTasks.length > 0 || snapshot.zeroResultQueries.length > 0)) {
    const prompt = JSON.stringify({
      goal: "Prioritize next MachineSpecs.in catalog expansion and monetization actions within Cloudflare Free Tier.",
      pendingTasks: snapshot.pendingTasks.slice(0, 10),
      zeroResultQueries: snapshot.zeroResultQueries.slice(0, 10),
      maxModelsBatch: 15,
    });
    const plan = await askFreeLlm(prompt);
    if (plan) {
      lines.push("\n## AI Orchestrator Priority Plan\n```json\n" + plan.slice(0, 2000) + "\n```");
    } else {
      lines.push("\n- LLM triage skipped (no GEMINI_API_KEY or Cloudflare Workers AI token configured).");
    }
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
