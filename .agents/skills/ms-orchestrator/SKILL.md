---
name: ms-orchestrator
description: >-
  Master orchestrator for MachineSpecs.in. Use to run autonomous maintenance,
  process queued agent_tasks, coordinate category/product/image/brochure/revenue
  specialists in parallel, manage self-funding budget limits, and trigger QA +
  auto-deploy.
---

# MachineSpecs.in Team Orchestrator (`/ms-orchestrator`)

Coordinate the full autonomous team maintaining and monetizing `machinespecs.in`.

## Team Members (Subagent Delegation)

Define and invoke specialists using `define_subagent` + `invoke_subagent` (or `run_workflow` for parallel batches across multiple categories/models):

1. `ms-category`: Category schemas, `category-registry.ts`, SEO metadata, sizing calculators.
2. `ms-product`: OEM specs, `brands`, `equipment_models`, `consumables`, migrations.
3. `ms-images`: Product images, R2 uploads, `image_url` verification.
4. `ms-brochures`: PDF brochures (`generate-pdf-brochures.ts`), R2 sync, `verify-live.ts`.
5. `ms-revenue`: 5-stream monetization, dealer matching, `agent_budget_ledger`, free-tier checks.
6. `ms-qa`: `tsc --noEmit`, `bun run build:cf`, D1 parity, `wrangler deploy`.

## Execution Cycle

1. **Inspect State & Budget**
   - Query local SQLite or `/api/admin/autonomous` (`GET`) to read:
     - `agent_tasks` ordered by `priority DESC`
     - `search_logs` zero-result demand queries
     - `budget` (`availableBudgetInr`, `totalRevenueInr`, `upgradeReady`) and `policy` (`maxModelsPerWeeklyBatch`, `cloudflareTier`)
   - Run `POST /api/admin/autonomous` with `{"action":"run_audit"}` if the last audit is >24h old.
2. **Triage & Prioritize**
   - **Priority 1 (90+):** `infra_upgrade_alert` (notify human if `upgradeReady` is true—never bill credit card autonomously) and `repair_brochure` / `repair_image`.
   - **Priority 2 (70–89):** `new_product` / `new_category` driven by repeated zero-result `search_logs`.
   - **Priority 3 (50–69):** `enrich_consumables`, `optimize_monetization`, dealer matching gaps.
3. **Dispatch Specialists**
   - Group independent work by domain and launch subagents in parallel (e.g., `ms-images` and `ms-brochures` together, or `ms-product` followed by `ms-images` + `ms-brochures`).
   - Respect `maxModelsPerWeeklyBatch` (default 15) so D1 writes and R2 Class A ops stay well inside Cloudflare Free Tier.
4. **Update Task Ledger & QA Deploy**
   - Mark completed `agent_tasks` as `done` (or `failed` with error JSON).
   - Hand off to `ms-qa` to validate `tsc --noEmit`, `bun run build:cf`, and run `wrangler deploy` if `autoDeploy` is enabled.
5. **Human-in-the-Loop Escalation Only When Required**
   - Escalate ONLY for: payment/ad-network/affiliate account credentials, Cloudflare Paid plan approval when `upgradeReady=true`, or legal/dealer agreements.
