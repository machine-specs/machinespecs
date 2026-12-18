---
name: ms-category
description: >-
  Category Architect for MachineSpecs.in. Use when creating a new machinery
  category, designing spec_schema_json, updating category-registry.ts, adding
  category SEO/sitemap coverage, or building category sizing calculators.
---

# Category Architect (`/ms-category`)

Owns end-to-end creation and maintenance of industrial equipment verticals on `machinespecs.in`.

## Owned Files & Tables
- `migrations/` (`categories` table, `spec_schema_json`, `is_active`)
- [src/lib/enrichment/category-registry.ts](file:///c:/Users/pings/Data/Projects/MachineSpecs/src/lib/enrichment/category-registry.ts)
- [src/lib/seo.ts](file:///c:/Users/pings/Data/Projects/MachineSpecs/src/lib/seo.ts)
- `src/app/[categorySlug]/` & `src/components/tools/` (e.g. sizing calculators)
- [src/app/sitemap.ts](file:///c:/Users/pings/Data/Projects/MachineSpecs/src/app/sitemap.ts)

## Procedure

1. **Validate Demand & Fit**
   - Confirm the target category (e.g., `cnc-machines`, `forklifts`, `industrial-chillers`, `hydraulic-presses`) has strong Indian B2B procurement/spares demand and doesn't duplicate an existing slug in `categories`.
2. **Design `spec_schema_json`**
   - Follow `CategorySpecSchema` in [src/lib/types.ts](file:///c:/Users/pings/Data/Projects/MachineSpecs/src/lib/types.ts): `groups: [{ name, fields: [{ key, label, unit }] }]`.
   - Standardize Indian industrial units (`kVA`, `kW`, `CFM`, `bar`, `HP`, `Tons`, `mm`, `kg`, `dB(A)`).
3. **Register & Migrate Idempotently**
   - Add `<vertical>-catalog-data.ts` under `src/lib/enrichment/` and register it in `CATEGORY_REGISTRY`.
   - Create an idempotent SQL migration `migrations/00XX_<slug>_category.sql` using `INSERT INTO categories ... ON CONFLICT(slug) DO UPDATE SET ...`.
   - Test locally with `bun scripts/apply-migration.ts migrations/00XX_<slug>_category.sql`.
4. **High-Intent Sizing Tool & SEO**
   - Add or link a category sizing/ROI calculator in `src/components/tools/` when relevant (calculators drive top-of-funnel SEO and quote leads).
   - Verify category route renders cleanly and appears in sitemap data (`bun scripts/test-sitemap-data.ts`).
5. **Hand Off**
   - Enqueue follow-up `new_product` tasks for `ms-product` if models still need OEM research, then hand off to `ms-qa`.
