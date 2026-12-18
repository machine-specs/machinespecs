import { getD1 } from "@/lib/cloudflare/d1";
import { uploadToR2 } from "@/lib/cloudflare/r2";
import { CATEGORY_REGISTRY, CategoryDefinition } from "./category-registry";
import { generateGeneratorCanopySvg } from "./image-generator";

async function resolveModelImageUrl(
  model: {
    modelCode: string;
    slug: string;
    primaryRatingValue: number;
    primaryRatingUnit: string;
    complianceStandard: string;
    seriesName: string;
    lengthMm: number;
    widthMm: number;
    heightMm: number;
    imageUrl?: string;
  },
  brandDef: { slug: string; name: string }
): Promise<string> {
  if (model.imageUrl) {
    return model.imageUrl;
  }
  const svgContent = generateGeneratorCanopySvg({
    brandSlug: brandDef.slug,
    brandName: brandDef.name,
    modelCode: model.modelCode,
    primaryRatingValue: model.primaryRatingValue,
    primaryRatingUnit: model.primaryRatingUnit,
    complianceStandard: model.complianceStandard,
    seriesName: model.seriesName,
    lengthMm: model.lengthMm,
    widthMm: model.widthMm,
    heightMm: model.heightMm,
  });

  let imageUrl = `/uploads/generators/${brandDef.slug}/${model.slug}.svg`;
  try {
    const r2Res = await uploadToR2(
      `generators/${brandDef.slug}/${model.slug}.svg`,
      Buffer.from(svgContent, "utf8"),
      "image/svg+xml"
    );
    imageUrl = r2Res.url;
  } catch {}
  return imageUrl;
}

export interface EnrichmentOptions {
  categorySlug?: string;
  brandSlug?: string;
  dryRun?: boolean;
  mode?: "add_missing_only" | "fill_empty_assets_only";
}

export interface EnrichmentItemLog {
  modelCode: string;
  slug: string;
  brandName: string;
  categoryName: string;
  status: "added" | "preserved_unmodified" | "asset_updated";
  reason: string;
}

export interface CloudflareEnrichmentReport {
  success: boolean;
  environment: string;
  executionTimestamp: string;
  category: string;
  dryRun: boolean;
  totalModelsScanned: number;
  newModelsAdded: number;
  existingModelsPreserved: number;
  consumablesAdded: number;
  logs: EnrichmentItemLog[];
}

