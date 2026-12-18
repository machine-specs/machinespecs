import { NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/auth";
import { runCatalogHealthAudit, getAutonomousOverview } from "@/lib/db/autonomous";
import { sendDailyAlertEmail } from "@/lib/email/resend";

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
    const { searchParams } = new URL(req.url);
    const forceEmail = searchParams.get("forceEmail") === "1";

    const audit = await runCatalogHealthAudit();
    const overview = await getAutonomousOverview();
    const pendingTasksCount = overview.tasks.filter(
      (t: any) => t.status === "pending"
    ).length;

    let emailResult: { sent: boolean; id?: string; error?: string } = { sent: false };
    if (
      forceEmail ||
      overview.budget.upgradeReady ||
      audit.queuedTasks > 0 ||
      pendingTasksCount > 0
    ) {
      emailResult = await sendDailyAlertEmail({
        audit,
        pendingTasksCount,
        totalRevenueInr: overview.budget.totalRevenueInr,
        availableBudgetInr: overview.budget.availableBudgetInr,
        upgradeReady: overview.budget.upgradeReady,
      });
    }

    return NextResponse.json({
      success: true,
      audit,
      pendingTasksCount,
      availableBudgetInr: overview.budget.availableBudgetInr,
      upgradeReady: overview.budget.upgradeReady,
      emailResult,
    });
  } catch (err: any) {
    console.error("Daily cron audit failed:", err);
    return NextResponse.json(
      { success: false, error: err?.message || "Daily cron failed" },
      { status: 500 }
    );
  }
}
