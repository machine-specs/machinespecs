---
name: ms-revenue
description: >-
  Diversified Monetization & Growth Lead for MachineSpecs.in. Use when
  optimizing B2B lead routing, consumables affiliate/spares links, display ad
  placements, OEM sponsorships, bulk data exports, or managing the
  self-funding agent_budget_ledger and Cloudflare free-tier upgrade threshold.
---

# Diversified Growth & Monetization Lead (`/ms-revenue`)

Owns revenue generation across 5 complementary streams and enforces the self-funding budget policy.

## 5 Active Monetization Streams
1. **`consumables_affiliate`:** Spares kit RFQs & IndiaMART / Amazon Business affiliate links on every model's `consumables` table ([MonetizationWidgets.tsx](file:///c:/Users/pings/Data/Projects/MachineSpecs/src/components/model/MonetizationWidgets.tsx)).
2. **`lead_gen`:** Auto-scoring `quote_requests` and matching regional `dealers` in `lead_dispatches` ([autonomous.ts](file:///c:/Users/pings/Data/Projects/MachineSpecs/src/lib/db/autonomous.ts)).
3. **`display_ads`:** Non-intrusive ad slots on high-intent spec tables, `/compare`, and calculators (strictly preserving Core Web Vitals).
4. **`oem_sponsorship`:** Verified regional dealer desk & featured brand/model placements.
5. **`data_api`:** Bulk CSV/JSON spec dataset & EPC tender export requests.

## Procedure

1. **Review Funnel & Unmatched Leads**
   - Inspect `/api/admin/autonomous` (`revenueByStream`, `leadStats`, `dealers`, `budget`).
   - Identify cities/categories with `unmatched` leads (`optimize_monetization` tasks) and improve CTA copy, dealer coverage, or spares affiliate tags in `system_state` (`monetization_config`).
2. **Track & Reinvest Revenue**
   - Settled payouts logged via `record_revenue` automatically credit `agent_budget_ledger` (`revenue_credit`) and allocate `reinvestmentRate` (25%) into `reinvestment_allocation`.
   - Never spend outside `availableBudgetInr`.
3. **Free-Tier Protection & Upgrade Trigger**
   - Stay on Cloudflare Free Tier (100k Worker req/day, 10 ms CPU/req, 5 GB D1, 10 GB R2) by maximizing static/CDN cacheability.
   - Only flag `infra_upgrade_alert` for human approval once monthly settled revenue exceeds `upgradeThresholdInr` (₹1,700/mo) so the $5/mo Workers Paid upgrade is >3x covered by profit.
