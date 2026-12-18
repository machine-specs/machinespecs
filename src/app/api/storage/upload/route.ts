import { NextResponse } from "next/server";
import { uploadToR2 } from "@/lib/cloudflare/r2";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const folder = (formData.get("folder") as string) || "uploads";

    if (!file) {
      return NextResponse.json({ error: "No file provided in form data." }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const sanitizedName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
    const key = `${folder}/${Date.now()}-${sanitizedName}`;

    const res = await uploadToR2(key, buffer, file.type || "application/octet-stream");

    return NextResponse.json({
      success: true,
      key: res.key,
      url: res.url,
      size: res.size,
    });
  } catch (err: any) {
    console.error("R2 upload error:", err);
    return NextResponse.json({ error: err.message || "Failed to upload to R2" }, { status: 500 });
  }
}
