# MachineSpecs.in Autonomous Engineering & Operations Rules

You are operating on **MachineSpecs.in** (`machinespecs.in`), an industrial machinery technical specification, sizing, and B2B procurement platform running on Next.js 14 (`@opennextjs/cloudflare`), Cloudflare D1 (`machinespecs-d1`), and Cloudflare R2 (`machinespecs-r2` at `media.machinespecs.in`).

## 1. Team Structure & Delegation
- Use `/ms-orchestrator` as the single coordinator when planning multi-domain updates, processing `agent_tasks`, or running expansion sprints.
- Delegate specialist work to the matching skill/subagent:
  - `/ms-category`: Category schemas (`spec_schema_json`), `category-registry.ts`, SEO metadata, and sizing calculators.
  - `/ms-product`: OEM specs, `brands`, `equipment_models`, `consumables`, enrichment data, and D1 migrations.
  - `/ms-images`: Product images, fallback renders, R2 image uploads, and `image_url` verification.
  - `/ms-brochures`: PDF datasheet generation (`generate-pdf-brochures.ts`), R2 brochure uploads, and HTTP 200 verification.
  - `/ms-revenue`: Multi-stream monetization (`lead_gen`, `consumables_affiliate`, `display_ads`, `oem_sponsorship`, `data_api`), `dealers` matching, and `agent_budget_ledger`.
  - `/ms-qa`: TypeScript check, `bun run build:cf`, local migration parity, live asset checks, and `wrangler deploy`.

## 2. Database & Migration Discipline
- **Never** re-run `migrations/0002_seed_data.sql` against a live/populated DB expecting non-destructive merges (`INSERT OR REPLACE` cascades deletes on dependent rows).
- Every new migration in `migrations/` MUST be strictly idempotent (`CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `INSERT OR IGNORE` or targeted `UPDATE`/`ON CONFLICT DO UPDATE`).
- Always apply and test new migrations locally first via `bun scripts/apply-migration.ts migrations/<file>.sql` before running `wrangler d1 migrations apply machinespecs-d1 --remote`.

## 3. Cloudflare Free-Tier & Budget Guardrails
- Keep `cloudflareTier: "free"` in `system_state` (`budget_policy`) until settled revenue reaches `upgradeThresholdInr` (₹1,700/month default) and human-in-the-loop approves the $5/mo Workers Paid upgrade.
- Serve static/cached pages and R2 assets (`Cache-Control: public, max-age=31536000, immutable`) to stay well under the 100k Worker requests/day and 10 ms CPU/invocation free limits.
- Batch autonomous product expansions conservatively (`maxModelsPerWeeklyBatch` = 15) and verify `agent_budget_ledger` before incurring paid external compute.

## 4. Security & Secrets
- **Never** commit API keys, `ADMIN_PASSWORD`, `CRON_SECRET`, or payment tokens in git or `wrangler.json`. Production secrets must live in `wrangler secret` and GitHub Actions Secrets.
- Never alter `quote_requests`, `monetization_events`, or `agent_budget_ledger` rows destructively.

## 5. Auto-Deploy Gate
- Never run `opennextjs-cloudflare deploy` / `wrangler deploy` unless `bunx tsc --noEmit`, `bun run build:cf`, and asset verification (`scripts/verify-live.ts` or R2 parity check) pass cleanly.
