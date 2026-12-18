import { NextResponse } from "next/server";
import { getD1 } from "@/lib/cloudflare/d1";
import { getR2AssetUrl } from "@/lib/cloudflare/r2";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search")?.trim().toLowerCase() || "";
    const category = searchParams.get("category") || "";
    const brand = searchParams.get("brand") || "";

    const d1 = getD1();

    let query = `
      SELECT 
        m.id, m.category_id, m.brand_id, m.model_code, m.slug, m.series_name,
        m.production_status, m.compliance_standard, m.primary_rating_value,
        m.primary_rating_unit, m.phase_or_power_type, m.length_mm, m.width_mm,
        m.height_mm, m.dry_weight_kg, m.noise_level_dba, m.image_url,
        m.brochure_r2_url, m.created_at, m.updated_at,
        b.name as brand_name, b.slug as brand_slug,
        c.name as category_name, c.slug as category_slug
      FROM equipment_models m
      INNER JOIN brands b ON b.id = m.brand_id
      INNER JOIN categories c ON c.id = m.category_id
      WHERE 1=1
    `;

    const params: any[] = [];

    if (category && category !== "all") {
      query += ` AND c.slug = ?`;
      params.push(category);
    }

    if (brand && brand !== "all") {
      query += ` AND b.slug = ?`;
      params.push(brand);
    }

    if (search) {
      query += ` AND (LOWER(m.model_code) LIKE ? OR LOWER(m.series_name) LIKE ? OR LOWER(b.name) LIKE ?)`;
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    query += ` ORDER BY m.primary_rating_value ASC, m.model_code ASC`;

    const { results } = await d1.prepare(query).bind(...params).all<any>();

    const models = (results || []).map((row) => ({
      id: row.id,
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
      imageUrl: row.image_url ? getR2AssetUrl(row.image_url) : null,
      brochureR2Url: row.brochure_r2_url,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      brand: {
        id: row.brand_id,
        name: row.brand_name,
        slug: row.brand_slug,
      },
      category: {
        id: row.category_id,
        name: row.category_name,
        slug: row.category_slug,
      },
    }));

    return NextResponse.json({
      success: true,
      count: models.length,
      models,
    });
  } catch (err: any) {
    console.error("Admin models query error:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to fetch models" },
      { status: 500 }
    );
  }
}
