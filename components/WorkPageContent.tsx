"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { CTASection } from "@/components/CTASection";
import { WorkCaseStudyCard } from "@/components/WorkCaseStudyCard";
import { PRIMARY_CASE_STUDIES } from "@/lib/projects";
import { fadeUpVariants, staggerContainerVariants } from "@/lib/motion";

export function WorkPageContent() {
  const reducedMotion = Boolean(useReducedMotion());
  const allCaseStudies = PRIMARY_CASE_STUDIES;

  return (
    <main id="main-content">
      <section
        className="page-gutter pt-12 pb-10 sm:pt-20 sm:pb-14 md:pt-24 md:pb-20"
        aria-labelledby="work-heading"
      >
        <div className="mx-auto max-w-[1280px]">
          <motion.div
            className="max-w-[60rem]"
            initial={false}
            animate="visible"
            variants={staggerContainerVariants(0.08)}
          >
            <motion.h1
              id="work-heading"
              className="text-[32px] font-medium leading-[0.98] tracking-[-1.1px] text-[#171717] sm:text-[44px] md:text-[64px] md:tracking-[-1.6px]"
              variants={fadeUpVariants(reducedMotion, 16)}
            >
              Work
            </motion.h1>
            <motion.p
              className="mt-3 max-w-[46rem] text-[16px] leading-[1.6] text-[#525252] sm:mt-4 sm:text-[16px] sm:leading-[1.55] md:mt-4 md:text-[18px] md:leading-[1.55]"
              variants={fadeUpVariants(reducedMotion, 16)}
            >
              Selected product design work across enterprise SaaS, e-commerce, healthcare, and travel.
            </motion.p>
          </motion.div>

          <div className="mt-10 border-t border-[#e5e5e5] pt-8 sm:mt-12 sm:pt-10 md:mt-16 md:pt-12">
            <div className="flex flex-col gap-12 sm:gap-16 md:gap-20">
              {allCaseStudies.map((project, index) => (
                <WorkCaseStudyCard
                  key={project.slug}
                  project={project}
                  variant="feature"
                  reverse={index % 2 === 1}
                  priority={index === 0}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
      <CTASection page="work" />
    </main>
  );
}
