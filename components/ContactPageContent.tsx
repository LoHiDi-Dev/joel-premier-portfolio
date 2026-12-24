"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  BODY_CLASS,
  LABEL_CLASS,
  SECTION_HEADING_CLASS,
} from "@/components/case-study/constants";
import { ResumeDownloadLink } from "@/components/ResumeDownloadLink";
import { trackRecruitmentEvent } from "@/lib/analytics/client";
import { CTA_ARROW_CLASS, CTA_BUTTON_CLASS } from "@/lib/cta-styles";
import { caseStudySectionViewport, fadeUpVariants, staggerContainerVariants } from "@/lib/motion";
import { CTA, IDENTITY } from "@/lib/professional";

const CONTACT_LINK_CLASS =
  "mt-2 block max-w-[36rem] text-[16px] font-medium leading-[1.7] text-[#171717] underline underline-offset-2 decoration-[#525252]/40 transition-colors hover:text-[#404040] hover:decoration-[#171717] focus:text-[#404040] focus:outline-none focus:ring-2 focus:ring-[#171717] focus:ring-offset-2 sm:text-[17px] sm:leading-[1.68] md:text-[18px] md:leading-[1.62]";

const CONTACT_TEXT_CLASS =
  "mt-2 max-w-[36rem] text-[15px] leading-[1.7] text-[#171717] sm:text-[16px] sm:leading-[1.68] md:text-[18px] md:leading-[1.62]";

const INLINE_LINK_CLASS =
  "font-medium text-[#171717] underline underline-offset-2 decoration-[#525252]/40 transition-colors hover:text-[#404040] hover:decoration-[#171717] focus:text-[#404040] focus:outline-none focus:ring-2 focus:ring-[#171717] focus:ring-offset-2";

const CONTACT_ITEMS = [
  {
    label: "PHONE",
    value: IDENTITY.phone,
    href: IDENTITY.phoneHref,
    ariaLabel: `Call ${IDENTITY.phone}`,
    event: "phone_click" as const,
  },
  {
    label: "EMAIL",
    value: IDENTITY.email,
    href: IDENTITY.emailHref,
    ariaLabel: `Email ${IDENTITY.email}`,
    event: "email_click" as const,
  },
  { label: "LOCATION", value: IDENTITY.location, href: null, ariaLabel: null, event: null },
  { label: "WORK ARRANGEMENTS", value: "Remote · Hybrid", href: null, ariaLabel: null, event: null },
  {
    label: "ENGAGEMENT TYPES",
    value: "Full-time · Contract · International Consulting",
    href: null,
    ariaLabel: null,
    event: null,
  },
] as const;

const OPPORTUNITY_AREAS = [
  {
    title: "Product Design & Design Leadership",
    description:
      "Leading complex product initiatives from discovery through implementation, shaping product direction, and elevating the quality of digital experiences.",
    opportunities:
      "Senior Product Designer · Lead Product Designer · Staff Product Designer · Principal Product Designer",
  },
  {
    title: "UX Strategy & Product Strategy",
    description:
      "Connecting user research, behavioral insights, business objectives, and product opportunities to inform strategic decisions and experience roadmaps.",
    opportunities: "Senior UX Strategist · UX Lead · Product Design Strategist",
  },
  {
    title: "Enterprise SaaS & Digital Platforms",
    description:
      "Designing complex platforms, operational workflows, data-intensive interfaces, and scalable B2B and B2C product ecosystems.",
    opportunities: "Enterprise Product Designer · Platform Designer · B2B Product Designer",
  },
  {
    title: "Digital Commerce & Customer Experience",
    description:
      "Improving customer journeys across product discovery, personalization, loyalty, purchasing, and transactional experiences.",
    opportunities:
      "E-commerce Product Designer · Digital Experience Designer · CX Strategist",
  },
  {
    title: "Design Systems & Accessibility",
    description:
      "Establishing scalable design foundations, reusable interaction patterns, and inclusive experiences that strengthen consistency and accelerate delivery.",
    opportunities:
      "Design Systems Designer · Design Systems Lead · Accessibility-focused UX Designer",
  },
  {
    title: "Digital Innovation & Transformation",
    description:
      "Bridging design, emerging technologies, AI-assisted workflows, and engineering to modernize digital products and explore new product opportunities.",
    opportunities:
      "Digital Transformation Consultant · Design Technologist · Product Innovation Specialist",
  },
] as const;

