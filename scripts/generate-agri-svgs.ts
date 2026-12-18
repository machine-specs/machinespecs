import path from "path";
import fs from "fs";
import { AGRI_BRANDS, AGRI_MODELS } from "../src/lib/enrichment/agri-catalog-data";
import { generateTractorSvg } from "../src/lib/enrichment/image-generator";

console.log("Generating Tractor SVGs for all agricultural machinery models...");

const brandsMap = new Map(AGRI_BRANDS.map((b) => [b.id, b]));
let count = 0;

for (const model of AGRI_MODELS) {
  const brand = brandsMap.get(model.brandId);
  if (!brand) continue;

  const destFolder = path.join(process.cwd(), "public", "uploads", "generators", model.brandSlug);
  if (!fs.existsSync(destFolder)) {
    fs.mkdirSync(destFolder, { recursive: true });
  }

  const svgContent = generateTractorSvg({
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

console.log(`Successfully generated ${count} tractor SVGs across ${AGRI_BRANDS.length} brands!`);
