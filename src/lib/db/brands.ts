import { getD1 } from "@/lib/cloudflare/d1";

export interface BrandRecord {
  id: string;
  name: string;
  slug: string;
  country: string;
  description: string;
  serviceNotes: string | null;
  createdAt: string;
  updatedAt: string;
  _count?: { models: number };
}

export async function getAllBrandsWithModelCount(): Promise<BrandRecord[]> {
  const d1 = getD1();
  const query = `
    SELECT 
      b.id, b.name, b.slug, b.country, b.description, b.service_notes as serviceNotes,
      b.created_at as createdAt, b.updated_at as updatedAt,
      COUNT(m.id) as modelCount
    FROM brands b
    LEFT JOIN equipment_models m ON m.brand_id = b.id AND m.brochure_r2_url IS NOT NULL AND m.brochure_r2_url != ''
    GROUP BY b.id
    ORDER BY modelCount DESC, b.name ASC
  `;
  const { results } = await d1.prepare(query).all<any>();

  return (results || []).map((row) => ({
    id: row.id,
    name: row.name,
    slug: row.slug,
    country: row.country,
    description: row.description,
    serviceNotes: row.serviceNotes,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
    _count: { models: Number(row.modelCount || 0) },
  }));
}

export async function getCategoryBrandPairsWithModels(): Promise<Array<{ categorySlug: string; brandSlug: string }>> {
  const d1 = getD1();
  const query = `
    SELECT DISTINCT c.slug as categorySlug, b.slug as brandSlug
    FROM equipment_models m
    INNER JOIN brands b ON b.id = m.brand_id
    INNER JOIN categories c ON c.id = m.category_id
    WHERE m.brochure_r2_url IS NOT NULL AND m.brochure_r2_url != ''
    ORDER BY c.slug, b.name ASC
  `;
  const { results } = await d1.prepare(query).all<any>();
  return (results || []).map((r) => ({
    categorySlug: r.categorySlug,
    brandSlug: r.brandSlug,
  }));
}

export async function getBrandBySlug(slug: string): Promise<BrandRecord | null> {
  const d1 = getD1();
  const query = `
    SELECT 
      id, name, slug, country, description, service_notes as serviceNotes,
      created_at as createdAt, updated_at as updatedAt
    FROM brands
    WHERE slug = ?
  `;
  const row = await d1.prepare(query).bind(slug).first<any>();
  if (!row) return null;

  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    country: row.country,
    description: row.description,
    serviceNotes: row.serviceNotes,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}
