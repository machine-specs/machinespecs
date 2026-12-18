import { NextResponse } from "next/server";
import {
  MonetizationEventType,
  MonetizationStream,
  recordMonetizationEvent,
} from "@/lib/db/autonomous";

const ALLOWED_STREAMS = new Set<MonetizationStream>([
  "consumables_affiliate",
  "lead_gen",
  "display_ads",
  "oem_sponsorship",
  "data_api",
]);

const ALLOWED_PUBLIC_EVENTS = new Set<MonetizationEventType>([
  "impression",
  "click",
  "rfq",
]);

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const stream = body.stream as MonetizationStream;
    const eventType = (body.eventType || "click") as MonetizationEventType;

    if (!ALLOWED_STREAMS.has(stream) || !ALLOWED_PUBLIC_EVENTS.has(eventType)) {
      return NextResponse.json(
        { success: false, error: "Invalid stream or public eventType" },
        { status: 400 }
      );
    }

    const res = await recordMonetizationEvent({
      stream,
      eventType,
      modelId: body.modelId || undefined,
      categorySlug: body.categorySlug || undefined,
      revenueInr: 0,
      metadata: typeof body.metadata === "object" && body.metadata ? body.metadata : {},
    });

    return NextResponse.json({ success: true, eventId: res.eventId });
  } catch (err: any) {
    console.error("Monetization tracking error:", err);
    return NextResponse.json(
      { success: false, error: "Tracking failed" },
      { status: 500 }
    );
  }
}
