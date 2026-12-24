import { CTA, IDENTITY } from "@/lib/professional";

export type RecruitmentPage = "home" | "work" | "about" | "contact" | "resume";

export type RecruitmentAction =
  | { kind: "internal"; label: string; href: string }
  | { kind: "mailto"; label: string; href: string }
  | { kind: "resume"; label: string; placement: string };

export interface RecruitmentCtaConfig {
  heading: string;
  supportingCopy: string;
  primary: RecruitmentAction;
  secondary: RecruitmentAction;
}

export const RECRUITMENT_CTA: Record<RecruitmentPage, RecruitmentCtaConfig> = {
  home: {
    heading: "Let's design better digital experiences",
    supportingCopy:
      "Open to product design, UX strategy, and design leadership opportunities that turn complex challenges into better products.",
    primary: { kind: "internal", label: CTA.getInTouch, href: "/contact" },
    secondary: { kind: "resume", label: CTA.downloadResume, placement: "home-cta" },
  },
  work: {
    heading: "Let's turn complex challenges into better products",
    supportingCopy:
      "Bring strategic thinking, thoughtful design, and technical expertise to your next product initiative.",
    primary: { kind: "internal", label: CTA.getInTouch, href: "/contact" },
    secondary: { kind: "resume", label: CTA.downloadResume, placement: "work-cta" },
  },
  about: {
    heading: "Let's create something meaningful together",
    supportingCopy:
      "I'm open to opportunities and collaborations that bring together people, strategy, design, and technology.",
    primary: { kind: "internal", label: CTA.getInTouch, href: "/contact" },
    secondary: { kind: "resume", label: CTA.downloadResume, placement: "about-cta" },
  },
  contact: {
    heading: "Let's start a conversation",
    supportingCopy:
      "Whether you're hiring, building a new product, or exploring a consulting engagement, I'd love to hear from you.",
    primary: { kind: "mailto", label: "Email Me", href: IDENTITY.emailHref },
    secondary: { kind: "resume", label: CTA.downloadResume, placement: "contact" },
  },
  resume: {
    heading: "Let's put experience into action",
    supportingCopy:
      "Explore how my background in product design, strategy, and technology can contribute to your team's next chapter.",
    primary: { kind: "internal", label: CTA.getInTouch, href: "/contact" },
    secondary: { kind: "internal", label: CTA.exploreWork, href: "/work" },
  },
};
