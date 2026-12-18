import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { CategorySpecSchema } from "../../src/lib/types";
import { generateGenericModelPdf } from "../lib/pdf-datasheet";
import { uploadKeysToR2 } from "../enrichment/upload-assets-to-r2";
import { createRunnerD1Client, D1Client } from "./d1-client";
import { sourceOriginalOemImages, SourcedOemImage } from "./oem-image-sourcer";

const R2_PUBLIC_URL = process.env.R2_PUBLIC_URL || "https://media.machinespecs.in";

const ALLOWED_LUCIDE_ICONS = new Set([
  "Zap",
  "Wind",
  "Tractor",
  "Sun",
  "Utensils",
  "Cpu",
  "Cog",
  "Wrench",
  "Gauge",
  "Flame",
  "Droplets",
  "Snowflake",
  "Factory",
  "Truck",
  "Box",
  "Layers",
]);

interface PendingTaskRow {
  id: string;
  task_type: string;
  target_slug: string;
  priority: number;
  status: string;
  assigned_agent: string;
  payload_json: string;
}

interface ExistingCategoryRow {
  id: string;
  name: string;
  slug: string;
  icon_name: string;
  description: string;
  spec_schema_json: string;
  is_active: number;
}

interface ExistingBrandRow {
  id: string;
  name: string;
  slug: string;
  country: string;
  description: string;
  service_notes: string | null;
}

interface ExistingModelRow {
  id: string;
  category_id: string;
  brand_id: string;
  model_code: string;
  slug: string;
  series_name: string;
  compliance_standard: string;
  primary_rating_value: number;
  primary_rating_unit: string;
  phase_or_power_type: string;
  length_mm: number;
  width_mm: number;
  height_mm: number;
  dry_weight_kg: number;
  noise_level_dba: number;
  specs_json: string;
  image_url: string | null;
  brochure_r2_url: string | null;
}

interface ProposedConsumable {
  partType: string;
  oemPartNumber: string;
  aftermarketEquivalents: string;
}

interface ProposedModel {
  brandName: string;
  brandSlug?: string;
  brandCountry?: string;
  brandDescription?: string;
  brandServiceNotes?: string;
  modelCode: string;
  slug?: string;
  seriesName: string;
  complianceStandard: string;
  primaryRatingValue: number;
  primaryRatingUnit: string;
  phaseOrPowerType: string;
  lengthMm: number;
  widthMm: number;
  heightMm: number;
  dryWeightKg: number;
  noiseLevelDba: number;
  specs: Record<string, string | number>;
  consumables: ProposedConsumable[];
  officialPageUrls?: string[];
  imageUrls?: string[];
  pdfBrochureUrls?: string[];
}

interface ProposedCategoryPayload {
  category: {
    name: string;
    slug: string;
    iconName?: string;
    description: string;
    specSchema: CategorySpecSchema;
  };
  models: ProposedModel[];
}

export interface ExecutionSummary {
  d1Source: "remote" | "local";
  repairedImages: number;
  repairedBrochures: number;
  enrichedConsumables: number;
  createdCategories: string[];
  addedModels: string[];
  skippedModels: Array<{ modelCode: string; reason: string }>;
  processedTaskIds: string[];
  migrationFile: string | null;
  r2Uploaded: number;
  r2Failed: number;
  llmAvailable: boolean;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 72);
}

function idSafe(prefix: string, slug: string): string {
  const clean = slugify(slug).replace(/-/g, "_").slice(0, 48);
  return `${prefix}_${clean}`;
}

function sqlQuote(v: string | null | undefined): string {
  if (v === null || v === undefined) return "NULL";
  return `'${String(v).replace(/'/g, "''")}'`;
}

function extractJsonFromText<T>(text: string): T | null {
  const trimmed = text.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : trimmed;
  const firstObj = candidate.indexOf("{");
  const firstArr = candidate.indexOf("[");
  const start =
    firstObj === -1
      ? firstArr
      : firstArr === -1
      ? firstObj
      : Math.min(firstObj, firstArr);
  if (start === -1) return null;
  const openChar = candidate[start];
  const closeChar = openChar === "{" ? "}" : "]";
  const end = candidate.lastIndexOf(closeChar);
  if (end <= start) return null;
  try {
    return JSON.parse(candidate.slice(start, end + 1)) as T;
  } catch {
    return null;
  }
}

export function hasLlmCredentials(): boolean {
  return Boolean(
    process.env.GEMINI_API_KEY ||
      (process.env.CLOUDFLARE_ACCOUNT_ID && process.env.CLOUDFLARE_API_TOKEN)
  );
}

