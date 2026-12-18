import { getD1 } from "@/lib/cloudflare/d1";

export interface CategoryRecord {
  id: string;
  name: string;
  slug: string;
  iconName: string;
  description: string;
  specSchemaJson: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  _count?: { models: number };
}

export async function getAllCategories(): Promise<CategoryRecord[]> {
  const d1 = getD1();
  const query = `
    SELECT 
      c.id, c.name, c.slug, c.icon_name as iconName, c.description, 
      c.spec_schema_json as specSchemaJson, c.is_active as isActive,
      c.created_at as createdAt, c.updated_at as updatedAt,
      COUNT(m.id) as modelCount
    FROM categories c
    LEFT JOIN equipment_models m ON m.category_id = c.id AND m.brochure_r2_url IS NOT NULL AND m.brochure_r2_url != ''
    GROUP BY c.id
    ORDER BY c.is_active DESC, c.name ASC
  `;
  const { results } = await d1.prepare(query).all<any>();

  return (results || []).map((row) => ({
    id: row.id,
    name: row.name,
    slug: row.slug,
    iconName: row.iconName,
    description: row.description,
    specSchemaJson: row.specSchemaJson,
    isActive: Boolean(row.isActive),
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
    _count: { models: Number(row.modelCount || 0) },
  }));
}

export async function getCategoryBySlug(slug: string): Promise<CategoryRecord | null> {
  const d1 = getD1();
  const query = `
    SELECT 
      c.id, c.name, c.slug, c.icon_name as iconName, c.description, 
      c.spec_schema_json as specSchemaJson, c.is_active as isActive,
      c.created_at as createdAt, c.updated_at as updatedAt,
      COUNT(m.id) as modelCount
    FROM categories c
    LEFT JOIN equipment_models m ON m.category_id = c.id AND m.brochure_r2_url IS NOT NULL AND m.brochure_r2_url != ''
    WHERE c.slug = ?
    GROUP BY c.id
  `;
  const row = await d1.prepare(query).bind(slug).first<any>();
  if (!row) return null;

  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    iconName: row.iconName,
    description: row.description,
    specSchemaJson: row.specSchemaJson,
    isActive: Boolean(row.isActive),
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
    _count: { models: Number(row.modelCount || 0) },
  };
}
