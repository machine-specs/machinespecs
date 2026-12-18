import fs from "fs";
import path from "path";
import {
  ImageGeneratorOptions,
  BRAND_THEMES,
  generateGeneratorCanopySvg,
  generateTractorSvg,
  saveGeneratorSvg,
} from "../../src/lib/enrichment/image-generator";

export type { ImageGeneratorOptions };
export { BRAND_THEMES, generateGeneratorCanopySvg, generateTractorSvg, saveGeneratorSvg };