export async function runCloudflareEnrichment(
  options: EnrichmentOptions = {}
): Promise<CloudflareEnrichmentReport> {
  const d1 = getD1();
  const dryRun = options.dryRun ?? false;
  const targetCategorySlug = options.categorySlug || "all";
  const mode = options.mode || "add_missing_only";

  const report: CloudflareEnrichmentReport = {
    success: true,
    environment: "Cloudflare D1 / Serverless Edge",
    executionTimestamp: new Date().toISOString(),
    category: targetCategorySlug,
    dryRun,
    totalModelsScanned: 0,
    newModelsAdded: 0,
    existingModelsPreserved: 0,
    consumablesAdded: 0,
    logs: [],
  };

  // Determine target categories
  const targetCategories: CategoryDefinition[] = [];
  if (targetCategorySlug === "all") {
    targetCategories.push(...Object.values(CATEGORY_REGISTRY));
  } else if (CATEGORY_REGISTRY[targetCategorySlug]) {
    targetCategories.push(CATEGORY_REGISTRY[targetCategorySlug]);
  } else {
    throw new Error(`Category '${targetCategorySlug}' is not registered in the enrichment registry.`);
  }

  for (const catDef of targetCategories) {
    // 1. Ensure Category exists in D1 (safely without cascade delete)
    if (!dryRun) {
      await d1
        .prepare(`
          INSERT INTO categories (id, name, slug, icon_name, description, spec_schema_json, is_active)
          VALUES (?, ?, ?, ?, ?, ?, ?)
          ON CONFLICT(id) DO UPDATE SET
            name = excluded.name,
            slug = excluded.slug,
            icon_name = excluded.icon_name,
            description = excluded.description,
            spec_schema_json = excluded.spec_schema_json,
            is_active = excluded.is_active
        `)
        .bind(
          catDef.id,
          catDef.name,
          catDef.slug,
          catDef.iconName,
          catDef.description,
          JSON.stringify(catDef.specSchema),
          catDef.isActive ? 1 : 0
        )
        .run();
    }

    // 2. Fetch existing models in D1 for this category to guarantee NON-DESTRUCTIVE protection
    const { results: existingRows } = await d1
      .prepare(`SELECT id, slug, model_code, brand_id, image_url FROM equipment_models WHERE category_id = ?`)
      .bind(catDef.id)
      .all<any>();

    const existingBySlug = new Map<string, any>();
    const existingByCodeAndBrand = new Map<string, any>();

    for (const row of existingRows || []) {
      existingBySlug.set(row.slug, row);
      existingByCodeAndBrand.set(`${row.brand_id}::${row.model_code.toLowerCase().trim()}`, row);
    }

    // 3. Upsert Brands for this category (safely without cascade delete)
    for (const brand of catDef.brands) {
      if (options.brandSlug && brand.slug !== options.brandSlug) continue;

      if (!dryRun) {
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
      }
    }

    // 4. Process Candidate Models
    for (const model of catDef.models) {
      if (options.brandSlug && model.brandSlug !== options.brandSlug) continue;

      report.totalModelsScanned++;
      const brandDef = catDef.brands.find((b) => b.id === model.brandId) || {
        id: model.brandId,
        name: model.brandSlug,
        slug: model.brandSlug,
        country: "India",
        description: "",
        serviceNotes: "",
      };

      const key = `${model.brandId}::${model.modelCode.toLowerCase().trim()}`;
      const existing = existingBySlug.get(model.slug) || existingByCodeAndBrand.get(key);

      // --- NON-DESTRUCTIVE CHECK: If model already exists ---
      if (existing) {
        report.existingModelsPreserved++;

        // If mode is fill_empty_assets_only and image_url is missing, safely fill only the image
        if (mode === "fill_empty_assets_only" && !existing.image_url && !dryRun) {
          const imageUrl = await resolveModelImageUrl(model, brandDef);

          await d1
            .prepare(`UPDATE equipment_models SET image_url = ?, updated_at = datetime('now') WHERE id = ?`)
            .bind(imageUrl, existing.id)
            .run();

          report.logs.push({
            modelCode: model.modelCode,
            slug: model.slug,
            brandName: brandDef.name,
            categoryName: catDef.name,
            status: "asset_updated",
            reason: "Preserved all user specs; populated missing canopy image asset.",
          });
          continue;
        }

        // Standard Safe Mode: Preserve completely, do not overwrite user data
        report.logs.push({
          modelCode: model.modelCode,
          slug: model.slug,
          brandName: brandDef.name,
          categoryName: catDef.name,
          status: "preserved_unmodified",
          reason: "Existing model protected from overwrite. Custom user edits preserved intact.",
        });
        continue;
      }

      // --- NET-NEW MODEL: Insert safely ---
      if (!dryRun) {
        const imageUrl = await resolveModelImageUrl(model, brandDef);

        const brochureUrl = `https://media.machinespecs.in/brochures/${model.slug}.pdf`;
        const specsJson = JSON.stringify(model.specs);

        await d1
          .prepare(`
            INSERT INTO equipment_models (
              id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
              primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
              dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          `)
          .bind(
            model.id,
            catDef.id,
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

        // Ingest consumables
        for (const item of model.consumables || []) {
          const conId = `con_${model.id}_${item.partType.toLowerCase().replace(/[^a-z0-9]/g, "_")}`;
          await d1
            .prepare(`
              INSERT OR REPLACE INTO consumables (
                id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents
              ) VALUES (?, ?, ?, ?, ?)
            `)
            .bind(conId, model.id, item.partType, item.oemPartNumber, item.aftermarketEquivalents)
            .run();
          report.consumablesAdded++;
        }
      }

      report.newModelsAdded++;
      report.logs.push({
        modelCode: model.modelCode,
        slug: model.slug,
        brandName: brandDef.name,
        categoryName: catDef.name,
        status: "added",
        reason: dryRun
          ? "[Dry Run] Candidate verified for ingestion."
          : "Successfully ingested net-new verified industrial model into Cloudflare D1.",
      });
    }
  }

  return report;
}
