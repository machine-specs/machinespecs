export const ADMIN_COOKIE_NAME = "ms_admin_session";
const SESSION_SALT = "ms_admin_salt_77a94b3c";

export function getExpectedAdminPassword(): string | null {
  const pwd = process.env.ADMIN_PASSWORD?.trim();
  return pwd ? pwd : null;
}

/**
 * Computes a deterministic SHA-256 session token from the admin password.
 * Uses Web Crypto API for universal compatibility across Node, Bun, and Cloudflare Workers.
 */
export async function computeSessionToken(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(`${password}::${SESSION_SALT}`);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * Validates a candidate session token against the expected admin password token.
 */
export async function isValidSessionToken(token: string | undefined | null): Promise<boolean> {
  if (!token) return false;
  const expectedPassword = getExpectedAdminPassword();
  if (!expectedPassword) return false;
  const expectedToken = await computeSessionToken(expectedPassword);
  return token === expectedToken;
}

/**
 * Verifies admin authentication from Request headers / cookies.
 * Supports:
 *  1. Cookie `ms_admin_session`
 *  2. Header `x-admin-password: <password>`
 *  3. Header `Authorization: Bearer <password>` or `Bearer <session_token>`
 */
export async function verifyAdminRequest(req: Request): Promise<boolean> {
  const expectedPassword = getExpectedAdminPassword();
  if (!expectedPassword) return false;
  const expectedToken = await computeSessionToken(expectedPassword);

  // 1. Check custom password header
  const customPass = req.headers.get("x-admin-password");
  if (customPass && customPass === expectedPassword) {
    return true;
  }

  // 2. Check Authorization header
  const authHeader = req.headers.get("authorization");
  if (authHeader && authHeader.startsWith("Bearer ")) {
    const bearer = authHeader.slice(7).trim();
    if (bearer === expectedPassword || bearer === expectedToken) {
      return true;
    }
  }

  // 3. Check Cookie
  const cookieHeader = req.headers.get("cookie") || "";
  const cookies = parseCookies(cookieHeader);
  const sessionToken = cookies[ADMIN_COOKIE_NAME];
  if (sessionToken && sessionToken === expectedToken) {
    return true;
  }

  return false;
}

export function parseCookies(cookieHeader: string): Record<string, string> {
  const list: Record<string, string> = {};
  if (!cookieHeader) return list;

  cookieHeader.split(";").forEach((cookie) => {
    const parts = cookie.split("=");
    const name = parts[0]?.trim();
    if (name) {
      list[name] = decodeURIComponent(parts.slice(1).join("=").trim());
    }
  });

  return list;
}
