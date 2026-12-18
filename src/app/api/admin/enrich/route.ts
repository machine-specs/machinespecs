import { NextResponse } from "next/server";
import { runCloudflareEnrichment } from "@/lib/enrichment/cloudflare-enricher";
import { CATEGORY_REGISTRY } from "@/lib/enrichment/category-registry";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const categorySlug = body.categorySlug || "all";
    const brandSlug = body.brandSlug;
    const dryRun = Boolean(body.dryRun);
    const mode = body.mode || "add_missing_only";

    const report = await runCloudflareEnrichment({
      categorySlug,
      brandSlug,
      dryRun,
      mode,
    });

    return NextResponse.json({
      success: true,
      report,
    });
  } catch (err: any) {
    console.error("Cloudflare Enrichment API error:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to execute Cloudflare enrichment." },
      { status: 500 }
    );
  }
}

export async function GET() {
  const categories = Object.values(CATEGORY_REGISTRY).map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
    iconName: c.iconName,
    description: c.description,
    isActive: c.isActive,
    availableModelsCount: c.models.length,
    brands: c.brands.map((b) => ({ id: b.id, name: b.name, slug: b.slug })),
  }));

  return NextResponse.json({
    endpoint: "/api/admin/enrich",
    environment: "Cloudflare Workers & D1 Edge Runtime",
    nonDestructiveGuarantee: "Existing products and custom user edits are never overwritten.",
    registeredCategories: categories,
  });
}
