import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { timingSafeEqual } from "crypto";
import { ADMIN_SESSION_COOKIE } from "@/lib/auth/constants";

export { ADMIN_SESSION_COOKIE };
const SESSION_MAX_AGE = 60 * 60 * 8;

function getSecret(): Uint8Array {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("AUTH_SECRET must be set to a string of at least 32 characters.");
  }
  return new TextEncoder().encode(secret);
}

export function isAuthConfigured(): boolean {
  return Boolean(
    process.env.AUTH_SECRET &&
      process.env.AUTH_SECRET.length >= 32 &&
      process.env.ADMIN_ALLOWED_EMAIL &&
      process.env.ADMIN_PASSWORD,
  );
}

function safeEqual(a: string, b: string): boolean {
  const aBuf = Buffer.from(a);
  const bBuf = Buffer.from(b);
  if (aBuf.length !== bBuf.length) {
    const padded = Buffer.alloc(aBuf.length);
    bBuf.copy(padded);
    timingSafeEqual(aBuf, padded);
    return false;
  }
  return timingSafeEqual(aBuf, bBuf);
}

export function verifyAdminCredentials(email: string, password: string): boolean {
  const allowed = process.env.ADMIN_ALLOWED_EMAIL ?? "";
  const expectedPassword = process.env.ADMIN_PASSWORD ?? "";
  if (!allowed || !expectedPassword) return false;
  return (
    safeEqual(email.trim().toLowerCase(), allowed.trim().toLowerCase()) &&
    safeEqual(password, expectedPassword)
  );
}

export async function createAdminSession(email: string): Promise<string> {
  return new SignJWT({ email, role: "owner" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE}s`)
    .sign(getSecret());
}

export async function readAdminSession(): Promise<{ email: string } | null> {
  // Always read cookies so admin pages cannot be statically prerendered as
  // "not configured" during a build that has no runtime secrets.
  const store = await cookies();
  if (!isAuthConfigured()) return null;
  const token = store.get(ADMIN_SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getSecret());
    if (typeof payload.email !== "string") return null;
    const allowed = process.env.ADMIN_ALLOWED_EMAIL?.trim().toLowerCase();
    if (payload.email.toLowerCase() !== allowed) return null;
    return { email: payload.email };
  } catch {
    return null;
  }
}

export async function setAdminSessionCookie(token: string): Promise<void> {
  const store = await cookies();
  store.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

export async function clearAdminSessionCookie(): Promise<void> {
  const store = await cookies();
  store.delete(ADMIN_SESSION_COOKIE);
}

export function sessionCookieOptions(token: string) {
  return {
    name: ADMIN_SESSION_COOKIE,
    value: token,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: SESSION_MAX_AGE,
  };
}
