import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

export type RasterExt = ".png" | ".jpg" | ".webp";

export interface SourcedOemImage {
  localPath: string;
  r2Key: string;
  publicUrl: string;
  sourceUrl: string;
  caption: string;
  sortOrder: number;
}

const R2_PUBLIC_URL = process.env.R2_PUBLIC_URL || "https://media.machinespecs.in";

/**
 * Validates binary magic bytes so SVGs, HTML error pages, and tiny icons are never accepted.
 */
export function detectRasterFormat(buf: Buffer): RasterExt | null {
  if (buf.length < 2048) return null; // Reject 1x1 tracking pixels and tiny icons
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
    return ".png";
  }
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return ".jpg";
  }
  if (
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return ".webp";
  }
  return null;
}

function isLikelyProductImageUrl(rawUrl: string): boolean {
  const lower = rawUrl.toLowerCase();
  if (!lower.startsWith("http")) return false;
  if (lower.endsWith(".svg") || lower.includes(".svg?")) return false;
  if (
    /(logo|favicon|sprite|icon|avatar|badge|banner-ad|pixel|tracking|flag|whatsapp|facebook|twitter|linkedin|instagram|youtube|arrow|chevron|spinner|loader|placeholder|120x120|125x125|50x50|100x100)/i.test(
      lower
    )
  ) {
    return false;
  }
  return true;
}

function resolveAbsoluteUrl(candidate: string, baseUrl: string): string | null {
  try {
    const cleaned = candidate.replace(/&amp;/g, "&").trim();
    if (!cleaned || cleaned.startsWith("data:")) return null;
    const u = new URL(cleaned, baseUrl);
    if (u.protocol !== "http:" && u.protocol !== "https:") return null;
    return u.toString();
  } catch {
    return null;
  }
}

/**
 * Extracts image URLs from a manufacturer product webpage (JSON-LD, og:image, <img>, <source>).
 */
export async function extractImageUrlsFromHtmlPage(pageUrl: string): Promise<string[]> {
  try {
    const res = await fetch(pageUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
      },
      redirect: "follow",
      signal: AbortSignal.timeout(12000),
    });
    if (!res.ok) return [];
    const ct = res.headers.get("content-type") || "";
    if (ct.includes("pdf")) {
      return [];
    }
    const html = await res.text();
    const candidates: string[] = [];

    // 1. OpenGraph / Twitter meta images
    for (const m of html.matchAll(
      /<meta[^>]+(?:property|name)=["'](?:og:image|twitter:image)["'][^>]+content=["']([^"']+)["']/gi
    )) {
      const abs = resolveAbsoluteUrl(m[1], res.url);
      if (abs && isLikelyProductImageUrl(abs)) candidates.push(abs);
    }

    // 2. JSON-LD image fields
    for (const m of html.matchAll(/"image"\s*:\s*(?:\[(.*?)\]|"([^"]+)")/gs)) {
      if (m[2]) {
        const abs = resolveAbsoluteUrl(m[2], res.url);
        if (abs && isLikelyProductImageUrl(abs)) candidates.push(abs);
      } else if (m[1]) {
        for (const sub of m[1].matchAll(/"([^"]+)"/g)) {
          const abs = resolveAbsoluteUrl(sub[1], res.url);
          if (abs && isLikelyProductImageUrl(abs)) candidates.push(abs);
        }
      }
    }

    // 3. <img> src / data-src / data-lazy-src and <source srcset>
    for (const m of html.matchAll(
      /<(?:img|source)[^>]+(?:src|data-src|data-lazy-src|data-original)=["']([^"']+)["']/gi
    )) {
      const abs = resolveAbsoluteUrl(m[1], res.url);
      if (abs && isLikelyProductImageUrl(abs)) candidates.push(abs);
    }

    // 4. Direct image URLs embedded in script/JSON blocks (common on IndiaMART / Next / Shopify OEM sites)
    for (const m of html.matchAll(
      /https?:\/\/[^"'\s<>\\]+\.(?:jpg|jpeg|png|webp)(?:\?[^"'\s<>\\]*)?/gi
    )) {
      if (isLikelyProductImageUrl(m[0])) candidates.push(m[0]);
    }

    return [...new Set(candidates)];
  } catch {
    return [];
  }
}

/**
 * Extracts embedded JPEG product photos directly from an official OEM PDF brochure
 * by scanning JPEG SOI (FF D8 FF) ... EOI (FF D9) markers inside PDF streams.
 */