export async function callGroundedJsonLlm<T>(
  prompt: string,
  useSearchGrounding = true
): Promise<T | null> {
  const geminiKey = process.env.GEMINI_API_KEY || "";
  if (geminiKey) {
    const body: Record<string, unknown> = {
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.2, maxOutputTokens: 4096 },
    };
    if (useSearchGrounding) {
      body.tools = [{ google_search: {} }];
    }
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(45000),
      }
    );
    if (res.ok) {
      const json = (await res.json()) as any;
      const parts = json?.candidates?.[0]?.content?.parts || [];
      const text = parts.map((p: any) => p.text || "").join("\n");
      const parsed = extractJsonFromText<T>(text);
      if (parsed) return parsed;
    }
  }

  const cfAccount = process.env.CLOUDFLARE_ACCOUNT_ID || "";
  const cfToken = process.env.CLOUDFLARE_API_TOKEN || "";
  if (cfAccount && cfToken) {
    const res = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${cfAccount}/ai/run/@cf/zai-org/glm-4.7-flash`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${cfToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [
            {
              role: "system",
              content:
                "You are an Indian industrial machinery engineering researcher for MachineSpecs.in. Return valid JSON only with verified OEM specifications.",
            },
            { role: "user", content: prompt },
          ],
        }),
        signal: AbortSignal.timeout(45000),
      }
    );
    if (res.ok) {
      const json = (await res.json()) as any;
      const text = json?.result?.response || "";
      const parsed = extractJsonFromText<T>(text);
      if (parsed) return parsed;
    }
  }

  return null;
}

function getNextMigrationFilename(label: string): string {
  const migrationsDir = path.resolve(process.cwd(), "migrations");
  const files = fs.readdirSync(migrationsDir).filter((f) => /^\d{4}_.*\.sql$/.test(f));
  let maxNum = 0;
  for (const f of files) {
    const n = parseInt(f.slice(0, 4), 10);
    if (n > maxNum) maxNum = n;
  }
  const next = String(maxNum + 1).padStart(4, "0");
  const stamp = new Date().toISOString().replace(/[-:T]/g, "").slice(0, 14);
  return `${next}_autonomous_${slugify(label).replace(/-/g, "_")}_${stamp}.sql`;
}

function validateModelShape(m: ProposedModel): string | null {
  if (!m.brandName || !m.modelCode || !m.seriesName || !m.complianceStandard) {
    return "Missing required text fields";
  }
  if (!m.primaryRatingUnit || !(Number(m.primaryRatingValue) > 0)) {
    return "Invalid primary rating";
  }
  if (!(Number(m.lengthMm) > 0) || !(Number(m.widthMm) > 0) || !(Number(m.heightMm) > 0)) {
    return "Invalid dimensions";
  }
  if (!(Number(m.dryWeightKg) > 0) || !(Number(m.noiseLevelDba) > 0)) {
    return "Invalid weight or noise level";
  }
  if (!Array.isArray(m.consumables) || m.consumables.length === 0) {
    return "Missing OEM consumables";
  }
  return null;
}

async function resolveOemImagesForModel(
  brandName: string,
  brandSlug: string,
  modelCode: string,
  modelSlug: string,
  candidateImageUrls: string[] = [],
  candidatePageUrls: string[] = [],
  candidatePdfUrls: string[] = []
): Promise<SourcedOemImage[]> {
  let sourced = await sourceOriginalOemImages({
    brandSlug,
    brandName,
    modelCode,
    modelSlug,
    candidateImageUrls,
    candidatePageUrls,
    candidatePdfUrls,
    maxImages: 3,
  });

  if (sourced.length > 0) return sourced;

  // Targeted fallback search specifically for official OEM product page / PDF brochure photos
  const lookup = await callGroundedJsonLlm<{
    pageUrls?: string[];
    imageUrls?: string[];
    pdfUrls?: string[];
  }>(
    `Find official manufacturer product page URLs, direct product photo URLs (.jpg/.png/.webp, never .svg), and official OEM PDF datasheet URLs for "${brandName} ${modelCode}" in India.
Return JSON only: {"pageUrls":["..."],"imageUrls":["..."],"pdfUrls":["..."]}`,
    true
  );

  if (lookup) {
    sourced = await sourceOriginalOemImages({
      brandSlug,
      brandName,
      modelCode,
      modelSlug,
      candidateImageUrls: lookup.imageUrls || [],
      candidatePageUrls: lookup.pageUrls || [],
      candidatePdfUrls: lookup.pdfUrls || [],
      maxImages: 3,
    });
  }

  return sourced;
}

async function loadState(d1: D1Client) {
  const [categories, brands, models, pendingTasks, zeroSearches, policyRow] = await Promise.all([
    d1.queryAll<ExistingCategoryRow>(
      `SELECT id, name, slug, icon_name, description, spec_schema_json, is_active FROM categories`
    ),
    d1.queryAll<ExistingBrandRow>(
      `SELECT id, name, slug, country, description, service_notes FROM brands`
    ),
    d1.queryAll<ExistingModelRow>(
      `SELECT id, category_id, brand_id, model_code, slug, series_name, compliance_standard,
              primary_rating_value, primary_rating_unit, phase_or_power_type,
              length_mm, width_mm, height_mm, dry_weight_kg, noise_level_dba,
              specs_json, image_url, brochure_r2_url
       FROM equipment_models`
    ),
    d1
      .queryAll<PendingTaskRow>(
        `SELECT id, task_type, target_slug, priority, status, assigned_agent, payload_json
         FROM agent_tasks WHERE status = 'pending' ORDER BY priority DESC, created_at ASC LIMIT 25`
      )
      .catch(() => [] as PendingTaskRow[]),
    d1
      .queryAll<{ normalized_query: string; searches: number }>(
        `SELECT normalized_query, COUNT(*) as searches
         FROM search_logs WHERE result_count = 0
         GROUP BY normalized_query HAVING searches >= 2
         ORDER BY searches DESC LIMIT 10`
      )
      .catch(() => []),
    d1
      .queryFirst<{ value_json: string }>(
        `SELECT value_json FROM system_state WHERE key = 'budget_policy'`
      )
      .catch(() => null),
  ]);

  const policy = policyRow?.value_json ? JSON.parse(policyRow.value_json) : {};
  return {
    categories,
    brands,
    models,
    pendingTasks,
    zeroSearches,
    maxModelsPerWeeklyBatch: Number(policy.maxModelsPerWeeklyBatch || 15),
  };
}

export async function runAutonomousExecutor(options: {
  mode: "daily" | "weekly";
  execute: boolean;
  dryRun: boolean;
  localOnly: boolean;
}): Promise<ExecutionSummary> {
  const d1 = createRunnerD1Client({ localOnly: options.localOnly });
  const state = await loadState(d1);

  const summary: ExecutionSummary = {
    d1Source: d1.isRemote ? "remote" : "local",
    repairedImages: 0,
    repairedBrochures: 0,
    enrichedConsumables: 0,
    createdCategories: [],
    addedModels: [],
    skippedModels: [],
    processedTaskIds: [],
    migrationFile: null,
    r2Uploaded: 0,
    r2Failed: 0,
    llmAvailable: hasLlmCredentials(),
  };

  if (!options.execute && options.mode === "daily") {
    return summary;
  }

  const sqlStatements: string[] = [
    `-- MachineSpecs.in Autonomous Expansion & Repair Migration`,
    `-- Generated at ${new Date().toISOString()} (${options.mode})`,
    "",
  ];
  const r2KeysToUpload: string[] = [];

  const catBySlug = new Map(state.categories.map((c) => [c.slug, c]));
  const catById = new Map(state.categories.map((c) => [c.id, c]));
  const brandBySlug = new Map(state.brands.map((b) => [b.slug, b]));
  const brandById = new Map(state.brands.map((b) => [b.id, b]));
  const modelBySlug = new Map(state.models.map((m) => [m.slug, m]));
  const existingModelSlugs = new Set(state.models.map((m) => m.slug));

  const appendCategorySql = (cat: ExistingCategoryRow) => {
    sqlStatements.push(
      `INSERT INTO categories (id, name, slug, icon_name, description, spec_schema_json, is_active) VALUES (${sqlQuote(
        cat.id
      )}, ${sqlQuote(cat.name)}, ${sqlQuote(cat.slug)}, ${sqlQuote(cat.icon_name)}, ${sqlQuote(
        cat.description
      )}, ${sqlQuote(
        cat.spec_schema_json
      )}, 1) ON CONFLICT(slug) DO UPDATE SET name = excluded.name, icon_name = excluded.icon_name, description = excluded.description, spec_schema_json = excluded.spec_schema_json, is_active = 1, updated_at = datetime('now');`
    );
  };

  const appendBrandSql = (b: ExistingBrandRow) => {
    sqlStatements.push(
      `INSERT INTO brands (id, name, slug, country, description, service_notes) VALUES (${sqlQuote(
        b.id
      )}, ${sqlQuote(b.name)}, ${sqlQuote(b.slug)}, ${sqlQuote(b.country)}, ${sqlQuote(
        b.description
      )}, ${sqlQuote(
        b.service_notes
      )}) ON CONFLICT(slug) DO UPDATE SET name = excluded.name, country = excluded.country, description = excluded.description, service_notes = excluded.service_notes, updated_at = datetime('now');`
    );
  };

  const persistNewModel = async (
    m: ProposedModel,
    cat: ExistingCategoryRow
  ): Promise<boolean> => {
    const validationErr = validateModelShape(m);
    if (validationErr) {
      summary.skippedModels.push({ modelCode: m.modelCode || "unknown", reason: validationErr });
      return false;
    }

    const brandSlug = slugify(m.brandSlug || m.brandName);
    const modelSlug = slugify(m.slug || `${brandSlug}-${m.modelCode}`);
    if (!brandSlug || !modelSlug) {
      summary.skippedModels.push({ modelCode: m.modelCode, reason: "Invalid slug" });
      return false;
    }
    if (existingModelSlugs.has(modelSlug)) {
      summary.skippedModels.push({ modelCode: m.modelCode, reason: "Duplicate model slug" });
      return false;
    }

    // Strict Real OEM Image Gate: must source >= 1 authentic raster image (no SVGs!)
    const sourcedImages = await resolveOemImagesForModel(
      m.brandName,
      brandSlug,
      m.modelCode,
      modelSlug,
      m.imageUrls || [],
      m.officialPageUrls || [],
      m.pdfBrochureUrls || []
    );

    if (sourcedImages.length === 0) {
      summary.skippedModels.push({
        modelCode: m.modelCode,
        reason: "No verifiable original OEM raster image found (SVGs disallowed)",
      });
      return false;
    }

    // Ensure Brand exists
    let brand = brandBySlug.get(brandSlug);
    if (!brand) {
      brand = {
        id: idSafe("brand", brandSlug),
        name: m.brandName,
        slug: brandSlug,
        country: m.brandCountry || "India",
        description:
          m.brandDescription ||
          `${m.brandName} industrial machinery and commercial equipment in India.`,
        service_notes:
          m.brandServiceNotes ||
          `Authorized ${m.brandName} India dealer & OEM service network.`,
      };
      brandBySlug.set(brandSlug, brand);
      brandById.set(brand.id, brand);
      appendBrandSql(brand);
    }

    const modelId = idSafe("mod", modelSlug);
    const specSchema = JSON.parse(cat.spec_schema_json || '{"groups":[]}') as CategorySpecSchema;
    const pdfBytes = await generateGenericModelPdf({
      categoryName: cat.name,
      brandName: brand.name,
      brandCountry: brand.country,
      modelCode: m.modelCode,
      slug: modelSlug,
      seriesName: m.seriesName,
      complianceStandard: m.complianceStandard,
      primaryRatingValue: Number(m.primaryRatingValue),
      primaryRatingUnit: m.primaryRatingUnit,
      phaseOrPowerType: m.phaseOrPowerType || "3-Phase 415V",
      lengthMm: Math.round(Number(m.lengthMm)),
      widthMm: Math.round(Number(m.widthMm)),
      heightMm: Math.round(Number(m.heightMm)),
      dryWeightKg: Math.round(Number(m.dryWeightKg)),
      noiseLevelDba: Number(m.noiseLevelDba),
      specSchema,
      specs: m.specs || {},
      consumables: m.consumables,
    });

    const brochuresDir = path.resolve(process.cwd(), "public", "uploads", "brochures");
    fs.mkdirSync(brochuresDir, { recursive: true });
    fs.writeFileSync(path.join(brochuresDir, `${modelSlug}.pdf`), pdfBytes);
    const pdfR2Key = `brochures/${modelSlug}.pdf`;
    const brochureR2Url = `${R2_PUBLIC_URL}/${pdfR2Key}`;
    r2KeysToUpload.push(pdfR2Key);

    for (const img of sourcedImages) {
      r2KeysToUpload.push(img.r2Key);
    }

    const primaryImageUrl = sourcedImages[0].publicUrl;
    sqlStatements.push(
      `INSERT INTO equipment_models (id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard, primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm, dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url) VALUES (${sqlQuote(
        modelId
      )}, ${sqlQuote(cat.id)}, ${sqlQuote(brand.id)}, ${sqlQuote(m.modelCode)}, ${sqlQuote(
        modelSlug
      )}, ${sqlQuote(m.seriesName)}, 'Active', ${sqlQuote(m.complianceStandard)}, ${Number(
        m.primaryRatingValue
      )}, ${sqlQuote(m.primaryRatingUnit)}, ${sqlQuote(
        m.phaseOrPowerType || "3-Phase 415V"
      )}, ${Math.round(Number(m.lengthMm))}, ${Math.round(Number(m.widthMm))}, ${Math.round(
        Number(m.heightMm)
      )}, ${Math.round(Number(m.dryWeightKg))}, ${Number(m.noiseLevelDba)}, ${sqlQuote(
        JSON.stringify(m.specs || {})
      )}, ${sqlQuote(primaryImageUrl)}, ${sqlQuote(
        brochureR2Url
      )}) ON CONFLICT(slug) DO UPDATE SET specs_json = excluded.specs_json, image_url = excluded.image_url, brochure_r2_url = excluded.brochure_r2_url, updated_at = datetime('now');`
    );

    for (const img of sourcedImages) {
      const imgId = `img_${modelId}_${img.sortOrder}`;
      sqlStatements.push(
        `INSERT INTO equipment_images (id, equipment_model_id, image_url, caption, source_url, sort_order) VALUES (${sqlQuote(
          imgId
        )}, ${sqlQuote(modelId)}, ${sqlQuote(img.publicUrl)}, ${sqlQuote(img.caption)}, ${sqlQuote(
          img.sourceUrl
        )}, ${img.sortOrder}) ON CONFLICT(id) DO UPDATE SET image_url = excluded.image_url, caption = excluded.caption, source_url = excluded.source_url, sort_order = excluded.sort_order;`
      );
    }

    for (const c of m.consumables) {
      const conId = `con_${modelId}_${slugify(c.partType).replace(/-/g, "_")}`;
      sqlStatements.push(
        `INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents) VALUES (${sqlQuote(
          conId
        )}, ${sqlQuote(modelId)}, ${sqlQuote(c.partType)}, ${sqlQuote(c.oemPartNumber)}, ${sqlQuote(
          c.aftermarketEquivalents
        )}) ON CONFLICT(id) DO UPDATE SET part_type = excluded.part_type, oem_part_number = excluded.oem_part_number, aftermarket_equivalents = excluded.aftermarket_equivalents, updated_at = datetime('now');`
      );
    }

    existingModelSlugs.add(modelSlug);
    summary.addedModels.push(modelSlug);
    return true;
  };

  // =========================================================================
  // PHASE 1: Repair missing/SVG images & missing brochures
  // =========================================================================
  const modelsNeedingImage = state.models.filter(
    (m) => !m.image_url || m.image_url.toLowerCase().endsWith(".svg")
  );
  for (const m of modelsNeedingImage.slice(0, 10)) {
    const brand = brandById.get(m.brand_id);
    if (!brand) continue;
    const sourced = await resolveOemImagesForModel(
      brand.name,
      brand.slug,
      m.model_code,
      m.slug
    );
    if (sourced.length > 0) {
      sqlStatements.push(
        `UPDATE equipment_models SET image_url = ${sqlQuote(
          sourced[0].publicUrl
        )}, updated_at = datetime('now') WHERE id = ${sqlQuote(m.id)};`
      );
      for (const img of sourced) {
        r2KeysToUpload.push(img.r2Key);
        sqlStatements.push(
          `INSERT INTO equipment_images (id, equipment_model_id, image_url, caption, source_url, sort_order) VALUES (${sqlQuote(
            `img_${m.id}_${img.sortOrder}`
          )}, ${sqlQuote(m.id)}, ${sqlQuote(img.publicUrl)}, ${sqlQuote(
            img.caption
          )}, ${sqlQuote(img.sourceUrl)}, ${
            img.sortOrder
          }) ON CONFLICT(id) DO UPDATE SET image_url = excluded.image_url, caption = excluded.caption, source_url = excluded.source_url, sort_order = excluded.sort_order;`
        );
      }
      summary.repairedImages++;
    }
  }

  const modelsNeedingBrochure = state.models.filter((m) => !m.brochure_r2_url);
  for (const m of modelsNeedingBrochure.slice(0, 10)) {
    const cat = catById.get(m.category_id);
    const brand = brandById.get(m.brand_id);
    if (!cat || !brand) continue;
    const consumables = await d1.queryAll<{
      part_type: string;
      oem_part_number: string;
      aftermarket_equivalents: string;
    }>(
      `SELECT part_type, oem_part_number, aftermarket_equivalents FROM consumables WHERE equipment_model_id = ?`,
      [m.id]
    );
    const pdfBytes = await generateGenericModelPdf({
      categoryName: cat.name,
      brandName: brand.name,
      brandCountry: brand.country,
      modelCode: m.model_code,
      slug: m.slug,
      seriesName: m.series_name,
      complianceStandard: m.compliance_standard,
      primaryRatingValue: Number(m.primary_rating_value),
      primaryRatingUnit: m.primary_rating_unit,
      phaseOrPowerType: m.phase_or_power_type,
      lengthMm: m.length_mm,
      widthMm: m.width_mm,
      heightMm: m.height_mm,
      dryWeightKg: m.dry_weight_kg,
      noiseLevelDba: m.noise_level_dba,
      specSchema: JSON.parse(cat.spec_schema_json || '{"groups":[]}'),
      specs: JSON.parse(m.specs_json || "{}"),
      consumables: consumables.map((c) => ({
        partType: c.part_type,
        oemPartNumber: c.oem_part_number,
        aftermarketEquivalents: c.aftermarket_equivalents,
      })),
    });
    const brochuresDir = path.resolve(process.cwd(), "public", "uploads", "brochures");
    fs.mkdirSync(brochuresDir, { recursive: true });
    fs.writeFileSync(path.join(brochuresDir, `${m.slug}.pdf`), pdfBytes);
    const pdfKey = `brochures/${m.slug}.pdf`;
    const pdfUrl = `${R2_PUBLIC_URL}/${pdfKey}`;
    r2KeysToUpload.push(pdfKey);
    sqlStatements.push(
      `UPDATE equipment_models SET brochure_r2_url = ${sqlQuote(
        pdfUrl
      )}, updated_at = datetime('now') WHERE id = ${sqlQuote(m.id)};`
    );
    summary.repairedBrochures++;
  }

  // =========================================================================
  // PHASE 2 & 3: Process Queued Tasks + Proactive Category & Product Discovery
  // =========================================================================
  if (options.mode === "weekly" && summary.llmAvailable) {
    let remainingSlots = Math.max(0, state.maxModelsPerWeeklyBatch);

    // 2A. Process queued enrich_consumables tasks
    for (const task of state.pendingTasks.filter((t) => t.task_type === "enrich_consumables")) {
      const targetModel = modelBySlug.get(task.target_slug);
      if (!targetModel) {
        summary.processedTaskIds.push(task.id);
        continue;
      }
      const brand = brandById.get(targetModel.brand_id);
      const consResult = await callGroundedJsonLlm<{ consumables: ProposedConsumable[] }>(
        `Research OEM replacement filters/wear consumables and aftermarket equivalents for "${brand?.name || ""} ${targetModel.model_code}".
