import { existsSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const BUCKET_NAME = "machinespecs-r2";
const UPLOADS_ROOT = path.resolve(process.cwd(), "public/uploads");
const SUBDIRS = ["generators", "brochures", "equipment"] as const;

const MIME_TYPES: Record<string, string> = {
  ".pdf": "application/pdf",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
};

interface AssetEntry {
  key: string;
  filePath: string;
  contentType: string;
  size: number;
}

function collectAssets(dir: string, root: string, out: AssetEntry[]): void {
  if (!existsSync(dir)) return;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectAssets(fullPath, root, out);
      continue;
    }
    if (!entry.isFile()) continue;
    const ext = path.extname(entry.name).toLowerCase();
    const contentType = MIME_TYPES[ext];
    if (!contentType) continue;
    const key = path.relative(root, fullPath).replace(/\\/g, "/");
    out.push({
      key,
      filePath: fullPath,
      contentType,
      size: statSync(fullPath).size,
    });
  }
}

function resolveWranglerCmd(): string[] {
  const localScript = path.resolve(process.cwd(), "node_modules/wrangler/bin/wrangler.js");
  if (existsSync(localScript)) {
    return [process.execPath, localScript];
  }
  return ["bunx", "wrangler"];
}

async function uploadOne(
  wranglerCmd: string[],
  asset: AssetEntry
): Promise<{ ok: boolean; error?: string }> {
  const args = [
    ...wranglerCmd,
    "r2",
    "object",
    "put",
    `${BUCKET_NAME}/${asset.key}`,
    "--file",
    asset.filePath,
    "--content-type",
    asset.contentType,
    "--cache-control",
    "public, max-age=31536000, immutable",
    "--remote",
  ];

  for (let attempt = 1; attempt <= 2; attempt++) {
    const proc = Bun.spawn(args, {
      cwd: process.cwd(),
      stdout: "pipe",
      stderr: "pipe",
    });
    const exitCode = await proc.exited;
    if (exitCode === 0) {
      return { ok: true };
    }
    const stderr = await new Response(proc.stderr).text();
    const stdout = await new Response(proc.stdout).text();
    if (attempt === 2) {
      return {
        ok: false,
        error: (stderr || stdout || `Exit code ${exitCode}`).trim(),
      };
    }
    await Bun.sleep(500);
  }
  return { ok: false, error: "Unexpected upload failure" };
}

export async function uploadKeysToR2(
  keys: string[],
  options: { concurrency?: number; dryRun?: boolean } = {}
): Promise<{ uploaded: number; failed: Array<{ key: string; error: string }> }> {
  const assets: AssetEntry[] = [];
  for (const rawKey of keys) {
    const cleanKey = rawKey.replace(/^\/+/, "").replace(/^uploads\//, "");
    const filePath = path.join(UPLOADS_ROOT, cleanKey);
    if (!existsSync(filePath)) {
      console.warn(`[R2 Upload] Missing local asset: ${filePath}`);
      continue;
    }
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext];
    if (!contentType) continue;
    assets.push({
      key: cleanKey,
      filePath,
      contentType,
      size: statSync(filePath).size,
    });
  }

  if (options.dryRun || assets.length === 0) {
    return { uploaded: 0, failed: [] };
  }

  const wranglerCmd = resolveWranglerCmd();
  const concurrency = Math.max(1, options.concurrency ?? 6);
  let nextIdx = 0;
  let uploaded = 0;
  const failed: Array<{ key: string; error: string }> = [];

  async function worker() {
    while (true) {
      const idx = nextIdx++;
      if (idx >= assets.length) return;
      const asset = assets[idx];
      const res = await uploadOne(wranglerCmd, asset);
      if (res.ok) {
        uploaded++;
      } else {
        failed.push({ key: asset.key, error: res.error || "Unknown error" });
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  return { uploaded, failed };
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const limitArg = process.argv.find((a) => a.startsWith("--limit="));
  const filesArg = process.argv.find((a) => a.startsWith("--files="));
  const concurrencyArg = process.argv.find((a) => a.startsWith("--concurrency="));
  const limit = limitArg ? Number(limitArg.split("=")[1]) : Infinity;
  const concurrency = concurrencyArg ? Math.max(1, Number(concurrencyArg.split("=")[1])) : 10;

  if (filesArg) {
    const keys = filesArg
      .slice("--files=".length)
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    console.log(`Uploading ${keys.length} targeted files -> r2://${BUCKET_NAME}`);
    const res = await uploadKeysToR2(keys, { concurrency, dryRun });
    console.log(`Summary: uploaded=${res.uploaded}/${keys.length}, failed=${res.failed.length}`);
    if (res.failed.length > 0) process.exit(1);
    return;
  }

  const assets: AssetEntry[] = [];
  for (const sub of SUBDIRS) {
    collectAssets(path.join(UPLOADS_ROOT, sub), UPLOADS_ROOT, assets);
  }
  assets.sort((a, b) => a.key.localeCompare(b.key));

  const target = Number.isFinite(limit) ? assets.slice(0, limit) : assets;
  const totalMb = (target.reduce((s, a) => s + a.size, 0) / (1024 * 1024)).toFixed(2);
  console.log(`Found ${assets.length} assets; targeting ${target.length} files (${totalMb} MB) -> r2://${BUCKET_NAME}`);

  if (dryRun) {
    for (const sample of target.slice(0, 10)) {
      console.log(`  [dry-run] ${sample.key} (${sample.contentType}, ${sample.size} B)`);
    }
    return;
  }

  const wranglerCmd = resolveWranglerCmd();
  let nextIdx = 0;
  let uploaded = 0;
  const failures: Array<{ key: string; error: string }> = [];

  async function worker() {
    while (true) {
      const idx = nextIdx++;
      if (idx >= target.length) return;
      const asset = target[idx];
      const res = await uploadOne(wranglerCmd, asset);
      if (res.ok) {
        uploaded++;
        if (uploaded % 25 === 0 || uploaded === target.length) {
          console.log(`Uploaded ${uploaded}/${target.length} (latest: ${asset.key})`);
        }
      } else {
        failures.push({ key: asset.key, error: res.error || "Unknown error" });
        console.error(`FAILED ${asset.key}: ${res.error}`);
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));

  console.log(`\nSummary: uploaded=${uploaded}/${target.length}, failed=${failures.length}`);
  if (failures.length > 0) {
    for (const f of failures) {
      console.error(`  - ${f.key}: ${f.error}`);
    }
    process.exit(1);
  }
}

if (import.meta.main) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
