import { Database } from "bun:sqlite";
import fs from "fs";
import path from "path";
import { ENRICHED_BRANDS, ENRICHED_MODELS } from "./catalog-data";
import { enrichModelImage } from "./image-fetcher";
import { EquipmentModelInput } from "./types";

interface EnrichCliArgs {
  all: boolean;
  imagesOnly: boolean;
  modelsOnly: boolean;
  exportSql: boolean;
  brand?: string;
  dryRun: boolean;
}

function parseArgs(): EnrichCliArgs {
  const args = process.argv.slice(2);
  const options: EnrichCliArgs = {
    all: false,
    imagesOnly: false,
    modelsOnly: false,
    exportSql: false,
    dryRun: false,
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === "--all") options.all = true;
    else if (arg === "--images-only") options.imagesOnly = true;
    else if (arg === "--models-only") options.modelsOnly = true;
    else if (arg === "--export-sql") options.exportSql = true;
    else if (arg === "--dry-run") options.dryRun = true;
    else if (arg === "--brand" && args[i + 1]) {
      options.brand = args[i + 1];
      i++;
    }
  }

  // Default to --all if no specific action given
  if (!options.imagesOnly && !options.modelsOnly) {
    options.all = true;
  }

  return options;
}

export async function runEnrichment(options?: Partial<EnrichCliArgs>) {
  const opts: EnrichCliArgs = {
    all: options?.all ?? true,
    imagesOnly: options?.imagesOnly ?? false,
    modelsOnly: options?.modelsOnly ?? false,
    exportSql: options?.exportSql ?? false,
    brand: options?.brand,
    dryRun: options?.dryRun ?? false,
  };

  console.log("=================================================");
  console.log(" MachineSpecs.in Automated Database & Image Enricher");
  console.log("=================================================");
  console.log(`Mode: ${opts.imagesOnly ? "Images Only" : opts.modelsOnly ? "Models Only" : "Full Enrichment (Models + Images + Consumables)"}`);
  if (opts.brand) console.log(`Filter Brand: ${opts.brand}`);
  if (opts.dryRun) console.log("DRY RUN: No database or filesystem writes will occur.");
  console.log("");

  const dbPath = path.join(process.cwd(), "data", "machinespecs-d1.sqlite");
  let db: Database | null = null;

  if (!opts.dryRun) {
    if (!fs.existsSync(dbPath)) {
      console.log(`Database not found at ${dbPath}, running d1:init first...`);
      require("../init-d1");
    }
    db = new Database(dbPath);
    db.run("PRAGMA foreign_keys = ON;");
  }

  const brandsMap = new Map(ENRICHED_BRANDS.map((b) => [b.id, b]));
  const filteredModels = ENRICHED_MODELS.filter((m) => {
    if (opts.brand && m.brandSlug !== opts.brand) return false;
    return true;
  });

  console.log(`Processing ${ENRICHED_BRANDS.length} brands and ${filteredModels.length} equipment models...`);

  // Step 1: Brands Upsert
  if (!opts.imagesOnly && !opts.dryRun && db) {
    console.log("\n[1/4] Synchronizing Brands...");
    const insertBrandStmt = db.prepare(`
      INSERT OR REPLACE INTO brands (id, name, slug, country, description, service_notes)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    for (const brand of ENRICHED_BRANDS) {
      insertBrandStmt.run(
        brand.id,
        brand.name,
        brand.slug,
        brand.country,
        brand.description,
        brand.serviceNotes
      );
      console.log(`  ✓ Brand: ${brand.name} (${brand.slug})`);
    }
  }

  // Step 2: Image Enrichment
  console.log("\n[2/4] Generating & Enriching Product Images...");
  const modelImages = new Map<string, string>();

  for (const model of filteredModels) {
    const brand = brandsMap.get(model.brandId);
    if (!brand) continue;

    if (opts.dryRun) {
      console.log(`  [Dry Run] Would generate/enrich image for ${model.brandSlug} / ${model.slug}`);
      modelImages.set(model.id, model.imageUrl || `/uploads/generators/${brand.slug}/${model.slug}.png`);
      continue;
    }

    try {
      const res = await enrichModelImage({
        model,
        brand,
        forceSvgFallback: false,
      });
      modelImages.set(model.id, res.relativeUrl);
      console.log(`  ✓ Image [${res.source}]: ${model.modelCode} -> ${res.relativeUrl}`);
    } catch (err: any) {
      console.error(`  ✗ Error enriching image for ${model.modelCode}:`, err.message);
      // Fallback relative path
      modelImages.set(model.id, model.imageUrl || `/uploads/generators/${brand.slug}/${model.slug}.png`);
    }
  }

  // Step 3: Equipment Models & Consumables Upsert
  if (!opts.imagesOnly && !opts.dryRun && db) {
    console.log("\n[3/4] Ingesting Technical Equipment Specs...");
    const insertModelStmt = db.prepare(`
      INSERT OR REPLACE INTO equipment_models (
        id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
        primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
        dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const insertConsumableStmt = db.prepare(`
      INSERT OR REPLACE INTO consumables (
        id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents
      ) VALUES (?, ?, ?, ?, ?)
    `);

    let consumableCounter = 1;

    for (const model of filteredModels) {
      const imageUrl = model.imageUrl || modelImages.get(model.id) || `/uploads/generators/${model.brandSlug}/${model.slug}.png`;
      const brochureUrl = model.brochureR2Url || `https://media.machinespecs.in/brochures/${model.slug}.pdf`;
      const specsJson = JSON.stringify(model.specs);

      insertModelStmt.run(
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
      );

      // Consumables
      for (const item of model.consumables) {
        const conId = `con_${model.id}_${item.partType.toLowerCase().replace(/[^a-z0-9]/g, "_")}`;
        insertConsumableStmt.run(
          conId,
          model.id,
          item.partType,
          item.oemPartNumber,
          item.aftermarketEquivalents
        );
        consumableCounter++;
      }

      console.log(`  ✓ Model: ${model.modelCode} (${model.primaryRatingValue} ${model.primaryRatingUnit}, ${model.complianceStandard})`);
    }
  }

  // Step 4: Export Sync SQL (migrations/0002_seed_data.sql and prisma/seed.ts)
  if (opts.exportSql && !opts.dryRun) {
    console.log("\n[4/4] Exporting Seed Migrations & Prisma Files...");
    exportMigrationSql(modelImages);
  }

  if (db) {
    const finalCount = db.query("SELECT COUNT(*) as count FROM equipment_models").get() as { count: number };
    const conCount = db.query("SELECT COUNT(*) as count FROM consumables").get() as { count: number };
    const brandCount = db.query("SELECT COUNT(*) as count FROM brands").get() as { count: number };
    console.log("\n=================================================");
    console.log(`✓ Enrichment Complete! Active Database Status:`);
    console.log(`  Brands: ${brandCount.count}`);
    console.log(`  Equipment Models: ${finalCount.count} (Enriched from original 13)`);
    console.log(`  Consumables: ${conCount.count}`);
    console.log("=================================================");
    db.close();
  }

  return {
    success: true,
    modelsCount: filteredModels.length,
    brandsCount: ENRICHED_BRANDS.length,
  };
}

function exportMigrationSql(modelImages: Map<string, string>) {
  const lines: string[] = [];
  lines.push("-- MachineSpecs.in Cloudflare D1 Automated Enriched Seed Dataset");
  lines.push("-- Industrial & Commercial Machinery Technical Specification Database");
  lines.push("");
  lines.push("-- 1. Categories");
  lines.push(`INSERT OR REPLACE INTO categories (id, name, slug, icon_name, description, spec_schema_json, is_active) VALUES`);
  lines.push(`('cat_dg', 'Diesel Generators', 'diesel-generators', 'Zap', 'Industrial prime and standby diesel generator sets compliant with Indian CPCB IV+ and CPCB II emission standards for factories, data centers, hospitals, and commercial real estate.', '{"groups":[{"name":"Electrical & Ratings","fields":[{"key":"primeRatingKw","label":"Prime Power","unit":"kW"},{"key":"standbyRatingKva","label":"Standby Rating","unit":"kVA"},{"key":"voltage","label":"Rated Voltage","unit":"V"},{"key":"powerFactor","label":"Power Factor","unit":"lagging"},{"key":"ratedCurrentAmps","label":"Rated Current","unit":"Amps"}]},{"name":"Diesel Engine Architecture","fields":[{"key":"engineMake","label":"Engine Make","unit":""},{"key":"engineModel","label":"Engine Model","unit":""},{"key":"cylinders","label":"Cylinder Configuration","unit":""},{"key":"aspiration","label":"Aspiration Type","unit":""},{"key":"displacementCc","label":"Engine Displacement","unit":"cc"},{"key":"boreStrokeMm","label":"Bore x Stroke","unit":"mm"},{"key":"ratedRpm","label":"Rated Engine Speed","unit":"RPM"},{"key":"coolingSystem","label":"Cooling System","unit":""},{"key":"governorType","label":"Governor Class","unit":""}]},{"name":"Fuel & Operational Economics","fields":[{"key":"fuelTankCapacityLiters","label":"Fuel Tank Capacity","unit":"Liters"},{"key":"fuelConsumption100Lph","label":"Fuel Consumption (100% Load)","unit":"L/hr"},{"key":"fuelConsumption75Lph","label":"Fuel Consumption (75% Load)","unit":"L/hr"},{"key":"fuelConsumption50Lph","label":"Fuel Consumption (50% Load)","unit":"L/hr"},{"key":"lubeOilCapacityLiters","label":"Lube Oil Sump Capacity","unit":"Liters"},{"key":"lubeOilGrade","label":"Recommended Lube Oil","unit":""},{"key":"oilChangeIntervalHours","label":"Service Interval","unit":"Hours"}]},{"name":"Alternator & Control System","fields":[{"key":"alternatorMake","label":"Alternator Make","unit":""},{"key":"insulationClass","label":"Insulation Class","unit":""},{"key":"ipProtection","label":"Enclosure IP Protection","unit":""},{"key":"controlPanelModel","label":"AMF / Digital Controller","unit":""},{"key":"enclosureType","label":"Acoustic Canopy Type","unit":""}]}]}', 1),`);
  lines.push(`('cat_compressor', 'Industrial Air Compressors', 'industrial-air-compressors', 'Wind', 'Rotary screw, reciprocating, and centrifugal air compressors engineered for plant utilities, CNC machine shops, and textile mills.', '{"groups":[{"name":"Compressor Performance","fields":[{"key":"freeAirDeliveryCfm","label":"Free Air Delivery","unit":"CFM"},{"key":"workingPressureBar","label":"Working Pressure","unit":"bar"},{"key":"motorPowerHp","label":"Motor Power","unit":"HP"},{"key":"coolingMethod","label":"Cooling Method","unit":""}]}]}', 0),`);
  lines.push(`('cat_solar', 'Solar Inverters', 'solar-inverters', 'Sun', 'Grid-tied, hybrid, and central commercial solar inverters with MPPT trackers for rooftop and industrial ground-mounted PV plants.', '{"groups":[]}', 0),`);
  lines.push(`('cat_food', 'Commercial Food Processing', 'commercial-food-processing', 'Utensils', 'Heavy-duty pulverizers, commercial dough kneaders, stainless steel steam kettles, and blast freezers for Indian commercial kitchens and FMCG plants.', '{"groups":[]}', 0);`);
  lines.push("");

  lines.push("-- 2. Brands");
  lines.push("INSERT OR REPLACE INTO brands (id, name, slug, country, description, service_notes) VALUES");
  const brandRows = ENRICHED_BRANDS.map((b) => {
    const desc = b.description.replace(/'/g, "''");
    const notes = b.serviceNotes.replace(/'/g, "''");
    return `('${b.id}', '${b.name}', '${b.slug}', '${b.country}', '${desc}', '${notes}')`;
  });
  lines.push(brandRows.join(",\n") + ";");
  lines.push("");

  lines.push("-- 3. Equipment Models");
  lines.push(`INSERT OR REPLACE INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES`);

  const modelRows = ENRICHED_MODELS.map((m) => {
    const imgUrl = m.imageUrl || modelImages.get(m.id) || `/uploads/generators/${m.brandSlug}/${m.slug}.png`;
    const brochureUrl = m.brochureR2Url || `https://media.machinespecs.in/brochures/${m.slug}.pdf`;
    const specsJson = JSON.stringify(m.specs).replace(/'/g, "''");
    return `('${m.id}', 'cat_dg', '${m.brandId}', '${m.modelCode}', '${m.slug}', '${m.seriesName}', '${m.productionStatus}', '${m.complianceStandard}', ${m.primaryRatingValue}, '${m.primaryRatingUnit}', '${m.phaseOrPowerType}', ${m.lengthMm}, ${m.widthMm}, ${m.heightMm}, ${m.dryWeightKg}, ${m.noiseLevelDba}, '${specsJson}', '${imgUrl}', '${brochureUrl}')`;
  });
  lines.push(modelRows.join(",\n") + ";");
  lines.push("");

  lines.push("-- 4. Consumables");
  lines.push("INSERT OR REPLACE INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents) VALUES");
  const conRows: string[] = [];
  for (const m of ENRICHED_MODELS) {
    for (const c of m.consumables) {
      const conId = `con_${m.id}_${c.partType.toLowerCase().replace(/[^a-z0-9]/g, "_")}`;
      const after = c.aftermarketEquivalents.replace(/'/g, "''");
      conRows.push(`('${conId}', '${m.id}', '${c.partType}', '${c.oemPartNumber}', '${after}')`);
    }
  }
  lines.push(conRows.join(",\n") + ";");

  const seedFilePath = path.join(process.cwd(), "migrations", "0002_seed_data.sql");
  fs.writeFileSync(seedFilePath, lines.join("\n"), "utf8");
  console.log(`  ✓ Updated ${seedFilePath} with all enriched models!`);
}

// Execute when run directly via CLI
if (import.meta.main) {
  const cliArgs = parseArgs();
  runEnrichment(cliArgs).catch((err) => {
    console.error("Enrichment failed:", err);
    process.exit(1);
  });
}
