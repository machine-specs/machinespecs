import { getD1 } from "@/lib/cloudflare/d1";
import { getR2AssetUrl } from "@/lib/cloudflare/r2";

export interface ModelRecord {
  id: string;
  categoryId: string;
  brandId: string;
  modelCode: string;
  slug: string;
  seriesName: string;
  productionStatus: string;
  complianceStandard: string;
  primaryRatingValue: number;
  primaryRatingUnit: string;
  phaseOrPowerType: string;
  lengthMm: number;
  widthMm: number;
  heightMm: number;
  dryWeightKg: number;
  noiseLevelDba: number;
  specsJson: string;
  imageUrl: string | null;
  brochureR2Url: string | null;
  createdAt: string;
  updatedAt: string;
  brand: {
    id: string;
    name: string;
    slug: string;
    country: string;
    description: string;
    serviceNotes: string | null;
  };
  category: {
    id: string;
    name: string;
    slug: string;
    specSchemaJson: string;
  };
  consumables?: Array<{
    id: string;
    partType: string;
    oemPartNumber: string;
    aftermarketEquivalents: string;
  }>;
  images?: Array<{
    id: string;
    imageUrl: string;
    caption: string | null;
    sourceUrl: string | null;
    sortOrder: number;
  }>;
}

function mapModelRow(row: any): ModelRecord {
  return {
    id: row.id,
    categoryId: row.category_id,
    brandId: row.brand_id,
    modelCode: row.model_code,
    slug: row.slug,
    seriesName: row.series_name,
    productionStatus: row.production_status,
    complianceStandard: row.compliance_standard,
    primaryRatingValue: Number(row.primary_rating_value),
    primaryRatingUnit: row.primary_rating_unit,
    phaseOrPowerType: row.phase_or_power_type,
    lengthMm: Number(row.length_mm),
    widthMm: Number(row.width_mm),
    heightMm: Number(row.height_mm),
    dryWeightKg: Number(row.dry_weight_kg),
    noiseLevelDba: Number(row.noise_level_dba),
    specsJson: row.specs_json,
    imageUrl: row.image_url ? getR2AssetUrl(row.image_url) : null,
    brochureR2Url: row.brochure_r2_url ? getR2AssetUrl(row.brochure_r2_url) : null,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    brand: {
      id: row.b_id,
      name: row.b_name,
      slug: row.b_slug,
      country: row.b_country,
      description: row.b_desc,
      serviceNotes: row.b_notes,
    },
    category: {
      id: row.c_id,
      name: row.c_name,
      slug: row.c_slug,
      specSchemaJson: row.c_schema,
    },
  };
}

const SELECT_MODEL_JOIN = `
  SELECT 
    m.*,
    b.id as b_id, b.name as b_name, b.slug as b_slug, b.country as b_country, 
    b.description as b_desc, b.service_notes as b_notes,
    c.id as c_id, c.name as c_name, c.slug as c_slug, c.spec_schema_json as c_schema
  FROM equipment_models m
  INNER JOIN brands b ON b.id = m.brand_id
  INNER JOIN categories c ON c.id = m.category_id
`;

export async function getModelsByCategory(categorySlug: string): Promise<ModelRecord[]> {
  const d1 = getD1();
  const query = `${SELECT_MODEL_JOIN} WHERE c.slug = ? AND m.brochure_r2_url IS NOT NULL AND m.brochure_r2_url != '' ORDER BY m.primary_rating_value ASC`;
  const { results } = await d1.prepare(query).bind(categorySlug).all<any>();
  return (results || []).map(mapModelRow);
}

export async function getModelsByCategoryAndBrand(categorySlug: string, brandSlug: string): Promise<ModelRecord[]> {
  const d1 = getD1();
  const query = `${SELECT_MODEL_JOIN} WHERE c.slug = ? AND b.slug = ? AND m.brochure_r2_url IS NOT NULL AND m.brochure_r2_url != '' ORDER BY m.primary_rating_value ASC`;
  const { results } = await d1.prepare(query).bind(categorySlug, brandSlug).all<any>();
  return (results || []).map(mapModelRow);
}

export async function getDistinctRatingTiers(categorySlug?: string): Promise<Array<{ value: number; unit: string; count: number }>> {
  const d1 = getD1();
  const where = categorySlug ? "WHERE c.slug = ? AND m.brochure_r2_url IS NOT NULL AND m.brochure_r2_url != ''" : "WHERE m.brochure_r2_url IS NOT NULL AND m.brochure_r2_url != ''";
  const query = `
    SELECT 
      m.primary_rating_value as value,
      m.primary_rating_unit as unit,
      COUNT(m.id) as count
    FROM equipment_models m
    INNER JOIN categories c ON c.id = m.category_id
    ${where}
    GROUP BY m.primary_rating_value, m.primary_rating_unit
    ORDER BY m.primary_rating_value ASC
  `;
  const stmt = d1.prepare(query);
  const { results } = categorySlug ? await stmt.bind(categorySlug).all<any>() : await stmt.all<any>();
  return (results || []).map((r) => ({
    value: Number(r.value),
    unit: String(r.unit),
    count: Number(r.count),
  }));
}

