import { NextResponse } from "next/server";
import { enrichDatabaseViaD1 } from "@/lib/enrichment/d1-enricher";

export async function POST(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");
    const secret = process.env.ENRICH_SECRET || "machinespecs_enrich_secret";

    if (process.env.NODE_ENV === "production" && process.env.ENRICH_SECRET) {
      if (authHeader !== `Bearer ${secret}`) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
    }

    const body = await req.json().catch(() => ({}));
    const stats = await enrichDatabaseViaD1(body.brand);

    return NextResponse.json({
      success: true,
      message: "Database enriched successfully via Cloudflare D1 / SQLite.",
      stats,
    });
  } catch (err: any) {
    console.error("Enrichment API error:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to execute database enrichment." },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    endpoint: "/api/enrich",
    description: "Automated MachineSpecs Technical Database & Image Enrichment Service",
    usage: "Send POST with optional JSON: { brand: 'optional-brand-slug' }",
  });
}
