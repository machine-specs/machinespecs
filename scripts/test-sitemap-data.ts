import { Database } from "bun:sqlite";

const db = new Database("data/machinespecs-d1.sqlite");

// 1. Categories
const categories = db.prepare(`SELECT slug, name, is_active FROM categories WHERE is_active = 1`).all() as any[];
console.log("Active categories:", categories.map(c => c.slug));

// 2. Rating Tiers
for (const cat of categories) {
  const tiers = db.prepare(`
    SELECT primary_rating_value as val, primary_rating_unit as unit, count(id) as count
    FROM equipment_models
    WHERE category_id = (SELECT id FROM categories WHERE slug = ?)
      AND brochure_r2_url IS NOT NULL AND brochure_r2_url != ''
    GROUP BY primary_rating_value, primary_rating_unit
    ORDER BY primary_rating_value ASC
  `).all(cat.slug) as any[];
  console.log(`Rating tiers for ${cat.slug} (${tiers.length}):`, tiers.map(t => `${t.val} ${t.unit} (${t.count})`).join(", "));
}

// 3. Brands with models per category
const brandCatPairs = db.prepare(`
  SELECT DISTINCT c.slug as categorySlug, b.slug as brandSlug, b.name as brandName, COUNT(m.id) as modelCount
  FROM equipment_models m
  JOIN brands b ON b.id = m.brand_id
  JOIN categories c ON c.id = m.category_id
  WHERE m.brochure_r2_url IS NOT NULL AND m.brochure_r2_url != ''
  GROUP BY c.slug, b.slug
  ORDER BY c.slug, b.name ASC
`).all() as any[];
console.log(`\nValid Brand-Category landing pages (${brandCatPairs.length}):`);
for (const p of brandCatPairs) {
  console.log(`  - /${p.categorySlug}/${p.brandSlug} (${p.modelCount} models)`);
}

// 4. Models
const models = db.prepare(`
  SELECT c.slug as categorySlug, b.slug as brandSlug, m.slug as modelSlug
  FROM equipment_models m
  JOIN brands b ON b.id = m.brand_id
  JOIN categories c ON c.id = m.category_id
  WHERE m.brochure_r2_url IS NOT NULL AND m.brochure_r2_url != ''
`).all() as any[];
console.log(`\nTotal Model pages: ${models.length}`);

// 5. Comparisons
const allModels = db.prepare(`
  SELECT m.slug, m.primary_rating_value as val, m.primary_rating_unit as unit, c.slug as categorySlug
  FROM equipment_models m
  JOIN categories c ON c.id = m.category_id
  WHERE m.brochure_r2_url IS NOT NULL AND m.brochure_r2_url != ''
  ORDER BY c.slug, m.primary_rating_value ASC
`).all() as any[];

const byGroup: Record<string, any[]> = {};
for (const r of allModels) {
  const key = `${r.categorySlug}:${r.val}-${r.unit}`;
  if (!byGroup[key]) byGroup[key] = [];
  byGroup[key].push(r);
}

let pairCount = 0;
for (const [key, list] of Object.entries(byGroup)) {
  if (list.length > 1) {
    const pairs = (list.length * (list.length - 1)) / 2;
    console.log(`Comparison pairs for ${key}: ${pairs} pairs (${list.length} models)`);
    pairCount += pairs;
  }
}
console.log(`\nTotal comparison pairs: ${pairCount}`);