export async function getFeaturedModels(): Promise<ModelRecord[]> {
  const d1 = getD1();
  const query = `
    ${SELECT_MODEL_JOIN} 
    WHERE m.primary_rating_value IN (25, 62.5, 125, 250)
      AND m.brochure_r2_url IS NOT NULL AND m.brochure_r2_url != ''
    ORDER BY m.primary_rating_value ASC
    LIMIT 6
  `;
  const { results } = await d1.prepare(query).all<any>();
  return (results || []).map(mapModelRow);
}

export async function getModelBySlug(slug: string): Promise<ModelRecord | null> {
  const d1 = getD1();
  const query = `${SELECT_MODEL_JOIN} WHERE m.slug = ?`;
  const row = await d1.prepare(query).bind(slug).first<any>();
  if (!row) return null;

  const model = mapModelRow(row);

  // Fetch consumables
  const conQuery = `
    SELECT id, part_type as partType, oem_part_number as oemPartNumber, aftermarket_equivalents as aftermarketEquivalents
    FROM consumables
    WHERE equipment_model_id = ?
    ORDER BY part_type ASC
  `;
  const { results: consumables } = await d1.prepare(conQuery).bind(model.id).all<any>();
  model.consumables = consumables || [];

  // Fetch multi-image OEM gallery (gracefully falls back to primary image_url if table not yet applied)
  const gallery: NonNullable<ModelRecord["images"]> = [];
  const seenUrls = new Set<string>();
  try {
    const imgQuery = `
      SELECT id, image_url as imageUrl, caption, source_url as sourceUrl, sort_order as sortOrder
      FROM equipment_images
      WHERE equipment_model_id = ?
      ORDER BY sort_order ASC, created_at ASC
    `;
    const { results: imageRows } = await d1.prepare(imgQuery).bind(model.id).all<any>();
    for (const r of imageRows || []) {
      const normalized = r.imageUrl ? getR2AssetUrl(r.imageUrl) : "";
      if (normalized && !seenUrls.has(normalized)) {
        seenUrls.add(normalized);
        gallery.push({
          id: r.id,
          imageUrl: normalized,
          caption: r.caption || null,
          sourceUrl: r.sourceUrl || null,
          sortOrder: Number(r.sortOrder || 0),
        });
      }
    }
  } catch {
    // Table may not exist before 0012 migration is applied
  }

  if (model.imageUrl && !seenUrls.has(model.imageUrl)) {
    gallery.unshift({
      id: `primary_${model.id}`,
      imageUrl: model.imageUrl,
      caption: "Primary OEM Image",
      sourceUrl: null,
      sortOrder: 0,
    });
  }
  model.images = gallery;

  return model;
}

export async function getModelsByRating(categorySlug: string, ratingValue: number): Promise<ModelRecord[]> {
  const d1 = getD1();
  const query = `${SELECT_MODEL_JOIN} WHERE c.slug = ? AND m.primary_rating_value = ? AND m.brochure_r2_url IS NOT NULL AND m.brochure_r2_url != '' ORDER BY m.model_code ASC`;
  const { results } = await d1.prepare(query).bind(categorySlug, ratingValue).all<any>();
  return (results || []).map(mapModelRow);
}

export async function getModelsByIdsOrSlugs(identifiers: string[]): Promise<ModelRecord[]> {
  if (identifiers.length === 0) return [];
  const d1 = getD1();
  const placeholders = identifiers.map(() => "?").join(",");
  const query = `
    ${SELECT_MODEL_JOIN}
    WHERE (m.id IN (${placeholders}) OR m.slug IN (${placeholders}))
      AND m.brochure_r2_url IS NOT NULL AND m.brochure_r2_url != ''
    ORDER BY m.primary_rating_value ASC
  `;
  const { results } = await d1.prepare(query).bind(...identifiers, ...identifiers).all<any>();
  const models = (results || []).map(mapModelRow);

  // Attach consumables for compare
  for (const m of models) {
    const conQuery = `
      SELECT id, part_type as partType, oem_part_number as oemPartNumber, aftermarket_equivalents as aftermarketEquivalents
      FROM consumables
      WHERE equipment_model_id = ?
    `;
    const { results: cons } = await d1.prepare(conQuery).bind(m.id).all<any>();
    m.consumables = cons || [];
  }

  return models;
}

