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

export interface AnalyticsEventProperties {
  pageId?: string;
  caseStudySlug?: string;
  placement?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
  deviceCategory?: DeviceCategory;
}

export const CASE_STUDY_SLUGS = [
  "jillamy",
  "ulta-beauty",
  "tractor-supply-co",
  "aetna",
  "american-airlines",
] as const;

export type CaseStudySlug = (typeof CASE_STUDY_SLUGS)[number];

const SLUG_SET = new Set<string>(CASE_STUDY_SLUGS);
const UTM_PATTERN = /^[a-zA-Z0-9._~-]{1,80}$/;

function sanitizeToken(value: unknown, max = 80): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim().slice(0, max);
  if (!trimmed || !UTM_PATTERN.test(trimmed)) return undefined;
  return trimmed;
}

export function sanitizeUtmValue(value: unknown): string | undefined {
  return sanitizeToken(value);
}

export function readUtmFromSearchParams(
  searchParams: URLSearchParams | { get(name: string): string | null },
): Pick<
  AnalyticsEventProperties,
  "utmSource" | "utmMedium" | "utmCampaign" | "utmContent" | "utmTerm"
> {
  return {
    utmSource: sanitizeUtmValue(searchParams.get("utm_source")),
    utmMedium: sanitizeUtmValue(searchParams.get("utm_medium")),
    utmCampaign: sanitizeUtmValue(searchParams.get("utm_campaign")),
    utmContent: sanitizeUtmValue(searchParams.get("utm_content")),
    utmTerm: sanitizeUtmValue(searchParams.get("utm_term")),
  };
}

export function hasUtmAttribution(
  properties: Pick<
    AnalyticsEventProperties,
    "utmSource" | "utmMedium" | "utmCampaign" | "utmContent" | "utmTerm"
  >,
): boolean {
  return Boolean(
    properties.utmSource ||
      properties.utmMedium ||
      properties.utmCampaign ||
      properties.utmContent ||
      properties.utmTerm,
  );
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

  return {
    ...(pageId ? { pageId } : {}),
    ...(caseStudySlug ? { caseStudySlug } : {}),
    ...(placement ? { placement } : {}),
    ...(sanitizeUtmValue(input.utmSource) ? { utmSource: sanitizeUtmValue(input.utmSource) } : {}),
    ...(sanitizeUtmValue(input.utmMedium) ? { utmMedium: sanitizeUtmValue(input.utmMedium) } : {}),
    ...(sanitizeUtmValue(input.utmCampaign)
      ? { utmCampaign: sanitizeUtmValue(input.utmCampaign) }
      : {}),
    ...(sanitizeUtmValue(input.utmContent) ? { utmContent: sanitizeUtmValue(input.utmContent) } : {}),
    ...(sanitizeUtmValue(input.utmTerm) ? { utmTerm: sanitizeUtmValue(input.utmTerm) } : {}),
    ...(input.deviceCategory ? { deviceCategory: input.deviceCategory } : {}),
  };
}
