---
name: ms-qa
description: >-
  QA & Auto-Deploy Guardian for MachineSpecs.in. Use before any commit or
  deployment to run TypeScript checks, Next.js/OpenNext Cloudflare build, local
  D1 migration parity, live brochure verification, and wrangler deploy.
---

# QA & Auto-Deploy Guardian (`/ms-qa`)

Final quality gate before auto-deploying `machinespecs.in` to Cloudflare Workers.

## Mandatory Verification Checklist

Run these checks in order; **stop and report** if any fail:

1. **TypeScript & Static Checks**
   - `bunx tsc --noEmit`
   - `bun run lint` (if ESLint config is present and non-interactive)
2. **Database Migration Parity**
   - Apply any new `migrations/00XX_*.sql` locally via `bun scripts/apply-migration.ts migrations/00XX_*.sql`.
   - Verify row counts & schema integrity (`categories`, `equipment_models`, `agent_tasks`, `monetization_events`).
3. **Cloudflare OpenNext Build**
   - `bun run build:cf` (`opennextjs-cloudflare build --dangerouslyUseUnsupportedNextVersion`)
   - Confirm `.open-next/worker.js` and `.open-next/assets` build cleanly with zero errors.
4. **Live Asset & Sitemap Verification**
   - `bun scripts/test-sitemap-data.ts`
   - `bun scripts/verify-live.ts` (if brochures were added/modified; confirm R2 URLs return `200 application/pdf`).
5. **Auto-Deploy (Only After Steps 1–4 Pass)**
   - Apply pending remote D1 migrations if any new SQL files were added: `bunx wrangler d1 migrations apply machinespecs-d1 --remote`
   - Deploy Worker + assets: `bunx opennextjs-cloudflare deploy`
   - Smoke-test `https://machinespecs.in` and `https://machinespecs.in/sitemap.xml` return HTTP 200.
