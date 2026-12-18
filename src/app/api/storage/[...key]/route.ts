import { NextResponse } from "next/server";
import { getFromR2 } from "@/lib/cloudflare/r2";
import path from "path";

interface Props {
  params: {
    key: string[];
  };
}

export async function GET(req: Request, { params }: Props) {
  const assetKey = params.key.join("/");
  const file = await getFromR2(assetKey);

  if (!file) {
    return new NextResponse("File Not Found in Cloudflare R2 / Storage", { status: 404 });
  }

  const filename = path.basename(assetKey);
  const disposition =
    file.contentType === "application/pdf"
      ? `inline; filename="${filename}"`
      : "inline";

  return new Response(new Uint8Array(file.data), {
    headers: {
      "Content-Type": file.contentType,
      "Content-Disposition": disposition,
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
