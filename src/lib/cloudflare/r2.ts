import fs from "fs";
import path from "path";
import { R2Bucket, R2ObjectMetadata } from "./types";
import { getCloudflareContext } from "@opennextjs/cloudflare";

export const R2_PUBLIC_URL =
  process.env.R2_PUBLIC_URL || "https://media.machinespecs.in";

export function getR2Bucket(): R2Bucket | null {
  try {
    const ctx = getCloudflareContext();
    const env = ctx?.env as any;
    if (env?.STORAGE && typeof env.STORAGE.put === "function") {
      return env.STORAGE as R2Bucket;
    }
  } catch {}

  const globalEnv = (globalThis as any).process?.env?.STORAGE || (globalThis as any).STORAGE;
  if (globalEnv && typeof globalEnv.put === "function") {
    return globalEnv as R2Bucket;
  }
  return null;
}

export function getR2AssetUrl(key: string): string {
  if (!key) return "";
  if (key.startsWith("https://machinespecs.in/brochures/")) {
    return key.replace("https://machinespecs.in/brochures/", `${R2_PUBLIC_URL}/brochures/`);
  }
  if (key.startsWith("http://") || key.startsWith("https://")) return key;
  if (key.startsWith("/uploads/")) {
    return `${R2_PUBLIC_URL}/${key.slice("/uploads/".length)}`;
  }
  if (key.startsWith("/")) return key;
  return `${R2_PUBLIC_URL}/${key}`;
}

/**
 * Upload a file/buffer to Cloudflare R2 with local fallback
 */
export async function uploadToR2(
  key: string,
  data: Buffer | ArrayBuffer | Uint8Array,
  contentType: string = "application/octet-stream"
): Promise<{ key: string; url: string; size: number }> {
  const cleanKey = key.startsWith("/") ? key.slice(1) : key;
  const r2 = getR2Bucket();

  if (r2) {
    const res = await r2.put(cleanKey, data, {
      httpMetadata: { contentType },
    });
    return {
      key: cleanKey,
      url: getR2AssetUrl(cleanKey),
      size: res.size,
    };
  }

  // Local filesystem fallback
  const localDir = path.join(process.cwd(), "public", "uploads", path.dirname(cleanKey));
  if (!fs.existsSync(localDir)) {
    fs.mkdirSync(localDir, { recursive: true });
  }
  const filePath = path.join(process.cwd(), "public", "uploads", cleanKey);
  const buffer = Buffer.isBuffer(data) ? data : Buffer.from(data as any);
  fs.writeFileSync(filePath, buffer);

  return {
    key: cleanKey,
    url: `/uploads/${cleanKey}`,
    size: buffer.length,
  };
}

function getMimeType(filePathOrKey: string): string {
  const ext = path.extname(filePathOrKey).toLowerCase();
  switch (ext) {
    case ".pdf":
      return "application/pdf";
    case ".png":
      return "image/png";
    case ".jpg":
    case ".jpeg":
      return "image/jpeg";
    case ".webp":
      return "image/webp";
    case ".svg":
      return "image/svg+xml";
    default:
      return "application/octet-stream";
  }
}

/**
 * Retrieve a file from Cloudflare R2 or local filesystem fallback
 */
export async function getFromR2(key: string): Promise<{
  data: Buffer;
  contentType: string;
} | null> {
  const cleanKey = key.startsWith("/") ? key.slice(1) : key;
  const expectedMime = getMimeType(cleanKey);
  const r2 = getR2Bucket();

  if (r2) {
    const obj = await r2.get(cleanKey);
    if (!obj) return null;
    const arrayBuffer = await obj.arrayBuffer();
    const declaredType = obj.httpMetadata?.contentType;
    const contentType = declaredType && declaredType !== "application/octet-stream"
      ? declaredType
      : expectedMime;

    return {
      data: Buffer.from(arrayBuffer),
      contentType,
    };
  }

  // 2. Local filesystem / build assets fallback
  const searchPaths = [
    path.join(process.cwd(), "public", "uploads", cleanKey),
    path.join(process.cwd(), ".open-next", "assets", "uploads", cleanKey),
  ];

  for (const filePath of searchPaths) {
    try {
      if (fs.existsSync(filePath)) {
        return {
          data: fs.readFileSync(filePath),
          contentType: expectedMime,
        };
      }
    } catch {}
  }

  // 3. Cloudflare ASSETS binding fallback (edge CDN)
  try {
    const ctx = getCloudflareContext();
    const env = ctx?.env as any;
    if (env?.ASSETS && typeof env.ASSETS.fetch === "function") {
      const assetRes = await env.ASSETS.fetch(new URL(`/uploads/${cleanKey}`, "http://assets.local"));
      if (assetRes.ok) {
        const buf = Buffer.from(await assetRes.arrayBuffer());
        return {
          data: buf,
          contentType: expectedMime,
        };
      }
    }
  } catch {}

  return null;
}