Return JSON only: {"consumables":[{"partType":"...","oemPartNumber":"...","aftermarketEquivalents":"..."}]}`,
        true
      );
      if (consResult?.consumables?.length) {
        for (const c of consResult.consumables.slice(0, 5)) {
          if (!c.partType || !c.oemPartNumber) continue;
          const conId = `con_${targetModel.id}_${slugify(c.partType).replace(/-/g, "_")}`;
          sqlStatements.push(
            `INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents) VALUES (${sqlQuote(
              conId
            )}, ${sqlQuote(targetModel.id)}, ${sqlQuote(c.partType)}, ${sqlQuote(
              c.oemPartNumber
            )}, ${sqlQuote(
              c.aftermarketEquivalents || "OEM Equivalent"
            )}) ON CONFLICT(id) DO UPDATE SET part_type = excluded.part_type, oem_part_number = excluded.oem_part_number, aftermarket_equivalents = excluded.aftermarket_equivalents, updated_at = datetime('now');`
          );
          summary.enrichedConsumables++;
        }
        summary.processedTaskIds.push(task.id);
      }
    }

    // 2B. Process queued new_category tasks
    const newCatTasks = state.pendingTasks.filter((t) => t.task_type === "new_category");
    for (const task of newCatTasks) {
      if (remainingSlots <= 0) break;
      const payload = JSON.parse(task.payload_json || "{}");
      const batchLimit = Math.min(5, remainingSlots);
      const existingSlugs = [...catBySlug.keys()].join(", ");
      const proposal = await callGroundedJsonLlm<ProposedCategoryPayload>(
        `Create a new Indian industrial machinery category for MachineSpecs.in targeting "${task.target_slug}" (${payload.demandQuery || task.target_slug}).
