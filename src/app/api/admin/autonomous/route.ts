import { NextResponse } from "next/server";
import { getD1 } from "@/lib/cloudflare/d1";
import {
  enqueueAgentTask,
  getAutonomousOverview,
  recordMonetizationEvent,
  runCatalogHealthAudit,
  updateAgentTaskStatus,
} from "@/lib/db/autonomous";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const overview = await getAutonomousOverview();
    return NextResponse.json({ success: true, ...overview });
  } catch (err: any) {
    console.error("Autonomous overview error:", err);
    return NextResponse.json(
      { success: false, error: err?.message || "Failed to load autonomous overview" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const action = body.action as string;
    const d1 = getD1();

    if (action === "run_audit") {
      const audit = await runCatalogHealthAudit();
      return NextResponse.json({ success: true, audit });
    }

    if (action === "enqueue_task") {
      const res = await enqueueAgentTask({
        taskType: body.taskType,
        targetSlug: body.targetSlug,
        priority: Number(body.priority || 50),
        assignedAgent: body.assignedAgent || "ms-orchestrator",
        payload: body.payload || {},
      });
      return NextResponse.json({ success: true, ...res });
    }

    if (action === "update_task") {
      await updateAgentTaskStatus({
        id: body.id,
        status: body.status,
        result: body.result,
      });
      return NextResponse.json({ success: true });
    }

    if (action === "record_revenue") {
      const revenueInr = Number(body.revenueInr || 0);
      if (revenueInr <= 0) {
        return NextResponse.json(
          { success: false, error: "revenueInr must be > 0" },
          { status: 400 }
        );
      }
      const res = await recordMonetizationEvent({
        stream: body.stream || "lead_gen",
        eventType: "settled_revenue",
        modelId: body.modelId || undefined,
        categorySlug: body.categorySlug || undefined,
        revenueInr,
        metadata: { source: body.source || "admin_settlement", notes: body.notes || "" },
      });
      return NextResponse.json({ success: true, ...res });
    }

    if (action === "add_dealer") {
      const id = `dlr_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      await d1
        .prepare(
          `INSERT INTO dealers (id, name, city, state, category_slug, phone, email, lead_price_inr, credit_balance_inr)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
        .bind(
          id,
          body.name,
          body.city || "All India",
          body.state || "India",
          body.categorySlug || "all",
          body.phone,
          body.email,
          Number(body.leadPriceInr || 250),
          Number(body.creditBalanceInr || 0)
        )
        .run();
      return NextResponse.json({ success: true, dealerId: id });
    }

    return NextResponse.json(
      { success: false, error: `Unknown action: ${action}` },
      { status: 400 }
    );
  } catch (err: any) {
    console.error("Autonomous POST error:", err);
    return NextResponse.json(
      { success: false, error: err?.message || "Failed to execute action" },
      { status: 500 }
    );
  }
}
