"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import {
  CASE_STUDY_SLUGS,
  hasUtmAttribution,
  readUtmFromSearchParams,
} from "@/lib/analytics/events";
import { trackRecruitmentEvent } from "@/lib/analytics/client";

function pageIdFromPath(pathname: string): string {
  if (pathname === "/") return "home";
  return pathname.replace(/\/$/, "") || "home";
}

function caseStudySlugFromPath(pathname: string): string | undefined {
  const match = pathname.match(/^\/work\/([^/]+)$/);
  if (!match) return undefined;
  return CASE_STUDY_SLUGS.includes(match[1] as (typeof CASE_STUDY_SLUGS)[number])
    ? match[1]
    : undefined;
}

export function AnalyticsProvider() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const engagementTimer = useRef<number | null>(null);
  const maxScroll = useRef(0);

  useEffect(() => {
    const pageId = pageIdFromPath(pathname);
    const caseStudySlug = caseStudySlugFromPath(pathname);
    const utm = readUtmFromSearchParams(searchParams);

    if (hasUtmAttribution(utm)) {
      trackRecruitmentEvent(
        "campaign_landing",
        { pageId, placement: "url", ...utm },
        { onceKey: `campaign_landing:${utm.utmCampaign ?? utm.utmSource ?? "utm"}:${pageId}` },
      );
    }

    if (pathname === "/") {
      trackRecruitmentEvent("portfolio_view", { pageId: "home", placement: "page" }, { onceKey: "portfolio_view:home" });
    }
    if (pathname === "/resume") {
      trackRecruitmentEvent("resume_view", { pageId: "resume", placement: "page" }, { onceKey: "resume_view" });
    }
    if (caseStudySlug) {
      trackRecruitmentEvent(
        "case_study_open",
        { pageId, caseStudySlug, placement: "page" },
        { onceKey: `case_study_open:${caseStudySlug}` },
      );
    }

    maxScroll.current = 0;
    const startedAt = Date.now();
    let engaged = false;
    let completed = false;

    const markEngaged = () => {
      if (!caseStudySlug || engaged) return;
      engaged = true;
      trackRecruitmentEvent(
        "case_study_engaged",
        { pageId, caseStudySlug, placement: "scroll" },
        { onceKey: `case_study_engaged:${caseStudySlug}` },
      );
    };

    const markComplete = () => {
      if (!caseStudySlug || completed) return;
      completed = true;
      trackRecruitmentEvent(
        "case_study_complete",
        { pageId, caseStudySlug, placement: "threshold" },
        { onceKey: `case_study_complete:${caseStudySlug}` },
      );
    };

    const onScroll = () => {
      const doc = document.documentElement;
      const scrolled = window.scrollY + window.innerHeight;
      const depth = doc.scrollHeight > 0 ? scrolled / doc.scrollHeight : 0;
      maxScroll.current = Math.max(maxScroll.current, depth);
      if (depth >= 0.4) markEngaged();
      if (depth >= 0.8 && Date.now() - startedAt >= 20000) markComplete();
    };

    engagementTimer.current = window.setTimeout(() => {
      if (caseStudySlug) markEngaged();
    }, 15000);

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      if (engagementTimer.current) window.clearTimeout(engagementTimer.current);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname, searchParams]);

  return (
    <>
      <Analytics />
      <SpeedInsights />
    </>
  );
}
