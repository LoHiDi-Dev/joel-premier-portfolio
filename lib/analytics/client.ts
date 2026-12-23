"use client";

import { track } from "@vercel/analytics";
import {
  type AnalyticsEventName,
  type AnalyticsEventProperties,
  readUtmFromSearchParams,
  sanitizeEventProperties,
} from "@/lib/analytics/events";

function deviceCategory(): AnalyticsEventProperties["deviceCategory"] {
  if (typeof window === "undefined") return "unknown";
  const width = window.innerWidth;
  if (width < 768) return "mobile";
  if (width < 1024) return "tablet";
  return "desktop";
}

const fired = new Set<string>();

export function getUtmFromClient(): ReturnType<typeof readUtmFromSearchParams> {
  if (typeof window === "undefined") return {};
  return readUtmFromSearchParams(new URLSearchParams(window.location.search));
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

  const utm = getUtmFromClient();
  const payload = sanitizeEventProperties({
    ...utm,
    ...properties,
    deviceCategory: properties.deviceCategory ?? deviceCategory(),
  });

  try {
    track(name, payload as Record<string, string>);
  } catch {
    // Analytics must never interrupt the public experience.
  }
}
