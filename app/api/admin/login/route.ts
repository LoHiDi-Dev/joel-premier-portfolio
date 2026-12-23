import { NextResponse } from "next/server";
import {
  createAdminSession,
  isAuthConfigured,
  sessionCookieOptions,
  verifyAdminCredentials,
} from "@/lib/auth/session";
import { assertSameOrigin } from "@/lib/auth/guard";
import { hashKey, rateLimit } from "@/lib/analytics/rate-limit";

export async function POST(request: Request) {
  if (!assertSameOrigin(request)) {
    return NextResponse.json({ error: "Invalid origin." }, { status: 403 });
  }
  if (!isAuthConfigured()) {
    return NextResponse.json(
      { error: "Administrative access is not configured." },
      { status: 503 },
    );
  }

  const forwarded = request.headers.get("x-forwarded-for") ?? "unknown";
  const key = hashKey(forwarded.split(",")[0]?.trim() ?? "unknown");
  if (!rateLimit(`admin-login:${key}`, 8, 15 * 60_000)) {
    return NextResponse.json({ error: "Too many login attempts." }, { status: 429 });
  }

  const body = (await request.json()) as { email?: string; password?: string };
  const email = body.email ?? "";
  const password = body.password ?? "";
  if (!verifyAdminCredentials(email, password)) {
    return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
  }

  const token = await createAdminSession(email.trim().toLowerCase());
  const response = NextResponse.json({ ok: true });
  const cookie = sessionCookieOptions(token);
  response.cookies.set(cookie);
  return response;
}
