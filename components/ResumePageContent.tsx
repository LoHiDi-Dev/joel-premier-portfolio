"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  BODY_CLASS,
  CARD_TITLE_CLASS,
  CONTENT_MAX_EDITORIAL,
  HEADING_MAX_EDITORIAL,
  LABEL_CLASS,
  SECTION_HEADING_CLASS,
} from "@/components/case-study/constants";
import { ResumeDownloadLink } from "@/components/ResumeDownloadLink";
import { ResumeExperienceList } from "@/components/ResumeExperienceList";
import {
  CORE_COMPETENCIES,
  EDUCATION,
  IDENTITY,
  RESUME_PDF_URL,
} from "@/lib/resume-data";
import { CTA } from "@/lib/professional";
import { CTA_ARROW_CLASS, CTA_BUTTON_CLASS } from "@/lib/cta-styles";
import { fadeUpVariants, staggerContainerVariants } from "@/lib/motion";

const CONTACT_LINK_CLASS =
  "font-medium text-[#171717] underline underline-offset-2 decoration-[#525252]/40 transition-colors hover:text-[#404040] hover:decoration-[#171717] focus:text-[#404040] focus:outline-none focus:ring-2 focus:ring-[#171717] focus:ring-offset-2";

const RESUME_SPECIALIZATIONS =
  "UX Strategy · Enterprise SaaS · Digital Products · E-commerce";

const SUMMARY_HEADING = "Connecting strategy, design, and technology.";

const SUMMARY_PARAGRAPHS = [
  "Senior Product Designer with a multidisciplinary background in enterprise SaaS, digital commerce, healthcare, and travel.",
  "I specialize in transforming complex business challenges into intuitive, accessible, and scalable digital products. My approach combines product strategy, behavioral insights, systems thinking, visual craft, and technical fluency to shape experiences from discovery through implementation.",
  "I work closely with product, engineering, and business teams to align user needs with business objectives and deliver solutions that work in the real world.",
] as const;

const COMPETENCY_DESCRIPTIONS: Record<(typeof CORE_COMPETENCIES)[number]["label"], string> = {
  "Product Design & UX Strategy":
    "End-to-end product design, product discovery, UX strategy, information architecture, interaction design, journey mapping, prototyping, and usability testing.",
  "Digital Commerce & Growth":
    "E-commerce strategy, product discovery, PLP/PDP, search, personalization, recommendations, loyalty, checkout, conversion optimization, and experimentation.",
  "Enterprise SaaS, Mobile & Accessibility":
    "B2B/B2C platforms, complex workflows, role-based access control, dashboards, responsive design, mobile-first design, design systems, component libraries, design tokens, and WCAG accessibility.",
  "AI, Design Tools & Technical Fluency":
    "Figma, FigJam, Miro, Jira, Confluence, Notion, AI-assisted product design, AI-powered prototyping, AI-assisted software development, design-to-code workflows, HTML/CSS, React, TypeScript, and Tailwind CSS.",
};

