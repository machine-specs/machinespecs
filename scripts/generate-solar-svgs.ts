import path from "path";
import fs from "fs";
import { SOLAR_BRANDS, SOLAR_MODELS } from "../src/lib/enrichment/solar-catalog-data";
import { generateSolarInverterSvg } from "../src/lib/enrichment/image-generator";

console.log("Generating Solar Inverter SVGs for all commercial models...");

const brandsMap = new Map(SOLAR_BRANDS.map((b) => [b.id, b]));
let count = 0;

for (const model of SOLAR_MODELS) {
  const brand = brandsMap.get(model.brandId);
  if (!brand) continue;

  const destFolder = path.join(process.cwd(), "public", "uploads", "generators", model.brandSlug);
  if (!fs.existsSync(destFolder)) {
    fs.mkdirSync(destFolder, { recursive: true });
  }

  const svgContent = generateSolarInverterSvg({
    brandSlug: model.brandSlug,
    brandName: brand.name,
    modelCode: model.modelCode,
    primaryRatingValue: model.primaryRatingValue,
    primaryRatingUnit: model.primaryRatingUnit,
    complianceStandard: model.complianceStandard,
    seriesName: model.seriesName,
    lengthMm: model.lengthMm,
    widthMm: model.widthMm,
    heightMm: model.heightMm,
  });

  const filePath = path.join(destFolder, `${model.slug}.svg`);
  fs.writeFileSync(filePath, svgContent, "utf8");
  count++;
}

console.log(`Successfully generated ${count} solar inverter SVGs across ${SOLAR_BRANDS.length} brands!`);
