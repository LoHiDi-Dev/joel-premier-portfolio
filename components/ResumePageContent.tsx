"use client";

import { motion, useReducedMotion } from "framer-motion";
import { fadeUpVariants, staggerContainerVariants } from "@/lib/motion";
import {
  BODY_CLASS,
  LABEL_CLASS,
  SECTION_HEADING_CLASS,
} from "@/components/case-study/constants";
import { ExperienceAccordion } from "@/components/ExperienceAccordion";
import { ResumeDownloadLink } from "@/components/ResumeDownloadLink";
import {
  CORE_COMPETENCIES,
  EDUCATION,
  IDENTITY,
  PROFESSIONAL_SUMMARY,
  RESUME_PDF_URL,
} from "@/lib/resume-data";
import { CTA } from "@/lib/professional";
import { CTA_ARROW_CLASS, CTA_BUTTON_CLASS } from "@/lib/cta-styles";

const GRAY_BLEED_CLASS =
  "relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen mt-12 border-t border-[#e5e5e5] bg-[#f7f6f4] px-3 pt-8 pb-10 sm:mt-16 sm:px-6 sm:pt-10 sm:pb-12 md:mt-20 md:px-16 md:pt-12 md:pb-14";

const CONTACT_LINK_CLASS =
  "underline underline-offset-2 transition-colors hover:text-[#171717] focus:text-[#171717] focus:outline-none focus:ring-2 focus:ring-[#171717] focus:ring-offset-2";

