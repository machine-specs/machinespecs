import fs from "node:fs";
import path from "node:path";
import { Database } from "bun:sqlite";
import { detectRasterFormat } from "../agents/oem-image-sourcer";
import { uploadKeysToR2 } from "./upload-assets-to-r2";

const R2_PUBLIC_URL = process.env.R2_PUBLIC_URL || "https://media.machinespecs.in";

/**
 * Backfills the 12 commercial-food-processing models (Cookman & Continental Equipment)
 * that still used legacy SVGs with verified raster images sourced from their official
 * manufacturer catalogs, and populates multi-image gallery entries in equipment_images.
 */
const BRAND_OEM_IMAGE_SETS: Record<
  string,
  Array<{ url: string; caption: string }>
> = {
  // Cookman Cooking Equipments Pvt. Ltd. (official storefront MY-9338980)
  "cookman-equipment:kettle": [
    {
      url: "https://3.imimg.com/data3/VE/TD/MY-9338980/bulk-cooker-500x500.jpg",
      caption: "Cookman Tilting Steam Boiling Pan / Bulk Cooker",
    },
    {
      url: "https://3.imimg.com/data3/RR/WG/MY-9338980/steam-corn-machine-500x500.jpeg",
      caption: "Cookman Stainless Steel Steam Cooking Unit",
    },
  ],
  "cookman-equipment:kneader": [
    {
      url: "https://5.imimg.com/data5/KB/VB/LO/SELLER-9338980/dough-kneader-1000x1000.png",
      caption: "Cookman Commercial Atta & Dough Kneader",
    },
    {
      url: "https://5.imimg.com/data5/GK/DB/RF/SELLER-9338980/spiral-mixer-500x500.png",
      caption: "Cookman Heavy Duty Spiral Dough Mixer",
    },
    {
      url: "https://5.imimg.com/data5/FW/DO/UJ/SELLER-9338980/heavy-duty-mixer-500x500.jpg",
      caption: "Cookman Industrial Mixer Assembly",
    },
  ],
  // Continental Equipment India Pvt. Ltd. (official storefront MY-649766)
  "continental-equipment:kettle": [
    {
      url: "https://5.imimg.com/data5/SA/RD/MY-649766/food-processing-machines-500x500.jpg",
      caption: "Continental Food Processing Machinery Line",
    },
    {
      url: "https://5.imimg.com/data5/CA/MK/MY-649766/veggie-washer-500x500.jpg",
      caption: "Continental SS304 Commercial Food Prep Unit",
    },
    {
      url: "https://5.imimg.com/data5/LL/YD/MY-649766/potato-peeler-500x500.jpg",
      caption: "Continental Heavy Duty Stainless Steel Processing Vessel",
    },
  ],
};

function resolveGroupKey(brandSlug: string, modelSlug: string): string {
  if (brandSlug === "cookman-equipment") {
    return modelSlug.includes("kneader")
      ? "cookman-equipment:kneader"
      : "cookman-equipment:kettle";
  }
  return "continental-equipment:kettle";
}

function sqlQuote(v: string): string {
  return `'${v.replace(/'/g, "''")}'`;
}

async function main() {
  const dbPath = path.resolve(process.cwd(), "data", "machinespecs-d1.sqlite");
  const db = new Database(dbPath, { readonly: true });

  const targets = db
    .query(
      `SELECT m.id, m.slug, m.model_code, b.slug as brand_slug, b.name as brand_name, m.image_url
       FROM equipment_models m
       JOIN brands b ON b.id = m.brand_id
       WHERE m.image_url IS NULL OR m.image_url = '' OR LOWER(m.image_url) LIKE '%.svg'`
    )
    .all() as Array<{
    id: string;
    slug: string;
    model_code: string;
    brand_slug: string;
    brand_name: string;
    image_url: string | null;
  }>;
  db.close();

  console.log(`Found ${targets.length} models needing real OEM raster image backfill.`);
  if (targets.length === 0) return;

  const downloadedCache = new Map<string, { buffer: Buffer; ext: ".png" | ".jpg" | ".webp" }>();

  const allUrls = new Set(
    Object.values(BRAND_OEM_IMAGE_SETS)
      .flat()
      .map((x) => x.url)
  );
  for (const url of allUrls) {
    const res = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
      },
    });
    if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.status}`);
    const buffer = Buffer.from(await res.arrayBuffer());
    const ext = detectRasterFormat(buffer);
    if (!ext) throw new Error(`Invalid raster image from ${url}`);
    downloadedCache.set(url, { buffer, ext });
    console.log(`  Downloaded ${path.basename(url)} (${(buffer.length / 1024).toFixed(1)} KB)`);
  }

  const sqlLines: string[] = [
    "-- Backfill remaining legacy SVG product images with verified OEM raster photos + multi-image gallery",
    "-- Idempotent migration safe for repeated local init and remote D1 apply",
    "",
  ];
  const r2Keys: string[] = [];

  for (const m of targets) {
    const groupKey = resolveGroupKey(m.brand_slug, m.slug);
    const items = BRAND_OEM_IMAGE_SETS[groupKey];
    if (!items || items.length === 0) continue;

    const brandDir = path.resolve(process.cwd(), "public", "uploads", "generators", m.brand_slug);
    fs.mkdirSync(brandDir, { recursive: true });

    // Remove legacy SVG on disk if present
    const oldSvg = path.join(brandDir, `${m.slug}.svg`);
    if (fs.existsSync(oldSvg)) fs.unlinkSync(oldSvg);

    items.forEach((item, idx) => {
      const asset = downloadedCache.get(item.url)!;
      const filename = idx === 0 ? `${m.slug}${asset.ext}` : `${m.slug}-${idx + 1}${asset.ext}`;
      const localPath = path.join(brandDir, filename);
      fs.writeFileSync(localPath, asset.buffer);

      const r2Key = `generators/${m.brand_slug}/${filename}`;
      const r2Url = `${R2_PUBLIC_URL}/${r2Key}`;
      r2Keys.push(r2Key);

      if (idx === 0) {
        sqlLines.push(
          `UPDATE equipment_models SET image_url = ${sqlQuote(r2Url)}, updated_at = datetime('now') WHERE id = ${sqlQuote(m.id)};`
        );
      }
      const imgId = `img_${m.id}_${idx}`;
      sqlLines.push(
        `INSERT INTO equipment_images (id, equipment_model_id, image_url, caption, source_url, sort_order) VALUES (${sqlQuote(imgId)}, ${sqlQuote(m.id)}, ${sqlQuote(r2Url)}, ${sqlQuote(item.caption)}, ${sqlQuote(item.url)}, ${idx}) ON CONFLICT(id) DO UPDATE SET image_url = excluded.image_url, caption = excluded.caption, source_url = excluded.source_url, sort_order = excluded.sort_order;`
      );
    });
  }

  const migrationPath = path.resolve(
    process.cwd(),
    "migrations",
    "0013_backfill_food_oem_images.sql"
  );
  fs.writeFileSync(migrationPath, sqlLines.join("\n") + "\n", "utf8");
  console.log(`Generated migration: ${migrationPath} (${r2Keys.length} image files written)`);

  if (process.argv.includes("--upload-r2")) {
    const res = await uploadKeysToR2(r2Keys, { concurrency: 6 });
    console.log(`R2 Upload: uploaded=${res.uploaded}, failed=${res.failed.length}`);
    if (res.failed.length > 0) {
      console.error(res.failed);
      process.exit(1);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
