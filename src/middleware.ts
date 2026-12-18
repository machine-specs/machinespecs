import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  isValidSessionToken,
  verifyAdminRequest,
} from "@/lib/auth";

export async function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  const hostname = req.headers.get("host") || "";

  // 1. Identify if request is on the media CDN subdomain (media.machinespecs.in)
  const isMediaSubdomain =
    hostname.startsWith("media.machinespecs.in") ||
    hostname.startsWith("media.localhost") ||
    hostname.startsWith("media.127.0.0.1");

  if (isMediaSubdomain) {
    if (url.pathname.startsWith("/api/storage")) {
      return NextResponse.next();
    }
    const assetPath = url.pathname.startsWith("/") ? url.pathname.slice(1) : url.pathname;
    url.pathname = `/api/storage/${assetPath}`;
    return NextResponse.rewrite(url);
  }

  // 2. Direct brochure path rewrite for root or subdomains
  if (url.pathname.startsWith("/brochures/")) {
    url.pathname = `/api/storage${url.pathname}`;
    return NextResponse.rewrite(url);
  }

  // 3. Skip static assets, favicon, and next internals
  if (
    url.pathname.startsWith("/_next") ||
    url.pathname.startsWith("/uploads") ||
    url.pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // 4. Identify if request is on the admin subdomain
  const isAdminSubdomain =
    hostname.startsWith("admin.machinespecs.in") ||
    hostname.startsWith("admin.localhost") ||
    hostname.startsWith("admin.127.0.0.1");

  // If on admin subdomain and accessing /login directly, normalize path
  if (isAdminSubdomain && url.pathname === "/login") {
    url.pathname = "/admin/login";
  }

  // Rewrite naked paths on admin subdomain to /admin/...
  if (isAdminSubdomain) {
    if (!url.pathname.startsWith("/admin") && !url.pathname.startsWith("/api")) {
      url.pathname = `/admin${url.pathname === "/" ? "" : url.pathname}`;
    }
  }

  // 3. Exclude public auth endpoints
  const isAuthApi = url.pathname.startsWith("/api/admin/auth");
  const isLoginPage = url.pathname === "/admin/login";

  if (isAuthApi) {
    return NextResponse.next();
  }

  // 4. Protect Admin API routes (/api/admin/*)
  if (url.pathname.startsWith("/api/admin")) {
    const isAuthorized = await verifyAdminRequest(req);
    if (!isAuthorized) {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized. Admin authentication required. Provide cookie or 'x-admin-password' header.",
        },
        { status: 401 }
      );
    }
    return NextResponse.next();
  }

  // 5. Protect Admin Dashboard Pages (/admin/*)
  if (url.pathname.startsWith("/admin")) {
    const sessionCookie = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
    const isAuthenticated = await isValidSessionToken(sessionCookie);

    // If authenticated and visiting login page, redirect to dashboard
    if (isLoginPage) {
      if (isAuthenticated) {
        url.pathname = isAdminSubdomain ? "/" : "/admin";
        return NextResponse.redirect(url);
      }
      return isAdminSubdomain ? NextResponse.rewrite(url) : NextResponse.next();
    }

    // If not authenticated, redirect to login
    if (!isAuthenticated) {
      const loginUrl = req.nextUrl.clone();
      loginUrl.pathname = isAdminSubdomain ? "/login" : "/admin/login";
      loginUrl.searchParams.set("returnUrl", url.pathname);
      return NextResponse.redirect(loginUrl);
    }

    // If on admin subdomain and authenticated, rewrite url
    if (isAdminSubdomain) {
      return NextResponse.rewrite(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
