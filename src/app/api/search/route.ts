import { NextResponse } from "next/server";
import { searchEquipmentAndBrands } from "@/lib/db/search";
import { logSearchQuery } from "@/lib/db/autonomous";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.trim() || "";

  if (!q || q.length < 2) {
    return NextResponse.json({ models: [], brands: [], categories: [] });
  }

  try {
    const data = await searchEquipmentAndBrands(q);
    const totalResults =
      data.models.length + data.brands.length + data.categories.length;
    await logSearchQuery(q, totalResults);
    return NextResponse.json(data);
  } catch (error) {
    console.error("Search API error on Cloudflare D1:", error);
    return NextResponse.json(
      { error: "Failed to execute search query" },
      { status: 500 }
    );
  }
}
