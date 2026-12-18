import { NextResponse } from "next/server";
import { createQuoteRequest } from "@/lib/db/quotes";
import { dispatchLeadForQuote } from "@/lib/db/autonomous";
import { sendLeadNotificationEmail } from "@/lib/email/resend";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      customerName,
      companyName,
      phone,
      email,
      city,
      requestType,
      equipmentModelId,
      notes,
    } = body;

    if (!customerName || !phone || !city) {
      return NextResponse.json(
        { error: "Name, phone number, and city are mandatory fields." },
        { status: 400 }
      );
    }

    const leadId = await createQuoteRequest({
      customerName,
      companyName: companyName || undefined,
      phone,
      email: email || "inquiry@client.com",
      city,
      requestType: requestType || "Price Quote",
      equipmentModelId: equipmentModelId || undefined,
      notes: notes || undefined,
    });

    const dispatch = await dispatchLeadForQuote({
      quoteRequestId: leadId,
      equipmentModelId: equipmentModelId || undefined,
      city,
      requestType: requestType || "Price Quote",
      companyName: companyName || undefined,
    }).catch((err) => {
      console.warn("Lead dispatch skipped:", err);
      return null;
    });

    await sendLeadNotificationEmail({
      leadId,
      customerName,
      companyName: companyName || undefined,
      phone,
      email: email || undefined,
      city,
      requestType: requestType || "Price Quote",
      equipmentModelId: equipmentModelId || undefined,
      notes: notes || undefined,
      leadScore: dispatch?.leadScore,
      matchedDealerId: dispatch?.matchedDealerId,
    }).catch((err) => {
      console.warn("Lead email notification skipped:", err);
    });

    return NextResponse.json({
      success: true,
      message:
        "Quote request successfully submitted. An authorized industrial distributor will contact you within 2 business hours.",
      leadId,
      leadScore: dispatch?.leadScore,
    });
  } catch (error) {
    console.error("Failed to submit quote request to Cloudflare D1:", error);
    return NextResponse.json(
      { error: "Internal server error occurred while processing lead." },
      { status: 500 }
    );
  }
}
