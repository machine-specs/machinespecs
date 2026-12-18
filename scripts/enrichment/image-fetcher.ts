import fs from "fs";
import path from "path";
import { EquipmentModelInput, BrandInput } from "./types";

interface EnrichImageOptions {
  model: EquipmentModelInput;
  brand: BrandInput;
  forceSvgFallback?: boolean;
}

export interface ImageEnrichmentResult {
  relativeUrl: string;
  source: "downloaded" | "oem_photo" | "cached";
  localPath: string;
}

export async function enrichModelImage(
  opts: EnrichImageOptions
): Promise<ImageEnrichmentResult> {
  const { model, brand } = opts;
  const brandSlug = brand.slug;
  const modelSlug = model.slug;

  const publicGeneratorsDir = path.join(process.cwd(), "public", "uploads", "generators", brandSlug);
  if (!fs.existsSync(publicGeneratorsDir)) {
    fs.mkdirSync(publicGeneratorsDir, { recursive: true });
  }

  // 1. Check if model already has an explicit imageUrl or an actual OEM photo on disk
  if (fs.existsSync(publicGeneratorsDir)) {
    const files = fs.readdirSync(publicGeneratorsDir);
    const existingPhoto = files.find(
      (f) => f.startsWith(`${modelSlug}.`) && !f.endsWith(".svg")
    );
    if (existingPhoto) {
      const destPath = path.join(publicGeneratorsDir, existingPhoto);
      const relativeDestUrl = `/uploads/generators/${brandSlug}/${existingPhoto}`;
      return {
        relativeUrl: relativeDestUrl,
        source: "oem_photo",
        localPath: destPath,
      };
    }
  }

  // 2. If model has an externalImageUrl, download it
  if (model.externalImageUrl) {
    try {
      const ext = path.extname(model.externalImageUrl).split("?")[0] || ".jpg";
      const destFilename = `${modelSlug}${ext}`;
      const destPath = path.join(publicGeneratorsDir, destFilename);
      const relativeDestUrl = `/uploads/generators/${brandSlug}/${destFilename}`;

      console.log(`[Image Enricher] Fetching external image for ${model.modelCode}: ${model.externalImageUrl}`);
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);

      const resp = await fetch(model.externalImageUrl, {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 MachineSpecsCrawler/1.0",
        },
        signal: controller.signal,
      });
      clearTimeout(timeout);

      if (resp.ok) {
        const contentType = resp.headers.get("content-type") || "";
        if (contentType.includes("image") || contentType.includes("octet-stream")) {
          const buffer = Buffer.from(await resp.arrayBuffer());
          if (buffer.length > 1024) {
            fs.writeFileSync(destPath, buffer);
            return {
              relativeUrl: relativeDestUrl,
              source: "downloaded",
              localPath: destPath,
            };
          }
        }
      }
    } catch (err: any) {
      console.warn(`[Image Enricher] Failed to fetch external image for ${model.modelCode}: ${err.message}`);
    }
  }

  // Fallback to model's predefined imageUrl
  const fallbackUrl = model.imageUrl || `/uploads/generators/${brandSlug}/${modelSlug}.png`;
  return {
    relativeUrl: fallbackUrl,
    source: "cached",
    localPath: path.join(publicGeneratorsDir, path.basename(fallbackUrl)),
  };
}
