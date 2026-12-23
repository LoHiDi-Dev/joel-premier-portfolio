"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { fadeUpVariants, staggerContainerVariants } from "@/lib/motion";
import {
  BODY_CLASS,
  CONTENT_MAX_EDITORIAL,
  HEADING_MAX_EDITORIAL,
  LABEL_CLASS,
  SECTION_HEADING_CLASS,
  SECTION_MAX,
} from "@/components/case-study/constants";
import { ResumeDownloadLink } from "@/components/ResumeDownloadLink";
import { CTA, EXPERIENCE, IDENTITY } from "@/lib/professional";

const PRINCIPLES = [
  {
    number: "01",
    title: "Clarity over noise",
    description:
      "I reduce unnecessary complexity so the most important actions, content, and decisions are easier to understand and act on.",
  },
  {
    number: "02",
    title: "Systems before screens",
    description:
      "I look beyond individual interfaces to shape patterns, structures, and shared foundations that improve consistency as products evolve.",
  },
  {
    number: "03",
    title: "Collaboration in the work",
    description:
      "I partner closely with product, engineering, and stakeholders so design decisions hold up in delivery, not just in review.",
  },
  {
    number: "04",
    title: "Real-world usability",
    description:
      "I design for how people actually move through complex experiences, with attention to accessibility, context, and practical constraints.",
  },
] as const;

const JOURNEY = [
  {
    company: "American Airlines",
    text: "I started in information architecture, organizing booking, payment, check-in, and travel-management tasks across aa.com, mobile applications, and airport kiosks.",
  },
  {
    company: "Aetna",
    text: "That structural foundation moved into UX strategy for Medicare Shop, Buy & Enroll, where people needed to understand coverage and make consequential healthcare decisions.",
  },
  {
    company: "Tractor Supply Company",
    text: "I then applied audit findings to commerce optimization and led the Adobe XD-to-Figma design system migration, turning evaluation into reusable product patterns.",
  },
  {
    company: "Ulta Beauty",
    text: "At Ulta Beauty I designed connected browse-to-buy experiences across discovery, personalization, loyalty, cart, and checkout.",
  },
  {
    company: "Jillamy",
    text: "Most recently, as Senior Product Designer (Contract), I owned end-to-end product design for JIM, an enterprise warehouse platform spanning operational workflows, permissions, and accountability.",
  },
] as const;

