import { getD1 } from "@/lib/cloudflare/d1";

export async function searchEquipmentAndBrands(q: string) {
  const d1 = getD1();
  const pattern = `%${q}%`;

  const modelQuery = `
    SELECT 
      m.id, m.model_code as modelCode, m.slug, m.series_name as seriesName,
      m.primary_rating_value as primaryRatingValue, m.primary_rating_unit as primaryRatingUnit,
      m.compliance_standard as complianceStandard,
      b.name as brandName, b.slug as brandSlug,
      c.name as categoryName, c.slug as categorySlug
    FROM equipment_models m
    INNER JOIN brands b ON b.id = m.brand_id
    INNER JOIN categories c ON c.id = m.category_id
    WHERE (m.model_code LIKE ? OR m.series_name LIKE ? OR m.compliance_standard LIKE ? OR b.name LIKE ?)
      AND (m.brochure_r2_url IS NOT NULL AND m.brochure_r2_url != '')
    LIMIT 8
  `;

  const brandQuery = `SELECT id, name, slug FROM brands WHERE name LIKE ? LIMIT 4`;
  const catQuery = `SELECT id, name, slug, is_active as isActive FROM categories WHERE name LIKE ? LIMIT 4`;

  const [{ results: models }, { results: brands }, { results: categories }] = await Promise.all([
    d1.prepare(modelQuery).bind(pattern, pattern, pattern, pattern).all<any>(),
    d1.prepare(brandQuery).bind(pattern).all<any>(),
    d1.prepare(catQuery).bind(pattern).all<any>(),
  ]);

  return {
    models: (models || []).map((m) => ({
      id: m.id,
      modelCode: m.modelCode,
      slug: m.slug,
      seriesName: m.seriesName,
      rating: `${m.primaryRatingValue} ${m.primaryRatingUnit}`,
      brandName: m.brandName,
      brandSlug: m.brandSlug,
      categoryName: m.categoryName,
      categorySlug: m.categorySlug,
      complianceStandard: m.complianceStandard,
    })),
    brands: (brands || []).map((b) => ({
      id: b.id,
      name: b.name,
      slug: b.slug,
    })),
    categories: (categories || []).map((c) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      isActive: Boolean(c.isActive),
    })),
  };
}
