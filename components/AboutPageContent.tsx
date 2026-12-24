"use client";

import { motion, useReducedMotion } from "framer-motion";
import { fadeUpVariants, staggerContainerVariants } from "@/lib/motion";
import {
  BODY_CLASS,
  CONTENT_MAX_EDITORIAL,
  HEADING_MAX_EDITORIAL,
  LABEL_CLASS,
  SECTION_HEADING_CLASS,
} from "@/components/case-study/constants";
import { CTASection } from "@/components/CTASection";
import { SectionHeading } from "@/components/SectionHeading";

const PRINCIPLES = [
  {
    title: "Clarity over complexity",
    description:
      "Making complex information, workflows, and decisions easier to understand and act on.",
  },
  {
    title: "Systems before screens",
    description:
      "Building cohesive patterns and scalable foundations that extend beyond individual interfaces.",
  },
  {
    title: "Design through collaboration",
    description:
      "Working closely with product, engineering, and business teams to turn ideas into meaningful solutions.",
  },
  {
    title: "Designed for real people",
    description:
      "Prioritizing accessibility, usability, and the real-world context in which products are used.",
  },
] as const;

const JOURNEY = [
  {
    company: "American Airlines",
    text: "I developed my foundation in information architecture, simplifying how travelers navigate booking, payment, check-in, and travel management.",
  },
  {
    company: "Aetna",
    text: "I expanded into UX strategy, helping people navigate Medicare options and make informed healthcare decisions through accessible digital experiences.",
  },
  {
    company: "Tractor Supply Company",
    text: "I focused on improving product discovery, optimizing digital commerce, and establishing scalable design system foundations.",
  },
  {
    company: "Ulta Beauty",
    text: "I designed connected shopping experiences across product discovery, personalization, loyalty, and purchasing.",
  },
  {
    company: "Jillamy",
    text: "I brought these experiences together by leading the end-to-end design of an enterprise warehouse management platform, connecting complex operational workflows with the needs of the people using them.",
  },
] as const;

export function AboutPageContent() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <>
      <section
        className="px-3 pt-12 pb-10 sm:px-6 sm:pt-20 sm:pb-14 md:px-16 md:pt-24 md:pb-20"
        aria-labelledby="about-heading"
      >
        <div className="mx-auto max-w-[1280px]">
          <motion.div
            className="max-w-[60rem]"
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
              className="mt-3 max-w-[60rem] text-[15px] leading-[1.6] text-[#525252] sm:mt-4 sm:text-[16px] sm:leading-[1.55] md:mt-4 md:text-[18px] md:leading-[1.55]"
              variants={fadeUpVariants(reducedMotion, 16)}
            >
              I’m Joel Premier, a Senior Product Designer based in Dallas, Texas. I bring together
              design, strategy, and technology to create digital products that work better for
              people and businesses.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section
        className="border-t border-[#e5e5e5] bg-[#f7f6f4] px-3 pt-8 pb-10 sm:px-6 sm:pt-10 sm:pb-12 md:px-16 md:pt-12 md:pb-16"
        aria-labelledby="about-journey-heading"
      >
        <motion.div
          className="mx-auto max-w-[1280px]"
          initial={false}
          animate="visible"
          variants={staggerContainerVariants(0.08)}
        >
          <div className="grid gap-6 md:grid-cols-[180px_minmax(0,1fr)] md:items-start md:gap-x-12">
            <motion.p className={LABEL_CLASS} variants={fadeUpVariants(reducedMotion, 10)}>
              MY JOURNEY
            </motion.p>
            <motion.div
              className="mt-5 min-w-0 space-y-6 md:mt-0"
              variants={staggerContainerVariants(0.06)}
            >
              <motion.h2
                id="about-journey-heading"
                className={`${SECTION_HEADING_CLASS} ${HEADING_MAX_EDITORIAL}`}
                variants={fadeUpVariants(reducedMotion, 16)}
              >
                A journey shaped by curiosity, complexity, and design.
              </motion.h2>
              <div className={`space-y-5 ${CONTENT_MAX_EDITORIAL}`}>
                <motion.p className={BODY_CLASS} variants={fadeUpVariants(reducedMotion, 10)}>
                  My career began with information architecture and a curiosity about how people
                  navigate complex digital experiences. Over time, that curiosity evolved into a
                  broader approach to product design, connecting user needs, business objectives,
                  and technology.
                </motion.p>
                {JOURNEY.map((item) => (
                  <motion.p
                    key={item.company}
                    className={BODY_CLASS}
                    variants={fadeUpVariants(reducedMotion, 10)}
                  >
                    <strong className="font-medium text-[#171717]">{item.company}.</strong>{" "}
                    {item.text}
                  </motion.p>
                ))}
                <motion.p className={BODY_CLASS} variants={fadeUpVariants(reducedMotion, 10)}>
                  Today, I approach product design with a combination of strategic thinking,
                  systems thinking, visual craft, and technical fluency.
                </motion.p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <section
        className="px-3 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-20 md:px-16 md:pt-16 md:pb-24"
        aria-labelledby="about-how-i-work-heading"
      >
        <div className="mx-auto max-w-[1280px] pt-10 sm:pt-10 md:pt-12">
          <motion.div
            className="mb-6 text-center sm:mb-10 md:mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariants(reducedMotion, 16)}
          >
            <SectionHeading
              headingId="about-how-i-work-heading"
              title="How I Work"
              description="The principles that guide my approach to product design."
              centered
            />
          </motion.div>

          <motion.div
            className="grid gap-10 md:grid-cols-2 md:gap-x-8 md:gap-y-12"
            role="list"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainerVariants(0.06)}
          >
            {PRINCIPLES.map((item) => (
              <motion.div
                key={item.title}
                className="mx-auto max-w-[18rem] text-center"
                role="listitem"
                variants={fadeUpVariants(reducedMotion, 10)}
              >
                <h3 className="text-[15px] font-medium leading-[1.18] tracking-[-0.2px] text-[#171717] sm:text-[18px] md:text-[20px]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.62] text-[#525252] sm:text-[16px] md:text-[16px] md:leading-[1.6]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