export function ResumePageContent() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <>
      <div className="mx-auto max-w-[1280px]">
        <motion.div
          className="max-w-[860px]"
          initial={false}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-[12px] font-semibold uppercase tracking-[1.8px] text-[#525252]">
            {IDENTITY.legalName}
          </p>
          <h1
            id="resume-heading"
            className="mt-3 text-[32px] font-medium leading-[0.98] tracking-[-1.1px] text-[#171717] sm:text-[44px] md:text-[64px] md:tracking-[-1.6px]"
          >
            Résumé
          </h1>
          <p className="mt-4 max-w-[46rem] text-[14px] leading-[1.6] text-[#525252] sm:mt-5 sm:text-[16px] sm:leading-[1.58] md:text-[20px] md:leading-[1.5]">
            {IDENTITY.headline}
          </p>
          <ul className="mt-5 space-y-1 text-[14px] leading-[1.6] text-[#3d3d3d] sm:text-[15px]">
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
          </ul>
          <div className="mt-6 flex flex-wrap gap-2 sm:gap-4">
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
          </div>
        </motion.div>
      </div>

      <motion.div
        className={GRAY_BLEED_CLASS}
        initial={false}
        animate="visible"
        variants={staggerContainerVariants(0.08)}
      >
        <motion.div
          className="mx-auto grid max-w-[1280px] gap-6 md:grid-cols-[180px_minmax(0,1fr)] md:items-start md:gap-x-12"
          variants={staggerContainerVariants(0.06)}
        >
          <motion.p className={LABEL_CLASS} variants={fadeUpVariants(reducedMotion, 10)}>
            PROFESSIONAL SUMMARY
          </motion.p>
          <motion.div
            className="mt-5 min-w-0 max-w-[52rem] space-y-6 md:mt-0"
            variants={staggerContainerVariants(0.06)}
          >
            <motion.h2
              className={SECTION_HEADING_CLASS}
              variants={fadeUpVariants(reducedMotion, 16)}
            >
              {IDENTITY.yearsOfExperience} years across enterprise SaaS, e-commerce, healthcare, and travel.
            </motion.h2>
            <motion.p className={BODY_CLASS} variants={fadeUpVariants(reducedMotion, 10)}>
              {PROFESSIONAL_SUMMARY}
            </motion.p>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        className="mx-auto mt-12 max-w-[1280px] pt-10 sm:mt-16 md:mt-20 md:pt-12"
        initial={false}
        animate="visible"
        variants={staggerContainerVariants(0.08)}
      >
        <div className="grid gap-6 md:grid-cols-[180px_minmax(0,1fr)] md:items-start md:gap-x-12">
          <motion.p className={LABEL_CLASS} variants={fadeUpVariants(reducedMotion, 10)}>
            PROFESSIONAL EXPERIENCE
          </motion.p>
          <motion.div className="mt-5 min-w-0 max-w-[52rem] md:mt-0" variants={fadeUpVariants(reducedMotion, 10)}>
            <ExperienceAccordion />
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className={GRAY_BLEED_CLASS}
        initial={false}
        animate="visible"
        variants={staggerContainerVariants(0.08)}
      >
        <div className="mx-auto max-w-[1280px] pb-10 md:pb-14">
          <div className="grid gap-6 md:grid-cols-[180px_minmax(0,1fr)] md:items-start md:gap-x-12">
            <motion.p className={LABEL_CLASS} variants={fadeUpVariants(reducedMotion, 10)}>
              CORE COMPETENCIES
            </motion.p>
            <motion.div
              className="mt-5 min-w-0 max-w-[52rem] space-y-7 md:mt-0"
              variants={staggerContainerVariants(0.06)}
            >
              {CORE_COMPETENCIES.map((group) => (
                <motion.div key={group.label} variants={fadeUpVariants(reducedMotion, 10)}>
                  <p className="text-[14px] font-semibold leading-[1.3] text-[#171717] sm:text-[15px]">
                    {group.label}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-3" role="list" aria-label={group.label}>
                    {group.items.map((item) => (
                      <li key={item}>
                        <span className="inline-flex rounded-full border border-[#e5e5e5] bg-white px-4 py-2.5 text-[14px] font-normal leading-[1.3] text-[#171717] sm:text-[15px]">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        <div className="mx-auto max-w-[1280px]">
          <motion.div
            className="mt-8 pt-10 sm:mt-10 md:mt-12 md:pt-12"
            variants={staggerContainerVariants(0.06)}
          >
            <div className="grid gap-6 md:grid-cols-[180px_minmax(0,1fr)] md:items-start md:gap-x-12">
              <motion.p className={LABEL_CLASS} variants={fadeUpVariants(reducedMotion, 10)}>
                EDUCATION
              </motion.p>
              <div className="mt-5 min-w-0 max-w-[52rem] md:mt-0">
                <motion.article
                  className="rounded-[20px] border border-[#e8e8e8] bg-[#f6f5f4] px-5 py-6 sm:px-6 sm:py-7"
                  variants={fadeUpVariants(reducedMotion, 10)}
                >
                  <h3 className="text-[18px] font-semibold leading-[1.12] tracking-[-0.35px] text-[#171717] sm:text-[20px] md:text-[22px]">
                    {EDUCATION[0].degree}
                  </h3>
                  <p className="mt-4 text-[14px] leading-[1.62] text-[#3d3d3d] md:text-[15px]">
                    {EDUCATION[0].institution}
                  </p>
                </motion.article>
                <motion.div
                  className="mt-4 grid gap-4 sm:grid-cols-2 md:gap-6"
                  variants={staggerContainerVariants(0.06)}
                >
                  {EDUCATION.slice(1).map((entry) => (
                    <motion.article
                      key={`${entry.degree}-${entry.institution}`}
                      className="rounded-[20px] border border-[#e8e8e8] bg-[#fafafa] px-5 py-6 sm:px-6 sm:py-7"
                      variants={fadeUpVariants(reducedMotion, 10)}
                    >
                      <h3 className="text-[18px] font-semibold leading-[1.12] tracking-[-0.35px] text-[#171717] sm:text-[20px] md:text-[22px]">
                        {entry.degree}
                      </h3>
                      <p className="mt-4 text-[14px] leading-[1.62] text-[#3d3d3d] md:text-[15px]">
                        {entry.institution}
                      </p>
                    </motion.article>
                  ))}
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </>
  );
}
