import { createHash } from "crypto";
import { getPrisma, isDatabaseConfigured } from "@/lib/db/prisma";
import {
  type AnalyticsEventName,
  type AnalyticsEventProperties,
  classifyTrafficSource,
} from "@/lib/analytics/events";

function utcDay(date = new Date()): Date {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
}

function dedupeKey(name: string, properties: AnalyticsEventProperties, salt: string): string {
  return createHash("sha256")
    .update(
      JSON.stringify({
        name,
        pageId: properties.pageId ?? "",
        caseStudySlug: properties.caseStudySlug ?? "",
        placement: properties.placement ?? "",
        campaignId: properties.campaignId ?? "",
        salt,
      }),
    )
    .digest("hex");
}

export async function ingestAnalyticsEvent(input: {
  name: AnalyticsEventName;
  properties: AnalyticsEventProperties;
  referrerHost?: string;
}): Promise<{ stored: boolean; duplicate: boolean; configured: boolean }> {
  if (process.env.ANALYTICS_DISABLED === "1" || !isDatabaseConfigured()) {
    return { stored: false, duplicate: false, configured: isDatabaseConfigured() };
  }

  const prisma = getPrisma();
  if (!prisma) {
    return { stored: false, duplicate: false, configured: false };
  }

  const trafficSource =
    input.properties.trafficSource ??
    classifyTrafficSource({
      campaignId: input.properties.campaignId,
      referrerHost: input.referrerHost,
    });

  const salt = String(Math.floor(Date.now() / 30_000));
  const key = dedupeKey(input.name, input.properties, salt);

  try {
    await prisma.analyticsEvent.create({
      data: {
        name: input.name,
        pageId: input.properties.pageId,
        caseStudySlug: input.properties.caseStudySlug,
        placement: input.properties.placement,
        campaignId: input.properties.campaignId,
        trafficSource,
        deviceCategory: input.properties.deviceCategory,
        dedupeKey: key,
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (message.includes("Unique constraint") || message.includes("dedupeKey")) {
      return { stored: false, duplicate: true, configured: true };
    }
    throw error;
  }

  const day = utcDay();
  if (input.properties.pageId) {
    await prisma.dailyPageMetric.upsert({
      where: {
        date_pageId: { date: day, pageId: input.properties.pageId },
      },
      create: { date: day, pageId: input.properties.pageId, views: 1 },
      update: { views: { increment: 1 } },
    });
  }

  if (input.properties.campaignId) {
    const existing = await prisma.campaign.findUnique({
      where: { id: input.properties.campaignId },
      select: { id: true },
    });
    if (existing) {
      const increment: Record<string, { increment: number }> = {};
      if (input.name === "campaign_landing" || input.name === "portfolio_view") {
        increment.visits = { increment: 1 };
      }
      if (input.name === "case_study_open") increment.caseStudyViews = { increment: 1 };
      if (input.name === "case_study_engaged") increment.caseStudyEngaged = { increment: 1 };
      if (input.name === "resume_view") increment.resumeViews = { increment: 1 };
      if (input.name === "resume_download_click") {
        increment.resumeDownloadClicks = { increment: 1 };
      }
      if (
        input.name === "contact_click" ||
        input.name === "email_click" ||
        input.name === "phone_click"
      ) {
        increment.contactClicks = { increment: 1 };
      }

      if (Object.keys(increment).length > 0) {
        await prisma.dailyCampaignMetric.upsert({
          where: {
            date_campaignId: {
              date: day,
              campaignId: input.properties.campaignId,
            },
          },
          create: {
            date: day,
            campaignId: input.properties.campaignId,
            visits: increment.visits ? 1 : 0,
            caseStudyViews: increment.caseStudyViews ? 1 : 0,
            caseStudyEngaged: increment.caseStudyEngaged ? 1 : 0,
            resumeViews: increment.resumeViews ? 1 : 0,
            resumeDownloadClicks: increment.resumeDownloadClicks ? 1 : 0,
            contactClicks: increment.contactClicks ? 1 : 0,
          },
          update: increment,
        });
      }
    }
  }

  return { stored: true, duplicate: false, configured: true };
}
