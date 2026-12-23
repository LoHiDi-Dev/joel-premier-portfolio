export const ANALYTICS_EVENT_NAMES = [
  "portfolio_view",
  "case_study_open",
  "case_study_engaged",
  "case_study_complete",
  "resume_view",
  "resume_download_click",
  "contact_click",
  "email_click",
  "phone_click",
  "linkedin_click",
  "campaign_landing",
] as const;

export type AnalyticsEventName = (typeof ANALYTICS_EVENT_NAMES)[number];

export type DeviceCategory = "mobile" | "tablet" | "desktop" | "unknown";
export type TrafficSourceCategory =
  | "campaign"
  | "referrer"
  | "organic"
  | "direct"
  | "other";

export interface AnalyticsEventProperties {
  pageId?: string;
  caseStudySlug?: string;
  placement?: string;
  campaignId?: string;
  trafficSource?: TrafficSourceCategory;
  deviceCategory?: DeviceCategory;
}

export const CAMPAIGN_COOKIE = "jp_campaign";
export const CAMPAIGN_QUERY_PARAM = "ref";

export const CASE_STUDY_SLUGS = [
  "jillamy",
  "ulta-beauty",
  "tractor-supply-co",
  "aetna",
  "american-airlines",
] as const;

export type CaseStudySlug = (typeof CASE_STUDY_SLUGS)[number];

export const CAMPAIGN_DESTINATIONS = [
  { path: "/", label: "Homepage" },
  { path: "/work", label: "Work overview" },
  { path: "/work/jillamy", label: "Jillamy case study" },
  { path: "/work/ulta-beauty", label: "Ulta Beauty case study" },
  { path: "/work/tractor-supply-co", label: "Tractor Supply case study" },
  { path: "/work/aetna", label: "Aetna case study" },
  { path: "/work/american-airlines", label: "American Airlines case study" },
  { path: "/resume", label: "Online résumé" },
  { path: "/contact", label: "Contact page" },
] as const;

export const APPLICATION_SOURCES = [
  "Company careers site",
  "Recruiter outreach",
  "LinkedIn Easy Apply",
  "Referral",
  "Direct outreach",
  "Other",
] as const;

const EVENT_NAME_SET = new Set<string>(ANALYTICS_EVENT_NAMES);
const SLUG_SET = new Set<string>(CASE_STUDY_SLUGS);

export function isAnalyticsEventName(value: string): value is AnalyticsEventName {
  return EVENT_NAME_SET.has(value);
}

export function sanitizeCampaignId(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  if (!/^[a-z0-9]{8,32}$/.test(trimmed)) return undefined;
  return trimmed;
}

export function sanitizeEventProperties(
  input: AnalyticsEventProperties | undefined,
): AnalyticsEventProperties {
  if (!input) return {};
  const pageId =
    typeof input.pageId === "string" && input.pageId.length <= 120
      ? input.pageId.replace(/[^a-zA-Z0-9/_-]/g, "").slice(0, 80)
      : undefined;
  const caseStudySlug =
    typeof input.caseStudySlug === "string" && SLUG_SET.has(input.caseStudySlug)
      ? input.caseStudySlug
      : undefined;
  const placement =
    typeof input.placement === "string" && input.placement.length <= 64
      ? input.placement.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48)
      : undefined;
  const campaignId = sanitizeCampaignId(input.campaignId);
  const trafficSource = input.trafficSource;
  const deviceCategory = input.deviceCategory;

  return {
    ...(pageId ? { pageId } : {}),
    ...(caseStudySlug ? { caseStudySlug } : {}),
    ...(placement ? { placement } : {}),
    ...(campaignId ? { campaignId } : {}),
    ...(trafficSource ? { trafficSource } : {}),
    ...(deviceCategory ? { deviceCategory } : {}),
  };
}

export function classifyTrafficSource(input: {
  campaignId?: string;
  referrerHost?: string;
}): TrafficSourceCategory {
  if (input.campaignId) return "campaign";
  const host = input.referrerHost?.toLowerCase() ?? "";
  if (!host) return "direct";
  if (
    host.includes("google.") ||
    host.includes("bing.") ||
    host.includes("duckduckgo.") ||
    host.includes("yahoo.")
  ) {
    return "organic";
  }
  if (host.includes("vercel.app") || host.includes("localhost")) return "other";
  return "referrer";
}

export function deviceCategoryFromUserAgent(ua: string | undefined): DeviceCategory {
  if (!ua) return "unknown";
  if (/iPad|Tablet/i.test(ua)) return "tablet";
  if (/Mobi|Android/i.test(ua)) return "mobile";
  return "desktop";
}
