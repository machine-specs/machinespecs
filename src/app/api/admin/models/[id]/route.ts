import { NextResponse } from "next/server";
import { getD1 } from "@/lib/cloudflare/d1";
import { getR2AssetUrl } from "@/lib/cloudflare/r2";

interface Props {
  params: {
    id: string;
  };
}

export async function GET(req: Request, { params }: Props) {
  try {
    const d1 = getD1();
    const query = `
      SELECT 
        m.*,
        b.name as brand_name, b.slug as brand_slug,
        c.name as category_name, c.slug as category_slug
      FROM equipment_models m
      INNER JOIN brands b ON b.id = m.brand_id
      INNER JOIN categories c ON c.id = m.category_id
      WHERE m.id = ? OR m.slug = ?
    `;

    const row = await d1.prepare(query).bind(params.id, params.id).first<any>();
    if (!row) {
      return NextResponse.json({ error: "Equipment model not found" }, { status: 404 });
    }

    // Fetch consumables
    const { results: consumables } = await d1
      .prepare(`
        SELECT id, part_type as partType, oem_part_number as oemPartNumber, aftermarket_equivalents as aftermarketEquivalents
        FROM consumables
        WHERE equipment_model_id = ?
        ORDER BY part_type ASC
      `)
      .bind(row.id)
      .all<any>();

    const model = {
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
      specs: JSON.parse(row.specs_json || "{}"),
      imageUrl: row.image_url ? getR2AssetUrl(row.image_url) : null,
      rawImageUrl: row.image_url,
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
      consumables: consumables || [],
    };

    return NextResponse.json({ success: true, model });
  } catch (err: any) {
    console.error("Error fetching model for edit:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to fetch model" },
      { status: 500 }
    );
  }
}

export async function PUT(req: Request, { params }: Props) {
  try {
    const body = await req.json();
    const d1 = getD1();

    // Verify model exists
    const existing = await d1
      .prepare(`SELECT id FROM equipment_models WHERE id = ? OR slug = ?`)
      .bind(params.id, params.id)
      .first<any>();

    if (!existing) {
      return NextResponse.json({ error: "Equipment model not found" }, { status: 404 });
    }

    const modelId = existing.id;
    const specsJson = typeof body.specs === "object" ? JSON.stringify(body.specs) : (body.specsJson || "{}");

    // Update equipment model fields
    await d1
      .prepare(`
        UPDATE equipment_models
        SET 
          model_code = COALESCE(?, model_code),
          series_name = COALESCE(?, series_name),
          production_status = COALESCE(?, production_status),
          compliance_standard = COALESCE(?, compliance_standard),
          primary_rating_value = COALESCE(?, primary_rating_value),
          primary_rating_unit = COALESCE(?, primary_rating_unit),
          phase_or_power_type = COALESCE(?, phase_or_power_type),
          length_mm = COALESCE(?, length_mm),
          width_mm = COALESCE(?, width_mm),
          height_mm = COALESCE(?, height_mm),
          dry_weight_kg = COALESCE(?, dry_weight_kg),
          noise_level_dba = COALESCE(?, noise_level_dba),
          specs_json = ?,
          image_url = COALESCE(?, image_url),
          brochure_r2_url = COALESCE(?, brochure_r2_url),
          updated_at = datetime('now')
        WHERE id = ?
      `)
      .bind(
        body.modelCode,
        body.seriesName,
        body.productionStatus,
        body.complianceStandard,
        body.primaryRatingValue !== undefined ? Number(body.primaryRatingValue) : null,
        body.primaryRatingUnit,
        body.phaseOrPowerType,
        body.lengthMm !== undefined ? Number(body.lengthMm) : null,
        body.widthMm !== undefined ? Number(body.widthMm) : null,
        body.heightMm !== undefined ? Number(body.heightMm) : null,
        body.dryWeightKg !== undefined ? Number(body.dryWeightKg) : null,
        body.noiseLevelDba !== undefined ? Number(body.noiseLevelDba) : null,
        specsJson,
        body.imageUrl || body.rawImageUrl,
        body.brochureR2Url,
        modelId
      )
      .run();

    // If consumables are provided in body, update them
    if (Array.isArray(body.consumables)) {
      // Delete old and re-insert
      await d1.prepare(`DELETE FROM consumables WHERE equipment_model_id = ?`).bind(modelId).run();

      for (const c of body.consumables) {
        if (!c.partType || !c.oemPartNumber) continue;
        const cId = c.id || `con_${modelId}_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
        await d1
          .prepare(`
            INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
            VALUES (?, ?, ?, ?, ?)
          `)
          .bind(cId, modelId, c.partType, c.oemPartNumber, c.aftermarketEquivalents || "")
          .run();
      }
    }

    return NextResponse.json({
      success: true,
      message: `Equipment model ${body.modelCode || modelId} updated successfully. Custom edits preserved.`,
    });
  } catch (err: any) {
    console.error("Error updating model in D1:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to update equipment model" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request, { params }: Props) {
  try {
    const d1 = getD1();
    await d1.prepare(`DELETE FROM equipment_models WHERE id = ? OR slug = ?`).bind(params.id, params.id).run();
    return NextResponse.json({ success: true, message: "Model deleted from database" });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
