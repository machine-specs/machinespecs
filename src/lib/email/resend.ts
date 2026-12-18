const DEFAULT_NOTIFY_EMAIL = "machinespecs.in@gmail.com";
const DEFAULT_FROM_QUOTES = "MachineSpecs.in Leads <quotes@mail.machinespecs.in>";
const DEFAULT_FROM_ALERTS = "MachineSpecs.in Agents <alerts@mail.machinespecs.in>";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isValidEmail(email?: string): email is string {
  return Boolean(email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()));
}

async function sendResendEmail(payload: {
  from: string;
  to: string[];
  subject: string;
  html: string;
  reply_to?: string;
}): Promise<{ sent: boolean; id?: string; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return { sent: false, error: "RESEND_API_KEY not configured" };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(4000),
    });

    const data = (await res.json().catch(() => ({}))) as { id?: string; message?: string };
    if (!res.ok) {
      return { sent: false, error: data.message || `HTTP ${res.status}` };
    }
    return { sent: true, id: data.id };
  } catch (err: unknown) {
    return {
      sent: false,
      error: err instanceof Error ? err.message : "Email dispatch failed",
    };
  }
}

export async function sendLeadNotificationEmail(input: {
  leadId: string;
  customerName: string;
  companyName?: string;
  phone: string;
  email?: string;
  city: string;
  requestType: string;
  equipmentModelId?: string;
  notes?: string;
  leadScore?: number;
  matchedDealerId?: string | null;
}) {
  const toEmail = process.env.NOTIFY_EMAIL?.trim() || DEFAULT_NOTIFY_EMAIL;
  const fromEmail = process.env.RESEND_FROM_QUOTES?.trim() || DEFAULT_FROM_QUOTES;
  const score = input.leadScore ?? 50;

  const rows = [
    ["Lead ID", input.leadId],
    ["Lead Score", `${score}/100`],
    ["Request Type", input.requestType],
    ["Customer", input.customerName],
    ["Company", input.companyName || "—"],
    ["Phone", input.phone],
    ["Email", input.email || "—"],
    ["City", input.city],
    ["Model ID", input.equipmentModelId || "General Inquiry"],
    ["Matched Dealer", input.matchedDealerId || "Unmatched (needs review)"],
    ["Notes", input.notes || "—"],
  ];

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; color: #111827;">
      <h2 style="margin: 0 0 12px; font-size: 18px;">New B2B Quote Inquiry — MachineSpecs.in</h2>
      <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
        ${rows
          .map(
            ([label, val]) => `
          <tr>
            <td style="padding: 8px; border: 1px solid #e5e7eb; background: #f9fafb; font-weight: bold; width: 150px;">${escapeHtml(label)}</td>
            <td style="padding: 8px; border: 1px solid #e5e7eb;">${escapeHtml(String(val))}</td>
          </tr>`
          )
          .join("")}
      </table>
      <p style="margin-top: 16px; font-size: 12px; color: #4b5563;">
        Manage leads and dealer routing at <a href="https://admin.machinespecs.in/autonomous">admin.machinespecs.in/autonomous</a>.
      </p>
    </div>
  `;

  return sendResendEmail({
    from: fromEmail,
    to: [toEmail],
    subject: `[Lead ${score}/100] ${input.requestType} — ${input.city} (${input.customerName})`,
    html,
    reply_to:
      isValidEmail(input.email) && input.email !== "inquiry@client.com"
        ? input.email.trim()
        : undefined,
  });
}

export async function sendDailyAlertEmail(input: {
  audit: {
    queuedTasks: number;
    missingImages: number;
    missingBrochures: number;
    missingConsumables: number;
    unmatchedDemandQueries: number;
  };
  pendingTasksCount: number;
  totalRevenueInr: number;
  availableBudgetInr: number;
  upgradeReady: boolean;
}) {
  const toEmail = process.env.NOTIFY_EMAIL?.trim() || DEFAULT_NOTIFY_EMAIL;
  const fromEmail = process.env.RESEND_FROM_ALERTS?.trim() || DEFAULT_FROM_ALERTS;

  const subject = input.upgradeReady
    ? "[ACTION] MachineSpecs.in Reached Cloudflare Paid Upgrade Threshold"
    : `[MachineSpecs.in] Daily Agent Alert: ${input.pendingTasksCount} pending tasks`;

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; color: #111827;">
      <h2 style="margin: 0 0 12px; font-size: 18px;">MachineSpecs.in Autonomous Agent Digest</h2>
      ${
        input.upgradeReady
          ? `<div style="padding: 12px; background: #fef3c7; border: 1px solid #f59e0b; margin-bottom: 14px; font-size: 13px;">
              <strong>Cloudflare Paid Upgrade Ready:</strong> Settled revenue (₹${input.totalRevenueInr.toFixed(0)}) reached the threshold. Review and approve the $5/mo Workers Paid plan when ready.
             </div>`
          : ""
      }
      <ul style="font-size: 13px; line-height: 1.7;">
        <li><strong>New tasks queued today:</strong> ${input.audit.queuedTasks}</li>
        <li><strong>Total pending agent tasks:</strong> ${input.pendingTasksCount}</li>
        <li><strong>Missing images:</strong> ${input.audit.missingImages} | <strong>Missing brochures:</strong> ${input.audit.missingBrochures} | <strong>Missing consumables:</strong> ${input.audit.missingConsumables}</li>
        <li><strong>Unmatched search demand queries:</strong> ${input.audit.unmatchedDemandQueries}</li>
        <li><strong>Settled revenue:</strong> ₹${input.totalRevenueInr.toFixed(0)} | <strong>Agent budget pool:</strong> ₹${input.availableBudgetInr.toFixed(0)}</li>
      </ul>
      <p style="margin-top: 16px; font-size: 12px; color: #4b5563;">
        Open <a href="https://admin.machinespecs.in/autonomous">admin.machinespecs.in/autonomous</a> for full telemetry.
      </p>
    </div>
  `;

  return sendResendEmail({
    from: fromEmail,
    to: [toEmail],
    subject,
    html,
  });
}