export async function extractJpegsFromPdfUrl(pdfUrl: string, maxImages = 3): Promise<Buffer[]> {
  try {
    const res = await fetch(pdfUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
      },
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) return [];
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.subarray(0, 5).toString("ascii") !== "%PDF-") return [];

    const out: Buffer[] = [];
    let offset = 0;
    while (offset < buf.length - 4 && out.length < maxImages * 3) {
      const start = buf.indexOf(Buffer.from([0xff, 0xd8, 0xff]), offset);
      if (start === -1) break;
      const end = buf.indexOf(Buffer.from([0xff, 0xd9]), start + 4);
      if (end === -1) break;
      const slice = buf.subarray(start, end + 2);
      // Filter out tiny embedded icons/fonts/thumbnails (< 8 KB) and huge full-page scans (> 4 MB)
      if (slice.length >= 8192 && slice.length <= 4 * 1024 * 1024) {
        out.push(Buffer.from(slice));
      }
      offset = end + 2;
    }
    return out.slice(0, maxImages);
  } catch {
    return [];
  }
}

async function downloadVerifiedRaster(url: string): Promise<{ buffer: Buffer; ext: RasterExt } | null> {
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
        Accept: "image/avif,image/webp,image/png,image/jpeg,*/*;q=0.8",
      },
      redirect: "follow",
      signal: AbortSignal.timeout(12000),
    });
    if (!res.ok) return null;
    const ct = (res.headers.get("content-type") || "").toLowerCase();
    if (ct.includes("svg") || ct.includes("html")) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    const ext = detectRasterFormat(buf);
    if (!ext) return null;
    return { buffer: buf, ext };
  } catch {
    return null;
  }
}

/**
 * Sources 1..maxImages authentic raster product images for a model from official OEM
 * image URLs, product webpages, or OEM PDF brochures. Never creates generic SVGs.
 */
export async function sourceOriginalOemImages(input: {
  brandSlug: string;
  brandName: string;
  modelCode: string;
  modelSlug: string;
  candidateImageUrls?: string[];
  candidatePageUrls?: string[];
  candidatePdfUrls?: string[];
  maxImages?: number;
}): Promise<SourcedOemImage[]> {
  const maxImages = Math.max(1, input.maxImages ?? 3);
  const brandDir = path.resolve(process.cwd(), "public", "uploads", "generators", input.brandSlug);
  fs.mkdirSync(brandDir, { recursive: true });

  const results: SourcedOemImage[] = [];
  const seenHashes = new Set<string>();

  const saveVerifiedBuffer = (
    buffer: Buffer,
    ext: RasterExt,
    sourceUrl: string,
    caption: string
  ) => {
    if (results.length >= maxImages) return;
    const hash = crypto.createHash("sha256").update(buffer).digest("hex");
    if (seenHashes.has(hash)) return;
    seenHashes.add(hash);

    const idx = results.length;
    const filename = idx === 0 ? `${input.modelSlug}${ext}` : `${input.modelSlug}-${idx + 1}${ext}`;
    const localPath = path.join(brandDir, filename);
    fs.writeFileSync(localPath, buffer);

    // Clean up any legacy SVG if present
    const legacySvg = path.join(brandDir, `${input.modelSlug}.svg`);
    if (fs.existsSync(legacySvg)) fs.unlinkSync(legacySvg);

    const r2Key = `generators/${input.brandSlug}/${filename}`;
    results.push({
      localPath,
      r2Key,
      publicUrl: `${R2_PUBLIC_URL}/${r2Key}`,
      sourceUrl,
      caption,
      sortOrder: idx,
    });
  };

  // 1. Direct candidate image URLs
  for (const url of input.candidateImageUrls || []) {
    if (results.length >= maxImages) break;
    if (!isLikelyProductImageUrl(url)) continue;
    const img = await downloadVerifiedRaster(url);
    if (img) {
      saveVerifiedBuffer(
        img.buffer,
        img.ext,
        url,
        `${input.brandName} ${input.modelCode} Official View ${results.length + 1}`
      );
    }
  }

  // 2. Scrape OEM product pages (collecting multiple angles if present)
  for (const pageUrl of input.candidatePageUrls || []) {
    if (results.length >= maxImages) break;
    const extracted = await extractImageUrlsFromHtmlPage(pageUrl);
    for (const imgUrl of extracted) {
      if (results.length >= maxImages) break;
      const img = await downloadVerifiedRaster(imgUrl);
      if (img) {
        saveVerifiedBuffer(
          img.buffer,
          img.ext,
          imgUrl,
          `${input.brandName} ${input.modelCode} OEM View ${results.length + 1}`
        );
      }
    }
  }

  // 3. Extract embedded photos from official OEM PDF brochures
  for (const pdfUrl of input.candidatePdfUrls || []) {
    if (results.length >= maxImages) break;
    const jpegs = await extractJpegsFromPdfUrl(pdfUrl, maxImages - results.length);
    for (const buf of jpegs) {
      saveVerifiedBuffer(
        buf,
        ".jpg",
        pdfUrl,
        `${input.brandName} ${input.modelCode} Datasheet Photo ${results.length + 1}`
      );
    }
  }

  return results;
}
