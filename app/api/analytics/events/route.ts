import { NextResponse } from "next/server";
import {
  isAnalyticsEventName,
  sanitizeEventProperties,
} from "@/lib/analytics/events";
import { ingestAnalyticsEvent } from "@/lib/analytics/ingest";
import { hashKey, rateLimit } from "@/lib/analytics/rate-limit";

export async function POST(request: Request) {
  try {
    const forwarded = request.headers.get("x-forwarded-for") ?? "unknown";
    const key = hashKey(forwarded.split(",")[0]?.trim() ?? "unknown");
    if (!rateLimit(`events:${key}`, 40, 60_000)) {
      return NextResponse.json({ error: "Too many requests." }, { status: 429 });
    }

    const body = (await request.json()) as {
      name?: string;
      properties?: Record<string, unknown>;
    };

    if (!body.name || !isAnalyticsEventName(body.name)) {
      return NextResponse.json({ error: "Invalid event." }, { status: 400 });
    }

    const properties = sanitizeEventProperties({
      pageId: typeof body.properties?.pageId === "string" ? body.properties.pageId : undefined,
      caseStudySlug:
        typeof body.properties?.caseStudySlug === "string"
          ? body.properties.caseStudySlug
          : undefined,
      placement:
        typeof body.properties?.placement === "string" ? body.properties.placement : undefined,
      campaignId:
        typeof body.properties?.campaignId === "string" ? body.properties.campaignId : undefined,
      trafficSource:
        body.properties?.trafficSource === "campaign" ||
        body.properties?.trafficSource === "referrer" ||
        body.properties?.trafficSource === "organic" ||
        body.properties?.trafficSource === "direct" ||
        body.properties?.trafficSource === "other"
          ? body.properties.trafficSource
          : undefined,
      deviceCategory:
        body.properties?.deviceCategory === "mobile" ||
        body.properties?.deviceCategory === "tablet" ||
        body.properties?.deviceCategory === "desktop" ||
        body.properties?.deviceCategory === "unknown"
          ? body.properties.deviceCategory
          : undefined,
    });

    const referrer = request.headers.get("referer");
    let referrerHost: string | undefined;
    try {
      referrerHost = referrer ? new URL(referrer).host : undefined;
    } catch {
      referrerHost = undefined;
    }

    const result = await ingestAnalyticsEvent({
      name: body.name,
      properties,
      referrerHost,
    });

    return NextResponse.json({ ok: true, ...result });
  } catch {
    return NextResponse.json({ ok: false }, { status: 204 });
  }
}
