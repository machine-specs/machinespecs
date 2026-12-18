import fs from "fs";
import path from "path";
import { CATEGORY_REGISTRY } from "../src/lib/enrichment/category-registry";
import { FOOD_BRANDS, FOOD_MODELS } from "../src/lib/enrichment/food-catalog-data";

console.log("Generating 0007_commercial_food_processing_seed.sql...");

const cat = CATEGORY_REGISTRY["commercial-food-processing"];

let sql = `-- MachineSpecs.in Cloudflare D1 Commercial Food Processing Seed\n\n`;

// 1. Category
sql += `-- 1. Category\n`;
const specSchemaStr = JSON.stringify(cat.specSchema).replace(/'/g, "''");
const catDesc = cat.description.replace(/'/g, "''");
sql += `INSERT INTO categories (id, name, slug, icon_name, description, spec_schema_json, is_active)\n`;
sql += `VALUES ('${cat.id}', '${cat.name}', '${cat.slug}', '${cat.iconName}', '${catDesc}', '${specSchemaStr}', 1)\n`;
sql += `ON CONFLICT(id) DO UPDATE SET\n`;
sql += `  name = excluded.name,\n`;
sql += `  slug = excluded.slug,\n`;
sql += `  icon_name = excluded.icon_name,\n`;
sql += `  description = excluded.description,\n`;
sql += `  spec_schema_json = excluded.spec_schema_json,\n`;
sql += `  is_active = 1;\n\n`;

// 2. Brands
sql += `-- 2. Brands\n`;
for (const b of FOOD_BRANDS) {
  const bName = b.name.replace(/'/g, "''");
  const bDesc = b.description.replace(/'/g, "''");
  const bNotes = (b.serviceNotes || "").replace(/'/g, "''");
  sql += `INSERT INTO brands (id, name, slug, country, description, service_notes)\n`;
  sql += `VALUES ('${b.id}', '${bName}', '${b.slug}', '${b.country}', '${bDesc}', '${bNotes}')\n`;
  sql += `ON CONFLICT(id) DO UPDATE SET\n`;
  sql += `  name = excluded.name,\n`;
  sql += `  slug = excluded.slug,\n`;
  sql += `  country = excluded.country,\n`;
  sql += `  description = excluded.description,\n`;
  sql += `  service_notes = excluded.service_notes;\n`;
}
sql += `\n`;

// 3. Equipment Models & Consumables
sql += `-- 3. Equipment Models\n`;
for (const m of FOOD_MODELS) {
  const specsJson = JSON.stringify(m.specs).replace(/'/g, "''");
  const imageUrl = m.imageUrl || `/uploads/generators/${m.brandSlug}/${m.slug}.svg`;
  const brochureUrl = m.brochureR2Url || `https://machinespecs.in/brochures/${m.slug}.pdf`;
  const seriesName = m.seriesName.replace(/'/g, "''");
  const modelCode = m.modelCode.replace(/'/g, "''");

  sql += `INSERT INTO equipment_models (\n`;
  sql += `  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,\n`;
  sql += `  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,\n`;
  sql += `  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url\n`;
  sql += `) VALUES (\n`;
  sql += `  '${m.id}', 'cat_food', '${m.brandId}', '${modelCode}', '${m.slug}', '${seriesName}', '${m.productionStatus}', '${m.complianceStandard}',\n`;
  sql += `  ${m.primaryRatingValue}, '${m.primaryRatingUnit}', '${m.phaseOrPowerType}', ${m.lengthMm}, ${m.widthMm}, ${m.heightMm},\n`;
  sql += `  ${m.dryWeightKg}, ${m.noiseLevelDba}, '${specsJson}', '${imageUrl}', '${brochureUrl}'\n`;
  sql += `) ON CONFLICT(id) DO UPDATE SET\n`;
  sql += `  category_id = excluded.category_id,\n`;
  sql += `  brand_id = excluded.brand_id,\n`;
  sql += `  model_code = excluded.model_code,\n`;
  sql += `  slug = excluded.slug,\n`;
  sql += `  series_name = excluded.series_name,\n`;
  sql += `  production_status = excluded.production_status,\n`;
  sql += `  compliance_standard = excluded.compliance_standard,\n`;
  sql += `  primary_rating_value = excluded.primary_rating_value,\n`;
  sql += `  primary_rating_unit = excluded.primary_rating_unit,\n`;
  sql += `  phase_or_power_type = excluded.phase_or_power_type,\n`;
  sql += `  length_mm = excluded.length_mm,\n`;
  sql += `  width_mm = excluded.width_mm,\n`;
  sql += `  height_mm = excluded.height_mm,\n`;
  sql += `  dry_weight_kg = excluded.dry_weight_kg,\n`;
  sql += `  noise_level_dba = excluded.noise_level_dba,\n`;
  sql += `  specs_json = excluded.specs_json,\n`;
  sql += `  image_url = excluded.image_url,\n`;
  sql += `  brochure_r2_url = excluded.brochure_r2_url,\n`;
  sql += `  updated_at = datetime('now');\n\n`;

  // Consumables
  for (const c of m.consumables) {
    const conId = `con_${m.id}_${c.partType.toLowerCase().replace(/[^a-z0-9]/g, "_")}`;
    const pType = c.partType.replace(/'/g, "''");
    const oemPart = c.oemPartNumber.replace(/'/g, "''");
    const afterMkt = c.aftermarketEquivalents.replace(/'/g, "''");

    sql += `INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)\n`;
    sql += `VALUES ('${conId}', '${m.id}', '${pType}', '${oemPart}', '${afterMkt}')\n`;
    sql += `ON CONFLICT(id) DO UPDATE SET\n`;
    sql += `  part_type = excluded.part_type,\n`;
    sql += `  oem_part_number = excluded.oem_part_number,\n`;
    sql += `  aftermarket_equivalents = excluded.aftermarket_equivalents;\n`;
  }
  sql += `\n`;
}

const migrationPath = path.join(process.cwd(), "migrations", "0007_commercial_food_processing_seed.sql");
fs.writeFileSync(migrationPath, sql, "utf8");
console.log(`Generated migration at: ${migrationPath}`);