export async function getAllModelSummaries(): Promise<Array<{
  id: string;
  modelCode: string;
  slug: string;
  seriesName: string;
  primaryRatingValue: number;
  primaryRatingUnit: string;
  complianceStandard: string;
  noiseLevelDba: number;
  brand: { name: string; slug: string };
  category: { slug: string };
}>> {
  const d1 = getD1();
  const query = `
    SELECT 
      m.id, m.model_code as modelCode, m.slug, m.series_name as seriesName,
      m.primary_rating_value as primaryRatingValue, m.primary_rating_unit as primaryRatingUnit,
      m.compliance_standard as complianceStandard, m.noise_level_dba as noiseLevelDba,
      b.name as brandName, b.slug as brandSlug,
      c.slug as categorySlug
    FROM equipment_models m
    INNER JOIN brands b ON b.id = m.brand_id
    INNER JOIN categories c ON c.id = m.category_id
    WHERE m.brochure_r2_url IS NOT NULL AND m.brochure_r2_url != ''
    ORDER BY m.primary_rating_value ASC
  `;
  const { results } = await d1.prepare(query).all<any>();

  return (results || []).map((r) => ({
    id: r.id,
    modelCode: r.modelCode,
    slug: r.slug,
    seriesName: r.seriesName,
    primaryRatingValue: Number(r.primaryRatingValue),
    primaryRatingUnit: r.primaryRatingUnit,
    complianceStandard: r.complianceStandard,
    noiseLevelDba: Number(r.noiseLevelDba),
    brand: { name: r.brandName, slug: r.brandSlug },
    category: { slug: r.categorySlug },
  }));
}

export interface ComparisonPairSummary {
  slug: string;
  ratingValue: number;
  ratingUnit: string;
  categorySlug: string;
  modelA: {
    id: string;
    modelCode: string;
    slug: string;
    seriesName: string;
    brandName: string;
    brandSlug: string;
  };
  modelB: {
    id: string;
    modelCode: string;
    slug: string;
    seriesName: string;
    brandName: string;
    brandSlug: string;
  };
}

export async function getComparisonPairs(categorySlug?: string): Promise<ComparisonPairSummary[]> {
  const d1 = getD1();
  const whereCat = categorySlug ? "AND c.slug = ?" : "";
  const query = `
    SELECT 
      m.id, m.model_code as modelCode, m.slug, m.series_name as seriesName,
      m.primary_rating_value as primaryRatingValue, m.primary_rating_unit as primaryRatingUnit,
      b.name as brandName, b.slug as brandSlug,
      c.slug as categorySlug
    FROM equipment_models m
    INNER JOIN brands b ON b.id = m.brand_id
    INNER JOIN categories c ON c.id = m.category_id
    WHERE m.brochure_r2_url IS NOT NULL AND m.brochure_r2_url != ''
    ${whereCat}
    ORDER BY c.slug, m.primary_rating_value ASC, b.name ASC
  `;
  const stmt = d1.prepare(query);
  const { results } = categorySlug ? await stmt.bind(categorySlug).all<any>() : await stmt.all<any>();
  const rows = results || [];

  const byGroup: Record<string, any[]> = {};
  for (const r of rows) {
    const key = `${r.categorySlug}:${r.primaryRatingValue}-${r.primaryRatingUnit}`;
    if (!byGroup[key]) byGroup[key] = [];
    byGroup[key].push(r);
  }

  const pairs: ComparisonPairSummary[] = [];
  for (const list of Object.values(byGroup)) {
    if (list.length > 1) {
      for (let i = 0; i < list.length; i++) {
        for (let j = i + 1; j < list.length; j++) {
          const mA = list[i];
          const mB = list[j];
          // Standard canonical order: alphabetical by slug
          const [first, second] = mA.slug.localeCompare(mB.slug) < 0 ? [mA, mB] : [mB, mA];
          pairs.push({
            slug: `${first.slug}-vs-${second.slug}`,
            ratingValue: Number(first.primaryRatingValue),
            ratingUnit: first.primaryRatingUnit,
            categorySlug: first.categorySlug,
            modelA: {
              id: first.id,
              modelCode: first.modelCode,
              slug: first.slug,
              seriesName: first.seriesName,
              brandName: first.brandName,
              brandSlug: first.brandSlug,
            },
            modelB: {
              id: second.id,
              modelCode: second.modelCode,
              slug: second.slug,
              seriesName: second.seriesName,
              brandName: second.brandName,
              brandSlug: second.brandSlug,
            },
          });
        }
      }
    }
  }

  return pairs;
}
