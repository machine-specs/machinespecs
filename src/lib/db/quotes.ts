import { getD1 } from "@/lib/cloudflare/d1";

export interface CreateQuoteInput {
  customerName: string;
  companyName?: string;
  phone: string;
  email: string;
  city: string;
  requestType: string;
  equipmentModelId?: string;
  notes?: string;
}

export async function createQuoteRequest(input: CreateQuoteInput): Promise<string> {
  const d1 = getD1();
  const id = `lead_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const query = `
    INSERT INTO quote_requests (
      id, equipment_model_id, customer_name, company_name, phone, email, city, request_type, notes, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
  `;
  await d1
    .prepare(query)
    .bind(
      id,
      input.equipmentModelId || null,
      input.customerName,
      input.companyName || null,
      input.phone,
      input.email,
      input.city,
      input.requestType || "Price Quote",
      input.notes || null
    )
    .run();

  return id;
}
