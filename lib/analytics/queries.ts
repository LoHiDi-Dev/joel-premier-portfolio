import { getPrisma, isDatabaseConfigured } from "@/lib/db/prisma";
import { CASE_STUDY_SLUGS } from "@/lib/analytics/events";

export type DateRangePreset = "today" | "7d" | "30d" | "90d" | "custom";

export interface DateRange {
  start: Date;
  end: Date;
}

export function rangeFromPreset(
  preset: DateRangePreset,
  customStart?: string,
  customEnd?: string,
  timeZone = "America/Chicago",
): DateRange {
  const now = new Date();
  const end = now;
  if (preset === "custom" && customStart && customEnd) {
    return {
      start: new Date(`${customStart}T00:00:00.000Z`),
      end: new Date(`${customEnd}T23:59:59.999Z`),
    };
  }
  const start = new Date(now);
  if (preset === "today") {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(now);
    const year = parts.find((part) => part.type === "year")?.value;
    const month = parts.find((part) => part.type === "month")?.value;
    const day = parts.find((part) => part.type === "day")?.value;
    return {
      start: new Date(`${year}-${month}-${day}T00:00:00.000Z`),
      end,
    };
  }
  const days = preset === "7d" ? 7 : preset === "90d" ? 90 : 30;
  start.setUTCDate(start.getUTCDate() - (days - 1));
  start.setUTCHours(0, 0, 0, 0);
  return { start, end };
}

export async function getDashboardSnapshot(range: DateRange) {
  if (!isDatabaseConfigured()) {
    return { configured: false as const, range };
  }
  const prisma = getPrisma();
  if (!prisma) return { configured: false as const, range };

  const events = await prisma.analyticsEvent.findMany({
    where: { occurredAt: { gte: range.start, lte: range.end } },
    select: {
      name: true,
      occurredAt: true,
      pageId: true,
      caseStudySlug: true,
      campaignId: true,
      trafficSource: true,
      deviceCategory: true,
    },
  });

  const count = (name: string) => events.filter((event) => event.name === name).length;
  const visits = events.filter((event) =>
    ["portfolio_view", "campaign_landing", "case_study_open", "resume_view"].includes(event.name),
  ).length;

  const byDay = new Map<string, number>();
  for (const event of events) {
    const day = event.occurredAt.toISOString().slice(0, 10);
    byDay.set(day, (byDay.get(day) ?? 0) + 1);
  }

  const traffic = {
    campaign: events.filter((event) => event.trafficSource === "campaign").length,
    referrer: events.filter((event) => event.trafficSource === "referrer").length,
    organic: events.filter((event) => event.trafficSource === "organic").length,
    direct: events.filter((event) => event.trafficSource === "direct").length,
    other: events.filter((event) => event.trafficSource === "other").length,
  };

  const devices = {
    mobile: events.filter((event) => event.deviceCategory === "mobile").length,
    tablet: events.filter((event) => event.deviceCategory === "tablet").length,
    desktop: events.filter((event) => event.deviceCategory === "desktop").length,
    unknown: events.filter((event) => event.deviceCategory === "unknown").length,
  };

  const landingPages = Object.entries(
    events.reduce<Record<string, number>>((acc, event) => {
      if (!event.pageId) return acc;
      acc[event.pageId] = (acc[event.pageId] ?? 0) + 1;
      return acc;
    }, {}),
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12);

  const caseStudies = CASE_STUDY_SLUGS.map((slug) => ({
    slug,
    views: events.filter((event) => event.caseStudySlug === slug && event.name === "case_study_open").length,
    engaged: events.filter((event) => event.caseStudySlug === slug && event.name === "case_study_engaged").length,
    complete: events.filter((event) => event.caseStudySlug === slug && event.name === "case_study_complete").length,
    resumeClicks: events.filter(
      (event) => event.caseStudySlug === slug && event.name === "resume_download_click",
    ).length,
    contactClicks: events.filter(
      (event) =>
        event.caseStudySlug === slug &&
        (event.name === "contact_click" || event.name === "email_click"),
    ).length,
  }));

  const campaigns = await prisma.campaign.findMany({
    orderBy: { updatedAt: "desc" },
    include: { metrics: true },
  });

  const campaignRows = campaigns.map((campaign) => {
    const metrics = campaign.metrics.filter(
      (metric) => metric.date >= range.start && metric.date <= range.end,
    );
    const attributed = events.filter((event) => event.campaignId === campaign.id);
    const last = attributed
      .map((event) => event.occurredAt)
      .sort((a, b) => b.getTime() - a.getTime())[0];
    const visitsCount = metrics.reduce((sum, metric) => sum + metric.visits, 0);
    const resumeClicks = metrics.reduce((sum, metric) => sum + metric.resumeDownloadClicks, 0);
    const contactClicks = metrics.reduce((sum, metric) => sum + metric.contactClicks, 0);
    return {
      id: campaign.id,
      companyName: campaign.companyName,
      position: campaign.position,
      source: campaign.source,
      applicationDate: campaign.applicationDate.toISOString(),
      destinationPath: campaign.destinationPath,
      status: campaign.status,
      visits: visitsCount,
      caseStudyViews: metrics.reduce((sum, metric) => sum + metric.caseStudyViews, 0),
      caseStudyEngaged: metrics.reduce((sum, metric) => sum + metric.caseStudyEngaged, 0),
      resumeViews: metrics.reduce((sum, metric) => sum + metric.resumeViews, 0),
      resumeDownloadClicks: resumeClicks,
      contactClicks,
      lastActivity: last?.toISOString() ?? null,
      conversionRate: visitsCount ? Number((((resumeClicks + contactClicks) / visitsCount) * 100).toFixed(1)) : 0,
    };
  });

  return {
    configured: true as const,
    range,
    kpis: {
      totalEvents: events.length,
      visits,
      pageViews: events.length,
      caseStudyViews: count("case_study_open"),
      engagedCaseStudies: count("case_study_engaged"),
      resumeViews: count("resume_view"),
      resumeDownloadClicks: count("resume_download_click"),
      contactClicks: count("contact_click") + count("email_click") + count("phone_click"),
      campaignAttributedVisits: events.filter((event) => Boolean(event.campaignId)).length,
    },
    trend: [...byDay.entries()].sort(([a], [b]) => a.localeCompare(b)),
    traffic,
    devices,
    landingPages,
    caseStudies,
    campaigns: campaignRows,
    funnel: {
      landing: count("portfolio_view") + count("campaign_landing"),
      caseStudy: count("case_study_engaged"),
      resumeView: count("resume_view"),
      resumeDownload: count("resume_download_click"),
      contact: count("contact_click") + count("email_click") + count("phone_click"),
    },
  };
}
