"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { fadeUpVariants, staggerContainerVariants } from "@/lib/motion";
import { ResumeDownloadLink } from "@/components/ResumeDownloadLink";
import { trackRecruitmentEvent } from "@/lib/analytics/client";
import { CTA_ARROW_CLASS, CTA_BUTTON_CLASS } from "@/lib/cta-styles";
import {
  RECRUITMENT_CTA,
  type RecruitmentAction,
  type RecruitmentPage,
} from "@/lib/recruitment-cta";

interface CTASectionProps {
  page: RecruitmentPage;
}

function RecruitmentButton({
  action,
  variant,
}: {
  action: RecruitmentAction;
  variant: "primaryDark" | "secondaryDark";
}) {
  const className = CTA_BUTTON_CLASS[variant];
  const content = (
    <>
      {action.label}
      <span aria-hidden="true" className={CTA_ARROW_CLASS}>
        →
      </span>
    </>
  );

  if (action.kind === "resume") {
    return (
      <ResumeDownloadLink placement={action.placement} className={className}>
        {content}
      </ResumeDownloadLink>
    );
  }

  if (action.kind === "mailto") {
    return (
      <a
        href={action.href}
        className={className}
        onClick={() => {
          trackRecruitmentEvent("email_click", {
            placement: "contact-cta",
            pageId: "/contact",
          });
          trackRecruitmentEvent("contact_click", {
            placement: "contact-cta",
            pageId: "/contact",
          });
        }}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={action.href} className={className}>
      {content}
    </Link>
  );
}

export function CTASection({ page }: CTASectionProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const config = RECRUITMENT_CTA[page];

  return (
    <section
      id="about"
      className="bg-[#171717] page-gutter py-12 sm:py-20 md:py-24"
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
          className="text-[28px] font-medium leading-[0.95] tracking-[-1.1px] text-white sm:text-4xl md:text-6xl [text-wrap:balance]"
          variants={fadeUpVariants(reducedMotion)}
        >
          {config.heading}
        </motion.h2>

        <motion.p
          className="mx-auto mt-4 max-w-[720px] text-[16px] leading-[1.6] text-[#c2c2c2] sm:mt-6 sm:text-base sm:leading-[1.55] md:max-w-[820px] md:text-xl md:leading-[1.5] [text-wrap:balance]"
          variants={fadeUpVariants(reducedMotion)}
        >
          {config.supportingCopy}
        </motion.p>

        {page === "contact" && (
          <motion.p
            className="mx-auto mt-3 max-w-[820px] text-[16px] leading-[1.6] text-[#c2c2c2] [text-wrap:balance]"
            variants={fadeUpVariants(reducedMotion)}
          >
            I&apos;m open to full-time opportunities, contract engagements, and
            international consulting collaborations.
          </motion.p>
        )}

        <motion.div
          className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:mt-10 sm:gap-4"
          variants={staggerContainerVariants(0.08)}
        >
          <motion.div variants={fadeUpVariants(reducedMotion)}>
            <RecruitmentButton action={config.primary} variant="primaryDark" />
          </motion.div>
          <motion.div variants={fadeUpVariants(reducedMotion)}>
            <RecruitmentButton action={config.secondary} variant="secondaryDark" />
          </motion.div>
        </motion.div>

        {page === "contact" && (
          <motion.div
            className="mx-auto mt-4 max-w-[720px] text-[16px] leading-[1.6] text-[#c2c2c2]"
            variants={fadeUpVariants(reducedMotion)}
          >
            <Link
              href="/work"
              className="focus-on-dark mt-2 inline-flex min-h-11 items-center font-medium text-white underline underline-offset-4 decoration-white/60 hover:decoration-white"
            >
              Explore my work
            </Link>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
