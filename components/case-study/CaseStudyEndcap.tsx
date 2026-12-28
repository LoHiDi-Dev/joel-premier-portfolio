"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { CaseStudy } from "@/lib/projects";
import { caseStudySectionViewport, fadeUpVariants, staggerContainerVariants } from "@/lib/motion";
import { CTA_ARROW_CLASS, CTA_BUTTON_CLASS } from "@/lib/cta-styles";
import { SECTION_MAX } from "./constants";

interface CaseStudyEndcapProps {
  nextProject: CaseStudy;
  reducedMotion: boolean;
  summary?: string;
}

export function CaseStudyEndcap({
  nextProject,
  reducedMotion,
  summary,
}: CaseStudyEndcapProps) {
  return (
    <motion.section
      className="motion-reveal border-t border-[#242424] bg-[#171717] page-gutter py-16 text-white sm:py-20 md:py-24"
      initial="hidden"
      whileInView="visible"
      viewport={caseStudySectionViewport}
      variants={staggerContainerVariants(0.08)}
      aria-labelledby="case-study-endcap-title"
    >
      <div className={`mx-auto ${SECTION_MAX}`}>
        <div className="mx-auto max-w-[896px] text-center">
          <motion.div
            className="flex flex-col items-center"
            variants={fadeUpVariants(reducedMotion, 16)}
          >
            <p className="text-[12px] font-semibold uppercase tracking-[1.8px] text-white/72 sm:text-sm">
              NEXT CASE STUDY
            </p>
            <h2
              id="case-study-endcap-title"
              className="mt-6 max-w-[20ch] text-[42px] font-medium leading-[0.94] tracking-[-1.3px] text-white sm:text-[56px] sm:tracking-[-1.8px] md:text-[72px] md:tracking-[-2px]"
            >
              {nextProject.title}
            </h2>
            <p className="mx-auto mt-5 max-w-[36rem] whitespace-pre-line text-[16px] leading-[1.6] text-[#c7c7c7] sm:mt-6 sm:text-[16px] sm:leading-[1.58] md:max-w-[40rem] md:text-[18px] md:leading-[1.56]">
              {summary ?? nextProject.summary}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:mt-9 sm:gap-4">
              <Link
                href={`/work/${nextProject.slug}`}
                className={CTA_BUTTON_CLASS.primaryDark}
              >
                View Next Case Study
                <span aria-hidden="true" className={CTA_ARROW_CLASS}>
                  →
                </span>
              </Link>
              <Link href="/work" className={CTA_BUTTON_CLASS.secondaryDark}>
                View All Work
                <span aria-hidden="true" className={CTA_ARROW_CLASS}>
                  →
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