Existing categories (DO NOT duplicate): ${existingSlugs}.
Include:
1) category: { name, slug, iconName (one of: ${[...ALLOWED_LUCIDE_ICONS].join(", ")}), description, specSchema: { groups: [{ name, fields: [{ key, label, unit }] }] } }
2) ${batchLimit} real Indian-market OEM models from real manufacturers with verified specs matching specSchema.fields, consumables (at least 2 per model), AND real manufacturer URLs (officialPageUrls, imageUrls, pdfBrochureUrls - never .svg).
Return strict JSON only:
{"category":{"name":"...","slug":"...","iconName":"...","description":"...","specSchema":{"groups":[...]}},"models":[{"brandName":"...","brandCountry":"India","brandDescription":"...","brandServiceNotes":"...","modelCode":"...","seriesName":"...","complianceStandard":"...","primaryRatingValue":10,"primaryRatingUnit":"kW","phaseOrPowerType":"3-Phase 415V","lengthMm":1200,"widthMm":800,"heightMm":1400,"dryWeightKg":450,"noiseLevelDba":72,"specs":{},"consumables":[{"partType":"...","oemPartNumber":"...","aftermarketEquivalents":"..."}],"officialPageUrls":["https://..."],"imageUrls":["https://..."],"pdfBrochureUrls":["https://..."]}]}`,
        true
      );

      if (proposal?.category?.name && proposal?.category?.specSchema?.groups?.length) {
        const catSlug = slugify(proposal.category.slug || proposal.category.name);
        if (!catBySlug.has(catSlug)) {
          const catRow: ExistingCategoryRow = {
            id: idSafe("cat", catSlug),
            name: proposal.category.name,
            slug: catSlug,
            icon_name: ALLOWED_LUCIDE_ICONS.has(proposal.category.iconName || "")
              ? proposal.category.iconName!
              : "Cog",
            description: proposal.category.description,
            spec_schema_json: JSON.stringify(proposal.category.specSchema),
            is_active: 1,
          };
          let addedForCat = 0;
          for (const m of (proposal.models || []).slice(0, remainingSlots)) {
            if (await persistNewModel(m, catRow)) {
              addedForCat++;
              remainingSlots--;
            }
          }
          if (addedForCat > 0) {
            catBySlug.set(catSlug, catRow);
            catById.set(catRow.id, catRow);
            appendCategorySql(catRow);
            summary.createdCategories.push(catSlug);
            summary.processedTaskIds.push(task.id);
          }
        }
      }
    }

    // 2C. Process queued new_product tasks & zero-result search demand
    const newProdTasks = state.pendingTasks.filter((t) => t.task_type === "new_product");
    const demandQueries: Array<{ taskId?: string; query: string }> = [
      ...newProdTasks.map((t) => {
        const p = JSON.parse(t.payload_json || "{}");
        return { taskId: t.id, query: String(p.demandQuery || t.target_slug.replace(/-/g, " ")) };
      }),
      ...state.zeroSearches
        .filter((s) => !newProdTasks.some((t) => t.target_slug === slugify(s.normalized_query)))
        .slice(0, 3)
        .map((s) => ({ query: s.normalized_query })),
    ];

    if (demandQueries.length > 0 && remainingSlots > 0) {
      const targetQueries = demandQueries.slice(0, Math.min(4, remainingSlots));
      const catContext = state.categories
        .map((c) => `${c.slug} (${c.name})`)
        .join("; ");
      const demandRes = await callGroundedJsonLlm<{
        items: Array<{
          categorySlug: string;
          newCategory?: ProposedCategoryPayload["category"];
          model: ProposedModel;
        }>;
      }>(
        `Research real Indian-market industrial machinery models matching these user search demands: ${JSON.stringify(
          targetQueries.map((d) => d.query)
        )}.