export function ResumePageContent() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <>
      <section
        className="px-3 pt-12 pb-10 sm:px-6 sm:pt-20 sm:pb-14 md:px-16 md:pt-24 md:pb-20"
        aria-labelledby="resume-heading"
      >
        <div className="mx-auto max-w-[1280px]">
          <motion.div
            className="max-w-[60rem]"
            initial={false}
            animate="visible"
            variants={staggerContainerVariants(0.08)}
          >
            <motion.p
              className={LABEL_CLASS}
              variants={fadeUpVariants(reducedMotion, 10)}
            >
              {IDENTITY.legalName}
            </motion.p>
            <motion.h1
              id="resume-heading"
              className="mt-3 text-[32px] font-medium leading-[0.98] tracking-[-1.1px] text-[#171717] sm:text-[44px] md:text-[64px] md:tracking-[-1.6px]"
              variants={fadeUpVariants(reducedMotion, 16)}
            >
              Résumé
            </motion.h1>
            <motion.p
              className="mt-4 text-[18px] font-medium leading-[1.4] tracking-[-0.3px] text-[#171717] sm:mt-5 sm:text-[20px] md:text-[22px]"
              variants={fadeUpVariants(reducedMotion, 12)}
            >
              {IDENTITY.role}
            </motion.p>
            <motion.p
              className="mt-2 max-w-[46rem] text-[15px] leading-[1.6] text-[#525252] sm:text-[16px] sm:leading-[1.55] md:text-[18px] md:leading-[1.55]"
              variants={fadeUpVariants(reducedMotion, 10)}
            >
              {RESUME_SPECIALIZATIONS}
            </motion.p>
            <motion.ul
              className="mt-4 space-y-1 text-[14px] leading-[1.6] text-[#3d3d3d] sm:text-[15px]"
              variants={fadeUpVariants(reducedMotion, 10)}
            >
              <li>{IDENTITY.location}</li>
              <li>
                <a className={CONTACT_LINK_CLASS} href={IDENTITY.emailHref}>
                  {IDENTITY.email}
                </a>
                {" · "}
                <a className={CONTACT_LINK_CLASS} href={IDENTITY.phoneHref}>
                  {IDENTITY.phone}
                </a>
              </li>
            </motion.ul>
            <motion.div
              className="mt-6 flex flex-wrap gap-2 sm:gap-4"
              variants={fadeUpVariants(reducedMotion, 10)}
            >
              <ResumeDownloadLink
                placement="resume-hero"
                className={CTA_BUTTON_CLASS.primaryLight}
              >
                {CTA.downloadResume}
                <span aria-hidden="true" className={CTA_ARROW_CLASS}>
                  →
                </span>
              </ResumeDownloadLink>
              <a
                href={RESUME_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={CTA_BUTTON_CLASS.secondaryLight}
              >
                View PDF
                <span aria-hidden="true" className={CTA_ARROW_CLASS}>
                  →
                </span>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section
        className="border-t border-[#e5e5e5] bg-[#f7f6f4] px-3 pt-8 pb-10 sm:px-6 sm:pt-10 sm:pb-12 md:px-16 md:pt-12 md:pb-16"
        aria-labelledby="resume-summary-heading"
      >
        <motion.div
          className="mx-auto max-w-[1280px]"
          initial={false}
          animate="visible"
          variants={staggerContainerVariants(0.08)}
        >
          <div className="grid gap-6 md:grid-cols-[180px_minmax(0,1fr)] md:items-start md:gap-x-12">
            <motion.p className={LABEL_CLASS} variants={fadeUpVariants(reducedMotion, 10)}>
              PROFESSIONAL SUMMARY
            </motion.p>
            <motion.div
              className="mt-5 min-w-0 space-y-6 md:mt-0"
              variants={staggerContainerVariants(0.06)}
            >
              <motion.h2
                id="resume-summary-heading"
                className={`${SECTION_HEADING_CLASS} ${HEADING_MAX_EDITORIAL}`}
                variants={fadeUpVariants(reducedMotion, 16)}
              >
                {SUMMARY_HEADING}
              </motion.h2>
              <div className={`space-y-5 ${CONTENT_MAX_EDITORIAL}`}>
                {SUMMARY_PARAGRAPHS.map((paragraph) => (
                  <motion.p
                    key={paragraph}
                    className={BODY_CLASS}
                    variants={fadeUpVariants(reducedMotion, 10)}
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <section
        className="border-t border-[#e5e5e5] bg-white px-3 py-10 sm:px-6 sm:py-12 md:px-16 md:py-16"
        aria-labelledby="resume-experience-heading"
      >
        <motion.div
          className="mx-auto max-w-[1280px]"
          initial={false}
          animate="visible"
          variants={staggerContainerVariants(0.08)}
        >
          <div className="grid gap-6 md:grid-cols-[180px_minmax(0,1fr)] md:items-start md:gap-x-12">
            <div>
              <p className={LABEL_CLASS}>PROFESSIONAL EXPERIENCE</p>
              <h2 id="resume-experience-heading" className="sr-only">
                Professional Experience
              </h2>
            </div>
            <motion.div
              className={`mt-5 min-w-0 md:mt-0 ${CONTENT_MAX_EDITORIAL}`}
              variants={fadeUpVariants(reducedMotion, 10)}
            >
              <ResumeExperienceList />
            </motion.div>
          </div>
        </motion.div>
      </section>

      <section
        className="border-t border-[#e5e5e5] bg-[#f7f6f4] px-3 py-10 sm:px-6 sm:py-12 md:px-16 md:py-16"
        aria-labelledby="resume-competencies-heading"
      >
        <motion.div
          className="mx-auto max-w-[1280px]"
          initial={false}
          animate="visible"
          variants={staggerContainerVariants(0.08)}
        >
          <motion.h2
            id="resume-competencies-heading"
            className={`text-[28px] font-medium leading-[1.04] tracking-[-0.8px] text-[#171717] sm:text-[34px] md:text-[44px] md:tracking-[-1.1px] ${HEADING_MAX_EDITORIAL}`}
            variants={fadeUpVariants(reducedMotion, 16)}
          >
            Core Competencies
          </motion.h2>
          <motion.p
            className={`mt-3 max-w-[42rem] text-[15px] leading-[1.6] text-[#525252] sm:mt-4 sm:text-[16px] sm:leading-[1.55] md:text-[18px] md:leading-[1.55]`}
            variants={fadeUpVariants(reducedMotion, 10)}
          >
            A multidisciplinary skill set spanning product strategy, design, and technology.
          </motion.p>
          <div
            className="mt-8 grid grid-cols-1 gap-8 md:mt-12 md:grid-cols-2 md:gap-x-12 md:gap-y-10"
            role="list"
          >
            {CORE_COMPETENCIES.map((group) => (
              <motion.div
                key={group.label}
                role="listitem"
                className="min-w-0"
                variants={fadeUpVariants(reducedMotion, 10)}
              >
                <h3 className="text-[15px] font-medium leading-[1.18] tracking-[-0.2px] text-[#171717] sm:text-[18px] md:text-[20px]">
                  {group.label}
                </h3>
                <p className={`mt-3 ${BODY_CLASS}`}>{COMPETENCY_DESCRIPTIONS[group.label]}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <section
        className="border-t border-[#e5e5e5] bg-white px-3 py-10 sm:px-6 sm:py-12 md:px-16 md:py-16"
        aria-labelledby="resume-education-heading"
      >
        <motion.div
          className="mx-auto max-w-[1280px]"
          initial={false}
          animate="visible"
          variants={staggerContainerVariants(0.08)}
        >
          <div className="grid gap-6 md:grid-cols-[180px_minmax(0,1fr)] md:items-start md:gap-x-12">
            <div>
              <p className={LABEL_CLASS}>EDUCATION</p>
              <h2 id="resume-education-heading" className="sr-only">
                Education
              </h2>
            </div>
            <div className={`mt-5 min-w-0 md:mt-0 ${CONTENT_MAX_EDITORIAL}`}>
              {EDUCATION.map((entry, index) => (
                <motion.article
                  key={`${entry.degree}-${entry.institution}`}
                  className={index > 0 ? "mt-6 border-t border-[#e5e5e5] pt-6 sm:mt-7 sm:pt-7" : ""}
                  variants={fadeUpVariants(reducedMotion, 10)}
                >
                  <h3 className={`${CARD_TITLE_CLASS} text-[#171717]`}>{entry.degree}</h3>
                  <p className="mt-2 text-[15px] leading-[1.62] text-[#3d3d3d] md:text-[16px]">
                    {entry.institution}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </motion.div>
      </section>
    </>
  );
}
