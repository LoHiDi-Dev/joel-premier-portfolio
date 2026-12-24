"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { fadeUpVariants, staggerContainerVariants } from "@/lib/motion";
import { ResumeDownloadLink } from "@/components/ResumeDownloadLink";
import { CTA } from "@/lib/professional";
import { CTA_ARROW_CLASS, CTA_BUTTON_CLASS } from "@/lib/cta-styles";

export function CTASection() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <section
      id="about"
      className="bg-[#171717] px-3 py-12 sm:px-6 sm:py-20 md:px-16 md:py-24"
      aria-labelledby="cta-heading"
    >
      <motion.div
        className="mx-auto max-w-[896px] text-center"
        initial={false}
        animate="visible"
        variants={staggerContainerVariants(0.1)}
      >
        <motion.h2
          id="cta-heading"
          className="text-[28px] font-medium leading-[0.95] tracking-[-1.1px] text-white sm:text-4xl md:text-6xl"
          variants={fadeUpVariants(reducedMotion)}
        >
          Let&apos;s design better
          <br />
          digital experiences
        </motion.h2>

        <motion.p
          className="mx-auto mt-4 max-w-[720px] whitespace-pre-line text-[14px] leading-[1.6] text-[#c2c2c2] sm:mt-6 sm:text-base sm:leading-[1.55] md:max-w-[820px] md:text-xl md:leading-[1.5] [text-wrap:balance]"
          variants={fadeUpVariants(reducedMotion)}
        >
          Open to senior product design opportunities and collaborations that turn complex challenges into better products.
        </motion.p>

        <motion.div
          className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:mt-10 sm:gap-4"
          variants={staggerContainerVariants(0.08)}
        >
          <motion.div variants={fadeUpVariants(reducedMotion)}>
            <Link href="/contact" className={CTA_BUTTON_CLASS.primaryDark}>
              {CTA.getInTouch}
              <span aria-hidden="true" className={CTA_ARROW_CLASS}>
                →
              </span>
            </Link>
          </motion.div>
          <motion.div variants={fadeUpVariants(reducedMotion)}>
            <ResumeDownloadLink
              placement="home-cta"
              className={CTA_BUTTON_CLASS.secondaryDark}
            >
              {CTA.downloadResume}
              <span aria-hidden="true" className={CTA_ARROW_CLASS}>
                →
              </span>
            </ResumeDownloadLink>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