Existing categories: ${catContext}.
For each demand query, map to an existing categorySlug OR provide newCategory if it belongs to a new machinery category not listed above.
Include verified OEM specs, at least 2 consumables, and real manufacturer URLs (officialPageUrls, imageUrls, pdfBrochureUrls - never .svg).
Return strict JSON: {"items":[{"categorySlug":"...","newCategory":null,"model":{...}}]}`,
        true
      );

      for (let i = 0; i < (demandRes?.items || []).length; i++) {
        if (remainingSlots <= 0) break;
        const item = demandRes!.items[i];
        if (!item?.model) continue;
        let cat = catBySlug.get(slugify(item.categorySlug || ""));
        if (!cat && item.newCategory?.name && item.newCategory?.specSchema?.groups?.length) {
          const newSlug = slugify(item.newCategory.slug || item.newCategory.name);
          cat = {
            id: idSafe("cat", newSlug),
            name: item.newCategory.name,
            slug: newSlug,
            icon_name: ALLOWED_LUCIDE_ICONS.has(item.newCategory.iconName || "")
              ? item.newCategory.iconName!
              : "Cog",
            description: item.newCategory.description,
            spec_schema_json: JSON.stringify(item.newCategory.specSchema),
            is_active: 1,
          };
        }
        if (!cat) continue;
        const ok = await persistNewModel(item.model, cat);
        if (ok) {
          if (!catBySlug.has(cat.slug)) {
            catBySlug.set(cat.slug, cat);
            catById.set(cat.id, cat);
            appendCategorySql(cat);
            summary.createdCategories.push(cat.slug);
          }
          remainingSlots--;
          if (targetQueries[i]?.taskId) {
            summary.processedTaskIds.push(targetQueries[i].taskId!);
          }
        }
      }
    }

    // 3A. Proactive Category Self-Discovery (1 new category per weekly run if slots >= 4)
    if (remainingSlots >= 4 && summary.createdCategories.length === 0) {
      const existingCatList = [...catBySlug.values()].map((c) => `${c.slug}: ${c.name}`).join("\n");
      const batchTarget = Math.min(5, remainingSlots);
      const discovery = await callGroundedJsonLlm<ProposedCategoryPayload>(
        `You are expanding MachineSpecs.in, an Indian B2B industrial machinery technical specification & spares directory.
