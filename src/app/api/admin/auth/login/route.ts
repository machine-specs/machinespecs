import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  computeSessionToken,
  getExpectedAdminPassword,
} from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const { password } = body;

    const expected = getExpectedAdminPassword();
    if (!expected) {
      return NextResponse.json(
        { success: false, error: "ADMIN_PASSWORD is not configured on this environment." },
        { status: 503 }
      );
    }

    if (!password || password !== expected) {
      return NextResponse.json(
        { success: false, error: "Invalid admin password. Access denied." },
        { status: 401 }
      );
    }

    const token = await computeSessionToken(expected);

    const response = NextResponse.json({
      success: true,
      message: "Admin authentication successful",
    });

    // 7-day session cookie
    const isProduction = process.env.NODE_ENV === "production" || process.env.ENVIRONMENT === "production";
    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      secure: isProduction,
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });

    return response;
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message || "Authentication error" },
      { status: 500 }
    );
  }
}
