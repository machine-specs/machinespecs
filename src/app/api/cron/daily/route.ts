import { NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/auth";
import { runCatalogHealthAudit, getAutonomousOverview } from "@/lib/db/autonomous";

export const dynamic = "force-dynamic";

async function isAuthorizedCron(req: Request): Promise<boolean> {
  const cronSecret = process.env.CRON_SECRET;
  const headerSecret = req.headers.get("x-cron-secret");
  if (cronSecret && headerSecret && headerSecret === cronSecret) {
    return true;
  }
  return verifyAdminRequest(req);
}

export async function POST(req: Request) {
  if (!(await isAuthorizedCron(req))) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const audit = await runCatalogHealthAudit();
    const overview = await getAutonomousOverview();

    return NextResponse.json({
      success: true,
      audit,
      pendingTasksCount: overview.tasks.filter((t: any) => t.status === "pending").length,
      availableBudgetInr: overview.budget.availableBudgetInr,
      upgradeReady: overview.budget.upgradeReady,
    });
  } catch (err: any) {
    console.error("Daily cron audit failed:", err);
    return NextResponse.json(
      { success: false, error: err?.message || "Daily cron failed" },
      { status: 500 }
    );
  }
}