Existing categories (DO NOT repeat any of these):
${existingCatList}

Pick ONE high-demand Indian B2B industrial machinery vertical not listed above (for example: CNC Turning & VMC Machines, Industrial Water Chillers, Electric & Diesel Forklifts, Hydraulic Presses, Industrial Submersible Pumps, Industrial Welding Machines, Variable Frequency Drives, Refrigerated Air Dryers, Packaging Machinery, Industrial Cooling Towers).
Provide:
1) category: { name, slug, iconName (one of: ${[...ALLOWED_LUCIDE_ICONS].join(", ")}), description, specSchema: { groups: [{ name, fields: [{ key, label, unit }] }] } }
2) ${batchTarget} real Indian-market OEM models from real manufacturers active in India (e.g. LMW, Ace Micromatic, Jyoti CNC, Voltas, Blue Star, Godrej Material Handling, Kirloskar Brothers, KSB, Crompton, ABB, Siemens, ESAB, Fronius, Atlas Copco, etc.) with authentic specs matching specSchema, >=2 consumables each, AND real manufacturer URLs (officialPageUrls, imageUrls, pdfBrochureUrls - never .svg).
Return strict JSON only matching:
{"category":{"name":"...","slug":"...","iconName":"...","description":"...","specSchema":{"groups":[...]}},"models":[{"brandName":"...","brandCountry":"India","brandDescription":"...","brandServiceNotes":"...","modelCode":"...","seriesName":"...","complianceStandard":"...","primaryRatingValue":10,"primaryRatingUnit":"TR","phaseOrPowerType":"3-Phase 415V","lengthMm":1200,"widthMm":800,"heightMm":1400,"dryWeightKg":450,"noiseLevelDba":72,"specs":{},"consumables":[{"partType":"...","oemPartNumber":"...","aftermarketEquivalents":"..."}],"officialPageUrls":["https://..."],"imageUrls":["https://..."],"pdfBrochureUrls":["https://..."]}]}`,
        true
      );

      if (discovery?.category?.name && discovery?.category?.specSchema?.groups?.length) {
        const catSlug = slugify(discovery.category.slug || discovery.category.name);
        if (!catBySlug.has(catSlug)) {
          const catRow: ExistingCategoryRow = {
            id: idSafe("cat", catSlug),
            name: discovery.category.name,
            slug: catSlug,
            icon_name: ALLOWED_LUCIDE_ICONS.has(discovery.category.iconName || "")
              ? discovery.category.iconName!
              : "Cog",
            description: discovery.category.description,
            spec_schema_json: JSON.stringify(discovery.category.specSchema),
            is_active: 1,
          };
          let addedForCat = 0;
          for (const m of (discovery.models || []).slice(0, remainingSlots)) {
            if (await persistNewModel(m, catRow)) {
              addedForCat++;
              remainingSlots--;
            }
          }
          if (addedForCat > 0) {
            catBySlug.set(catSlug, catRow);
            catById.set(catRow.id, catRow);
            appendCategorySql(catRow);
            summary.createdCategories.push(catSlug);
          }
        }
      }
    }

    // 3B. Proactive Product Expansion in existing categories if weekly slots remain
    if (remainingSlots >= 2) {
      const modelCountByCat = new Map<string, number>();
      for (const c of catBySlug.values()) modelCountByCat.set(c.id, 0);
      for (const m of state.models) {
        modelCountByCat.set(m.category_id, (modelCountByCat.get(m.category_id) || 0) + 1);
      }
      const thinnestCat = [...catBySlug.values()].sort(
        (a, b) => (modelCountByCat.get(a.id) || 0) - (modelCountByCat.get(b.id) || 0)
      )[0];

      if (thinnestCat) {
        const existingInCat = state.models
          .filter((m) => m.category_id === thinnestCat.id)
          .map((m) => m.model_code)
          .slice(0, 30)
          .join(", ");
        const batchCount = Math.min(4, remainingSlots);
        const prodExpansion = await callGroundedJsonLlm<{ models: ProposedModel[] }>(
          `Add ${batchCount} popular Indian-market OEM models to the existing category "${thinnestCat.name}" (${thinnestCat.slug}) on MachineSpecs.in.
