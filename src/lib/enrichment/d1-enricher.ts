import { getD1 } from "@/lib/cloudflare/d1";
import { ENRICHED_BRANDS, ENRICHED_MODELS } from "./catalog-data";

export interface D1EnrichmentStats {
  brandsUpserted: number;
  modelsUpserted: number;
  consumablesUpserted: number;
}

export async function enrichDatabaseViaD1(brandFilter?: string): Promise<D1EnrichmentStats> {
  const d1 = getD1();

  // 1. Upsert Brands
  let brandsUpserted = 0;
  for (const brand of ENRICHED_BRANDS) {
    if (brandFilter && brand.slug !== brandFilter) continue;
    await d1
      .prepare(`
        INSERT INTO brands (id, name, slug, country, description, service_notes)
        VALUES (?, ?, ?, ?, ?, ?)
        ON CONFLICT(id) DO UPDATE SET
          name = excluded.name,
          slug = excluded.slug,
          country = excluded.country,
          description = excluded.description,
          service_notes = excluded.service_notes
      `)
      .bind(brand.id, brand.name, brand.slug, brand.country, brand.description, brand.serviceNotes)
      .run();
    brandsUpserted++;
  }

  // 2. Upsert Models & Consumables
  let modelsUpserted = 0;
  let consumablesUpserted = 0;

  for (const model of ENRICHED_MODELS) {
    if (brandFilter && model.brandSlug !== brandFilter) continue;

    const imageUrl = model.imageUrl || `/uploads/generators/${model.brandSlug}/${model.slug}.png`;
    const brochureUrl = model.brochureR2Url || `https://media.machinespecs.in/brochures/${model.slug}.pdf`;
    const specsJson = JSON.stringify(model.specs);

    await d1
      .prepare(`
        INSERT OR REPLACE INTO equipment_models (
          id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
          primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
          dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `)
      .bind(
        model.id,
        "cat_dg",
        model.brandId,
        model.modelCode,
        model.slug,
        model.seriesName,
        model.productionStatus,
        model.complianceStandard,
        model.primaryRatingValue,
        model.primaryRatingUnit,
        model.phaseOrPowerType,
        model.lengthMm,
        model.widthMm,
        model.heightMm,
        model.dryWeightKg,
        model.noiseLevelDba,
        specsJson,
        imageUrl,
        brochureUrl
      )
      .run();
    modelsUpserted++;

    for (const item of model.consumables) {
      const conId = `con_${model.id}_${item.partType.toLowerCase().replace(/[^a-z0-9]/g, "_")}`;
      await d1
        .prepare(`
          INSERT OR REPLACE INTO consumables (
            id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents
          ) VALUES (?, ?, ?, ?, ?)
        `)
        .bind(conId, model.id, item.partType, item.oemPartNumber, item.aftermarketEquivalents)
        .run();
      consumablesUpserted++;
    }
  }

  return {
    brandsUpserted,
    modelsUpserted,
    consumablesUpserted,
  };
}
