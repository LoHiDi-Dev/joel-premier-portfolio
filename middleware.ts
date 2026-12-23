import { NextResponse, type NextRequest } from "next/server";
import { jwtVerify } from "jose";
import { ADMIN_SESSION_COOKIE } from "@/lib/auth/constants";
import { CAMPAIGN_COOKIE, CAMPAIGN_QUERY_PARAM, sanitizeCampaignId } from "@/lib/analytics/events";

const PUBLIC_FILE = /\.(.*)$/;

function adminSecret(): Uint8Array | null {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) return null;
  return new TextEncoder().encode(secret);
}

async function hasAdminSession(request: NextRequest): Promise<boolean> {
  const secret = adminSecret();
  const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  if (!secret || !token) return false;
  try {
    const { payload } = await jwtVerify(token, secret);
    const allowed = process.env.ADMIN_ALLOWED_EMAIL?.trim().toLowerCase();
    return typeof payload.email === "string" && payload.email.toLowerCase() === allowed;
  } catch {
    return false;
  }
}

export async function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  if (PUBLIC_FILE.test(pathname) && !pathname.startsWith("/api")) {
    return NextResponse.next();
  }

  const campaignId = sanitizeCampaignId(searchParams.get(CAMPAIGN_QUERY_PARAM));
  const requestHeaders = new Headers(request.headers);
  if (campaignId) {
    requestHeaders.set("x-campaign-id", campaignId);
  }

  if (pathname.startsWith("/admin") || pathname.startsWith("/api/admin")) {
    const isLogin =
      pathname === "/admin/login" || pathname.startsWith("/api/admin/login");
    if (!isLogin) {
      const authed = await hasAdminSession(request);
      if (!authed) {
        if (pathname.startsWith("/api/")) {
          return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
        }
        const loginUrl = request.nextUrl.clone();
        loginUrl.pathname = "/admin/login";
        loginUrl.search = "";
        loginUrl.searchParams.set("next", pathname);
        return NextResponse.redirect(loginUrl);
      }
    }

    const response = NextResponse.next({ request: { headers: requestHeaders } });
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
    response.headers.set("Cache-Control", "no-store");
    if (campaignId) {
      response.cookies.set(CAMPAIGN_COOKIE, campaignId, {
        httpOnly: false,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 30,
      });
    }
    return response;
  }

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  if (campaignId) {
    response.cookies.set(CAMPAIGN_COOKIE, campaignId, {
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
  }
  if (pathname.startsWith("/api/")) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.png).*)"],
};