Already indexed model codes (DO NOT repeat): ${existingInCat}.
Category specSchema: ${thinnestCat.spec_schema_json}
Include verified specs matching specSchema, >=2 consumables per model, and real manufacturer URLs (officialPageUrls, imageUrls, pdfBrochureUrls - never .svg).
Return strict JSON only: {"models":[...]}`,
          true
        );

        for (const m of (prodExpansion?.models || []).slice(0, remainingSlots)) {
          if (await persistNewModel(m, thinnestCat)) {
            remainingSlots--;
          }
        }
      }
    }
  }

  // Mark processed tasks as done in SQL migration
  for (const taskId of [...new Set(summary.processedTaskIds)]) {
    sqlStatements.push(
      `UPDATE agent_tasks SET status = 'done', result_json = '{"executedBy":"autonomous-executor"}', updated_at = datetime('now'), completed_at = datetime('now') WHERE id = ${sqlQuote(
        taskId
      )};`
    );
  }

  const hasChanges =
    summary.repairedImages > 0 ||
    summary.repairedBrochures > 0 ||
    summary.enrichedConsumables > 0 ||
    summary.createdCategories.length > 0 ||
    summary.addedModels.length > 0 ||
    summary.processedTaskIds.length > 0;

  if (!hasChanges) {
    return summary;
  }

  sqlStatements.push(
    `INSERT OR REPLACE INTO system_state (key, value_json, updated_at) VALUES ('last_runs', json_set(COALESCE((SELECT value_json FROM system_state WHERE key = 'last_runs'), '{}'), ${
      options.mode === "weekly" ? "'$.weekly'" : "'$.daily'"
    }, datetime('now')), datetime('now'));`
  );

  if (options.dryRun) {
    return summary;
  }

  const label = summary.createdCategories[0] || options.mode;
  const migrationFilename = getNextMigrationFilename(label);
  const migrationPath = path.resolve(process.cwd(), "migrations", migrationFilename);
  fs.writeFileSync(migrationPath, sqlStatements.join("\n") + "\n", "utf8");
  summary.migrationFile = `migrations/${migrationFilename}`;

  // Validate migration locally on data/machinespecs-d1.sqlite
  try {
    execFileSync("bun", ["scripts/apply-migration.ts", summary.migrationFile], {
      cwd: process.cwd(),
      stdio: "pipe",
    });
  } catch (err) {
    fs.unlinkSync(migrationPath);
    throw new Error(
      `Generated migration failed local SQLite validation and was rolled back: ${
        err instanceof Error ? err.message : String(err)
      }`
    );
  }

  // Upload newly created images & brochures to R2
  if (r2KeysToUpload.length > 0 && process.env.CLOUDFLARE_API_TOKEN) {
    const r2Res = await uploadKeysToR2([...new Set(r2KeysToUpload)], { concurrency: 6 });
    summary.r2Uploaded = r2Res.uploaded;
    summary.r2Failed = r2Res.failed.length;
    if (r2Res.failed.length > 0) {
      throw new Error(`R2 upload failed for ${r2Res.failed.length} assets`);
    }
  }

  return summary;
}
