/** Shared types for the case study page system. Uses Ulta as the design reference. */

import type { CSSProperties } from "react";

export interface ScreenshotConfig {
  src: string;
  alt: string;
  caption: string;
  label: string;
  aspectClass?: string;
  treatment?: "neutral" | "before" | "after" | "support";
  captionNowrap?: boolean;
  /** When true, caption spans full width of image instead of max-w-[36rem] */
  captionFullWidth?: boolean;
  badgeLabel?: string;
  imageClassName?: string;
  imageStyle?: CSSProperties;
}

export interface EvidenceChapter {
  label: string;
  title: string;
  paragraphs: string[];
  visuals: ScreenshotConfig[];
}

export interface EditorialInlineLink {
  phrase: string;
  href: string;
}

export interface EditorialSectionContent {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  /** First matching phrase in the section body becomes an external inline link. */
  inlineLink?: EditorialInlineLink;
}

export interface SplitNarrativeContent {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  image: ScreenshotConfig;
}

export interface CardGridItem {
  title: string;
  description: string;
}

export interface AuditTile {
  src: string;
  alt: string;
  label: string;
}

export interface AuditSectionContent {
  intro: EditorialSectionContent;
  attribution?: string;
  tiles: AuditTile[];
}

export interface CaseStudyPageConfig {
  /** Layout variant: default (Ulta/Aetna) or audit-led (Tractor Supply) */
  layoutVariant?: "default" | "audit-led";
  heroTitle?: string;
  heroSubtitle?: string;
  heroSupportingLine?: string;
  heroEyebrow?: string;
  /** Optional case-study specialization that does not change résumé or listing copy. */
  heroSpecialization?: string;
  /** When true, render the role without a redundant ROLE prefix. */
  heroHideRolePrefix?: boolean;
  heroMetaRow?: Array<{ label: string; value: string }>;
  metaCards?: Array<{
    label: string;
    value: string;
  }>;
  overview: EditorialSectionContent & {
    wideContent?: boolean;
    relaxedHeadingGap?: boolean;
    compactGrid?: boolean;
    editorialMeasure?: boolean;
    image?: ScreenshotConfig;
  };
  challenge: EditorialSectionContent & { wideContent?: boolean; compactGrid?: boolean; editorialMeasure?: boolean; relaxedBodyMeasure?: boolean; compactBodyMeasure?: boolean; wideBodyMeasure?: boolean };
  approach?: SplitNarrativeContent | (EditorialSectionContent & {
    bullets?: string[];
    image?: ScreenshotConfig;
    /** When present, the approach image opens a lightbox gallery with these visuals */
    lightboxVisuals?: ScreenshotConfig[];
  });
  /** Audit-led layout: compact 2x2 grid of audit findings */
  auditSection?: AuditSectionContent;
  /** Audit-led layout: intro before redesign sections */
  designResponseIntro?: EditorialSectionContent;
  /** Audit-led layout: process/approach section after evidence */
  processApproach?: EditorialSectionContent & { bullets?: string[] };
  /** Flexible evidence chapters; omit if no visual proof */
  evidenceChapters?: EvidenceChapter[];
  /** Section header for evidence chapters */
  evidenceSection?: { eyebrow: string; title: string; paragraphs?: string[] };
  /** Design-to-production bridge (e.g. greenfield build stories) */
  designToProduction?: EditorialSectionContent & {
    capabilityGroups?: Array<{ label: string; items: string[] }>;
    liveProductCta?: { label: string; href: string };
  };
  /** Key design areas or decisions as cards */
  designAreas?: {
    eyebrow: string;
    title: string;
    items: CardGridItem[];
    numbered?: boolean;
  };
  outcomes?: EditorialSectionContent & { editorialMeasure?: boolean };
  outcomeCards?: {
    eyebrow: string;
    title: string;
    items: CardGridItem[];
    numbered?: boolean;
  };
  reflection?: EditorialSectionContent & { editorialMeasure?: boolean; relaxedBodyMeasure?: boolean; wideBodyMeasure?: boolean };
  /** Inline Back to Top control before the next-case-study endcap. */
  showInlineBackToTop?: boolean;
  /** Optional next-case-study supporting copy that does not change the destination project. */
  nextCaseStudySummary?: string;
}