export function ContactPageContent() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <>
      <section
        className="px-3 pt-12 pb-10 sm:px-6 sm:pt-20 sm:pb-14 md:px-16 md:pt-24 md:pb-20"
        aria-labelledby="contact-heading"
      >
        <div className="mx-auto max-w-[1280px]">
          <motion.div
            className="max-w-[60rem]"
            initial={false}
            animate="visible"
            variants={staggerContainerVariants(0.08)}
          >
            <motion.h1
              id="contact-heading"
              className="text-[32px] font-medium leading-[0.98] tracking-[-1.1px] text-[#171717] sm:text-[44px] md:text-[64px] md:tracking-[-1.6px]"
              variants={fadeUpVariants(reducedMotion, 16)}
            >
              Let&apos;s Connect
            </motion.h1>
            <motion.p
              className="mt-3 max-w-[60rem] text-[15px] leading-[1.6] text-[#525252] sm:mt-4 sm:text-[16px] sm:leading-[1.55] md:mt-4 md:text-[18px] md:leading-[1.55]"
              variants={fadeUpVariants(reducedMotion, 16)}
            >
              I&apos;m open to product design, UX strategy, and design leadership opportunities
              where strategic thinking, design expertise, and technical fluency can help shape
              better digital products.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <motion.section
        className="border-t border-[#e5e5e5] bg-[#f7f6f4] px-3 py-8 sm:px-6 sm:py-10 md:px-16 md:py-12"
        initial="hidden"
        whileInView="visible"
        viewport={caseStudySectionViewport}
        variants={staggerContainerVariants(0.08)}
        aria-labelledby="contact-details-heading"
      >
        <motion.div className="mx-auto max-w-[1280px]" variants={fadeUpVariants(reducedMotion, 10)}>
          <div className="grid gap-6 md:grid-cols-[180px_minmax(0,1fr)] md:items-start md:gap-x-12">
            <p id="contact-details-heading" className={LABEL_CLASS}>
              GET IN TOUCH
            </p>
            <motion.ul
              className="mt-5 space-y-6 sm:space-y-8 md:mt-0"
              variants={staggerContainerVariants(0.06)}
            >
              {CONTACT_ITEMS.map((item) => (
                <motion.li key={item.label} variants={fadeUpVariants(reducedMotion, 10)}>
                  <p className={LABEL_CLASS}>{item.label}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className={CONTACT_LINK_CLASS}
                      aria-label={item.ariaLabel ?? undefined}
                      onClick={() => {
                        if (item.event) {
                          trackRecruitmentEvent(item.event, {
                            placement: "contact-page",
                            pageId: "/contact",
                          });
                        }
                        trackRecruitmentEvent("contact_click", {
                          placement: "contact-page",
                          pageId: "/contact",
                        });
                      }}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className={CONTACT_TEXT_CLASS}>{item.value}</p>
                  )}
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </motion.div>
      </motion.section>

      <motion.section
        className="bg-white px-3 py-8 sm:px-6 sm:py-10 md:px-16 md:py-12"
        initial="hidden"
        whileInView="visible"
        viewport={caseStudySectionViewport}
        variants={staggerContainerVariants(0.08)}
        aria-labelledby="areas-of-opportunity-heading"
      >
        <motion.div
          className="mx-auto grid max-w-[1280px] gap-6 md:grid-cols-[180px_minmax(0,1fr)] md:items-start md:gap-x-12"
          variants={fadeUpVariants(reducedMotion, 10)}
        >
          <p className={LABEL_CLASS}>AREAS OF OPPORTUNITY</p>
          <div className="mt-5 min-w-0 md:mt-0">
            <h2
              id="areas-of-opportunity-heading"
              className={`${SECTION_HEADING_CLASS} mt-0 max-w-[56rem]`}
            >
              Where I Can Make an Impact
            </h2>
            <p className={`mt-4 max-w-[46rem] ${BODY_CLASS}`}>
              I bring a multidisciplinary approach to product design, with the flexibility to
              contribute across strategic, hands-on, and technically complex initiatives.
            </p>
            <motion.ul
              className="mt-8 space-y-0"
              role="list"
              variants={staggerContainerVariants(0.06)}
            >
              {OPPORTUNITY_AREAS.map((item, index) => (
                <motion.li
                  key={item.title}
                  role="listitem"
                  className={`py-6 ${index > 0 ? "border-t border-[#e5e5e5]" : "pt-0"}`}
                  variants={fadeUpVariants(reducedMotion, 10)}
                >
                  <h3 className="max-w-[40rem] text-[18px] font-medium leading-[1.2] tracking-[-0.2px] text-[#171717] sm:text-[20px] md:text-[22px]">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-[40rem] text-[14px] leading-[1.62] text-[#3d3d3d] sm:text-[15px] md:text-[16px] md:leading-[1.6]">
                    {item.description}
                  </p>
                  <p className="mt-3 max-w-[40rem] text-[13px] leading-[1.55] text-[#525252] sm:text-[14px] sm:leading-[1.55]">
                    <span className="font-medium text-[#3d3d3d]">Relevant opportunities: </span>
                    {item.opportunities}
                  </p>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </motion.div>
      </motion.section>

      <motion.section
        className="border-t border-[#e5e5e5] bg-[#f7f6f4] px-3 py-8 sm:px-6 sm:py-10 md:px-16 md:py-12"
        initial="hidden"
        whileInView="visible"
        viewport={caseStudySectionViewport}
        variants={staggerContainerVariants(0.08)}
        aria-labelledby="lets-talk-heading"
      >
        <motion.div className="mx-auto max-w-[1280px]" variants={fadeUpVariants(reducedMotion, 10)}>
          <div className="grid gap-6 md:grid-cols-[180px_minmax(0,1fr)] md:items-start md:gap-x-12">
            <p className={LABEL_CLASS}>LET&apos;S TALK</p>
            <div className="mt-5 min-w-0 md:mt-0">
              <h2
                id="lets-talk-heading"
                className={`${SECTION_HEADING_CLASS} mt-0 max-w-[56rem]`}
              >
                Let&apos;s build something meaningful.
              </h2>
              <div className="mt-4 max-w-[46rem] space-y-5">
                <p className={BODY_CLASS}>
                  Whether you&apos;re building a new product, evolving an existing platform,
                  scaling a design system, or leading a digital transformation initiative, I
                  bring the strategic perspective and hands-on expertise to help move it forward.
                </p>
                <p className={BODY_CLASS}>
                  I&apos;m open to full-time opportunities, contract engagements, and
                  international consulting collaborations.
                </p>
                <p className={BODY_CLASS}>
                  <Link href="/work" className={INLINE_LINK_CLASS}>
                    Explore my work
                  </Link>{" "}
                  to see how I approach complex product challenges, or get in touch to discuss how
                  I can contribute to your team.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-2 sm:mt-10 sm:gap-4">
                <a
                  href={IDENTITY.emailHref}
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
                  className={CTA_BUTTON_CLASS.primaryLight}
                >
                  Email Me
                  <span aria-hidden="true" className={CTA_ARROW_CLASS}>
                    →
                  </span>
                </a>
                <ResumeDownloadLink
                  placement="contact"
                  className={CTA_BUTTON_CLASS.secondaryLight}
                >
                  {CTA.downloadResume}
                  <span aria-hidden="true" className={CTA_ARROW_CLASS}>
                    →
                  </span>
                </ResumeDownloadLink>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.section>
    </>
  );
}