export function AboutPageContent() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <>
      <section
        className="px-3 pt-12 pb-10 sm:px-6 sm:pt-20 sm:pb-12 md:px-16 md:pt-24 md:pb-14"
        aria-labelledby="about-heading"
      >
        <div className="mx-auto max-w-[1280px]">
          <motion.div
            className="max-w-[860px]"
            initial={false}
            animate="visible"
            variants={staggerContainerVariants(0.08)}
          >
            <motion.h1
              id="about-heading"
              className="text-[32px] font-medium leading-[0.98] tracking-[-1.1px] text-[#171717] sm:text-[44px] md:text-[64px] md:tracking-[-1.6px]"
              variants={fadeUpVariants(reducedMotion, 16)}
            >
              About
            </motion.h1>
            <motion.p
              className="mt-4 max-w-[46rem] text-[14px] leading-[1.6] text-[#525252] sm:mt-5 sm:text-[16px] sm:leading-[1.58] md:text-[20px] md:leading-[1.5]"
              variants={fadeUpVariants(reducedMotion, 10)}
            >
              I am {IDENTITY.legalName}, a {IDENTITY.role} based in {IDENTITY.locationShort}.
              Over {IDENTITY.yearsOfExperience} years I have moved from information architecture
              into UX strategy, experience design, and senior product design.
            </motion.p>
          </motion.div>
        </div>

        <div className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] mt-12 w-screen border-t border-[#e5e5e5] bg-[#f7f6f4] px-3 pt-8 pb-10 sm:mt-16 sm:px-6 sm:pt-10 sm:pb-12 md:mt-20 md:px-16 md:pt-12 md:pb-14">
          <motion.div
            className="mx-auto max-w-[1280px]"
            initial={false}
            animate="visible"
            variants={staggerContainerVariants(0.08)}
          >
            <div className="grid gap-6 md:grid-cols-[180px_minmax(0,1fr)] md:items-start md:gap-x-12">
              <motion.p className={LABEL_CLASS} variants={fadeUpVariants(reducedMotion, 10)}>
                JOURNEY
              </motion.p>
              <motion.div
                className="mt-5 min-w-0 space-y-6 md:mt-0"
                variants={staggerContainerVariants(0.06)}
              >
                <motion.h2
                  className={`${SECTION_HEADING_CLASS} ${HEADING_MAX_EDITORIAL}`}
                  variants={fadeUpVariants(reducedMotion, 16)}
                >
                  From information architecture to senior product design.
                </motion.h2>
                <div className={`space-y-5 ${CONTENT_MAX_EDITORIAL}`}>
                  <motion.p className={BODY_CLASS} variants={fadeUpVariants(reducedMotion, 10)}>
                    My work sits at the intersection of business strategy, product strategy,
                    user experience, visual design, behavioral insights, design systems, and
                    engineering collaboration. I use AI-assisted workflows to support discovery,
                    exploration, prototyping, and technical validation. Those tools extend
                    professional judgment; they do not replace research, strategy, or craft.
                  </motion.p>
                  {JOURNEY.map((item) => (
                    <motion.p
                      key={item.company}
                      className={BODY_CLASS}
                      variants={fadeUpVariants(reducedMotion, 10)}
                    >
                      <strong className="font-semibold text-[#171717]">{item.company}.</strong>{" "}
                      {item.text}
                    </motion.p>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <div className="mx-auto max-w-[1280px]">
          <motion.div
            className="mx-auto mt-12 max-w-[1280px] sm:mt-16 md:mt-20"
            initial={false}
            animate="visible"
            variants={staggerContainerVariants(0.08)}
          >
            <motion.p
              className="mb-5 text-[11px] font-semibold uppercase tracking-[1.8px] text-[#525252] sm:mb-6 sm:text-[12px]"
              variants={fadeUpVariants(reducedMotion, 10)}
            >
              EXPERIENCE
            </motion.p>
            <div className="grid gap-3 md:grid-cols-2">
              {EXPERIENCE.map((entry) => (
                <Link
                  key={entry.id}
                  href={`/work/${entry.caseStudySlug}`}
                  className="rounded-2xl border border-[#e5e5e5] bg-white px-5 py-5"
                >
                  <p className="text-[16px] font-semibold text-[#171717]">{entry.company}</p>
                  <p className="mt-1 text-[13px] text-[#525252]">{entry.title}</p>
                  <p className="mt-2 text-[12px] text-[#737373]">
                    {entry.dates} · {entry.location}
                  </p>
                </Link>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="mx-auto mt-12 max-w-[1280px] sm:mt-16 md:mt-20"
            initial={false}
            animate="visible"
            variants={staggerContainerVariants(0.08)}
          >
            <motion.p
              className="mb-5 text-[11px] font-semibold uppercase tracking-[1.8px] text-[#525252] sm:mb-6 sm:text-[12px]"
              variants={fadeUpVariants(reducedMotion, 10)}
            >
              HOW I WORK
            </motion.p>
            <motion.h2
              className="text-[28px] font-medium leading-[1.04] tracking-[-0.8px] text-[#171717] sm:text-[34px] md:text-[44px] md:tracking-[-1.1px]"
              variants={fadeUpVariants(reducedMotion, 16)}
            >
              Principles that shape how I design and deliver.
            </motion.h2>
            <motion.div
              className="mt-10 grid gap-4 sm:mt-12 md:mt-14 md:grid-cols-2 md:gap-6"
              variants={staggerContainerVariants(0.06)}
            >
              {PRINCIPLES.map((card) => (
                <PrincipleAccordionCard key={card.number} card={card} />
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section
        className="border-t border-[#242424] bg-[#171717] px-4 py-16 text-white sm:px-8 sm:py-20 md:px-12 md:py-24"
        aria-labelledby="about-work-endcap-title"
      >
        <div className={`mx-auto ${SECTION_MAX}`}>
          <div className="mx-auto max-w-[896px] text-center">
            <p className="text-[12px] font-semibold uppercase tracking-[1.8px] text-white/72 sm:text-sm">
              SELECTED WORK
            </p>
            <h2
              id="about-work-endcap-title"
              className="mt-6 max-w-[20ch] text-[42px] font-medium leading-[0.94] tracking-[-1.3px] text-white sm:text-[56px] sm:tracking-[-1.8px] md:text-[72px] md:tracking-[-2px]"
            >
              The work behind the thinking
            </h2>
            <p className="mx-auto mt-5 max-w-[36rem] text-[14px] leading-[1.6] text-[#c7c7c7] sm:mt-6 sm:text-[16px] md:text-[18px]">
              Review the case studies, download the résumé, or start a conversation.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:mt-9 sm:gap-4">
              <Link
                href="/work"
                className="group flex h-11 items-center justify-center rounded-full bg-white px-4 text-[11px] font-medium text-[#171717] sm:h-10 sm:px-6 sm:text-xs md:h-14 md:px-8 md:text-base"
              >
                {CTA.exploreWork}
              </Link>
              <ResumeDownloadLink
                placement="about-endcap"
                className="group flex h-11 items-center justify-center rounded-full border border-white px-4 text-[11px] font-medium text-white sm:h-10 sm:px-6 sm:text-xs md:h-14 md:px-8 md:text-base"
              >
                {CTA.downloadResume}
              </ResumeDownloadLink>
              <Link href="/contact" className="text-[13px] font-medium text-white/80 underline-offset-4 hover:underline">
                {CTA.getInTouch}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function PrincipleAccordionCard({
  card,
}: {
  card: { number: string; title: string; description: string };
}) {
  const [open, setOpen] = useState(false);
  const isFirst = card.number === "01";

  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
      }}
      className={`rounded-[20px] border border-[#e8e8e8] ${isFirst ? "bg-[#f6f5f4]" : "bg-[#fafafa]"}`}
    >
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-start justify-between gap-3 px-5 py-5 text-left md:hidden"
        aria-expanded={open}
      >
        <h3 className="text-[18px] font-semibold leading-[1.12] tracking-[-0.35px] text-[#171717]">
          {card.title}
        </h3>
        <span className="mt-1 text-[18px] leading-none text-[#525252]" aria-hidden="true">
          ↓
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden md:hidden"
          >
            <p className="px-5 pb-5 text-[14px] leading-[1.62] text-[#3d3d3d]">{card.description}</p>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="hidden px-6 py-7 md:block">
        <p className="text-[11px] font-semibold uppercase tracking-[1.8px] text-[#525252]">{card.number}</p>
        <h3 className="mt-4 text-[20px] font-semibold leading-[1.12] tracking-[-0.35px] text-[#171717] md:text-[22px]">
          {card.title}
        </h3>
        <p className="mt-4 text-[14px] leading-[1.62] text-[#3d3d3d] md:text-[15px]">{card.description}</p>
      </div>
    </motion.article>
  );
}
