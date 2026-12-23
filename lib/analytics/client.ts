"use client";

import { track } from "@vercel/analytics";
import {
  CAMPAIGN_COOKIE,
  type AnalyticsEventName,
  type AnalyticsEventProperties,
  sanitizeCampaignId,
  sanitizeEventProperties,
} from "@/lib/analytics/events";

function readCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${name}=`));
  return match?.split("=")[1];
}

function deviceCategory(): AnalyticsEventProperties["deviceCategory"] {
  if (typeof window === "undefined") return "unknown";
  const width = window.innerWidth;
  if (width < 768) return "mobile";
  if (width < 1024) return "tablet";
  return "desktop";
}

const fired = new Set<string>();

export function getCampaignIdFromClient(): string | undefined {
  return sanitizeCampaignId(readCookie(CAMPAIGN_COOKIE));
}

export function trackRecruitmentEvent(
  name: AnalyticsEventName,
  properties: AnalyticsEventProperties = {},
  options?: { onceKey?: string },
): void {
  if (typeof window === "undefined") return;
  if (window.navigator.webdriver) return;

  const onceKey = options?.onceKey ?? `${name}:${properties.placement ?? ""}:${properties.pageId ?? ""}`;
  if (fired.has(onceKey)) return;
  fired.add(onceKey);

  const campaignId = properties.campaignId ?? getCampaignIdFromClient();
  const payload = sanitizeEventProperties({
    ...properties,
    campaignId,
    deviceCategory: properties.deviceCategory ?? deviceCategory(),
    trafficSource: properties.trafficSource ?? (campaignId ? "campaign" : undefined),
  });

  try {
    track(name, payload as Record<string, string>);
  } catch {
    // Analytics must never interrupt the public experience.
  }

  void fetch("/api/analytics/events", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, properties: payload }),
    keepalive: true,
  }).catch(() => undefined);
}
