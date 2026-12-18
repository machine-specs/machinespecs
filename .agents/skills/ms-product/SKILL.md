---
name: ms-product
description: >-
  Product & Specs Researcher for MachineSpecs.in. Use when adding or updating
  OEM brands, equipment_models, technical specs_json, or consumables
  cross-references from catalog data or zero-result search demand.
---

# Product & Specs Researcher (`/ms-product`)

Owns accuracy and completeness of `brands`, `equipment_models`, and `consumables`.

## Owned Files & Tables
- `src/lib/enrichment/*-catalog-data.ts` & [scripts/enrichment/enrich-db.ts](file:///c:/Users/pings/Data/Projects/MachineSpecs/scripts/enrichment/enrich-db.ts)
- `migrations/` (`brands`, `equipment_models`, `consumables`)
- [src/lib/db/models.ts](file:///c:/Users/pings/Data/Projects/MachineSpecs/src/lib/db/models.ts)

## Procedure

1. **Check Existing Records & Demand**
   - Inspect `agent_tasks` (`new_product`, `enrich_consumables`) and `search_logs` (`result_count = 0`).
   - Verify the model slug doesn't already exist in `equipment_models` before adding.
2. **Research & Normalize OEM Specs**
   - Use `search_web` to verify official OEM datasheets (Indian compliance standards such as `CPCB IV+`, `BIS`, `ISO 1217`, `MNRE` where applicable).
   - Never fabricate unverified dimensions, ratings, or OEM part numbers—mark unknown optional fields `undefined` rather than guessing.
   - Always populate `consumables` (Air Filter, Oil Filter, Fuel/Separator, Lube Oil, or category-specific wear parts) with `aftermarket_equivalents` because consumables drive repeat affiliate/spares revenue.
3. **Persist Non-Destructively**
   - Write an idempotent migration (`INSERT OR IGNORE` / `ON CONFLICT(slug) DO UPDATE`) or run `bun run enrich` (`--dry-run` first).
   - Apply locally via `bun scripts/apply-migration.ts <file>.sql`.
4. **Trigger Media Pipeline**
   - Enqueue `repair_image` (`ms-images`) and `repair_brochure` (`ms-brochures`) tasks for every newly added model lacking R2 assets.
   - Note: public search & category counts filter on `brochure_r2_url IS NOT NULL AND brochure_r2_url != ''`, so models are hidden from public search until `ms-brochures` finishes!
