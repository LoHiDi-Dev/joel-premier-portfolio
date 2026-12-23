import { NextResponse } from "next/server";
import { isAuthConfigured, readAdminSession } from "@/lib/auth/session";

export async function requireAdmin() {
  if (!isAuthConfigured()) {
    return {
      session: null,
      error: NextResponse.json(
        { error: "Administrative access is not configured." },
        { status: 503 },
      ),
    };
  }
  const session = await readAdminSession();
  if (!session) {
    return {
      session: null,
      error: NextResponse.json({ error: "Unauthorized." }, { status: 401 }),
    };
  }
  return { session, error: null };
}

export function assertSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) {
    const fetchSite = request.headers.get("sec-fetch-site");
    return fetchSite === "same-origin" || fetchSite === "none" || fetchSite === null;
  }
  try {
    const requestHost = new URL(request.url).host;
    return new URL(origin).host === requestHost;
  } catch {
    return false;
  }
}
