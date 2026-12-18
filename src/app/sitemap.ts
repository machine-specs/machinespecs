import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { getAllCategories } from "@/lib/db/categories";
import { getCategoryBrandPairsWithModels } from "@/lib/db/brands";
import { getAllModelSummaries, getDistinctRatingTiers, getComparisonPairs } from "@/lib/db/models";

export const revalidate = 3600; // Cache sitemap for 1 hour

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  // 1. Root & High-value Core Utility Tools
  entries.push({
    url: SITE_URL,
    lastModified: now,
    changeFrequency: "daily",
    priority: 1.0,
  });

  entries.push({
    url: `${SITE_URL}/tools/kva-sizing-calculator`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  });

  // 2. Categories
  const categories = await getAllCategories();
  const activeCategories = categories.filter((c) => c.isActive);

  for (const cat of activeCategories) {
    entries.push({
      url: `${SITE_URL}/${cat.slug}`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    });

    // 3. Rating Tiers for Category (e.g. 15-kva, 62-5-kva, 125-kva)
    try {
      const tiers = await getDistinctRatingTiers(cat.slug);
      for (const tier of tiers) {
        const ratingSlug = `${tier.value.toString().replace(".", "-")}-${tier.unit.toLowerCase()}`;
        entries.push({
          url: `${SITE_URL}/${cat.slug}/rating/${ratingSlug}`,
          lastModified: now,
          changeFrequency: "weekly",
          priority: 0.85,
        });
      }
    } catch {
      // Fallback if tier query fails
    }
  }

  // 4. Brands per Category (Only include categories where the brand has verified models)
  try {
    const pairs = await getCategoryBrandPairsWithModels();
    for (const pair of pairs) {
      entries.push({
        url: `${SITE_URL}/${pair.categorySlug}/${pair.brandSlug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.85,
      });
    }
  } catch {
    // Graceful fallback
  }

  // 5. Individual Equipment Model Datasheets
  try {
    const models = await getAllModelSummaries();
    for (const m of models) {
      entries.push({
        url: `${SITE_URL}/${m.category.slug}/${m.brand.slug}/${m.slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
  } catch {
    // Graceful fallback
  }

  // 6. High-Priority Head-to-Head Comparison Pages (Striking Distance Movers)
  try {
    const pairs = await getComparisonPairs();
    for (const p of pairs) {
      entries.push({
        url: `${SITE_URL}/compare/${p.slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.85,
      });
    }
  } catch {
    // Graceful fallback
  }

  return entries;
}
