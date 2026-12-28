"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { CaseStudy } from "@/lib/projects";
import { fadeUpVariants, staggerContainerVariants } from "@/lib/motion";
import { SECTION_MAX } from "./constants";
import aetnaStyles from "./AetnaHero.module.css";

interface CaseStudyHeroProps {
  project: CaseStudy;
  heroTitle?: string;
  heroSupportingLine?: string;
  heroEyebrow?: string;
  heroSpecialization?: string;
  hideRolePrefix?: boolean;
}

export function CaseStudyHero({
  project,
  heroTitle,
  heroSupportingLine,
  heroEyebrow,
  heroSpecialization,
  hideRolePrefix = false,
}: CaseStudyHeroProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const title = heroTitle ?? project.title;
  const specialization = heroSpecialization ?? project.specialization;
  const supportingLine = heroSupportingLine ?? project.summary;
  const eyebrow = heroEyebrow ?? "CASE STUDY";
  const heroSrc = project.caseStudyHeroImage ?? project.image;
  const heroAlt = project.caseStudyHeroImageAlt ?? project.imageAlt;
  const isAetna = project.slug === "aetna";

  const heroImage = (
    <Image
      src={heroSrc}
      alt={heroAlt}
      fill
      priority
      sizes="100vw"
      className={`object-cover ${project.heroImagePositionClass ?? ""}`}
      style={
        project.heroImagePositionClass
          ? undefined
          : { objectPosition: project.heroObjectPosition ?? "50% 24%" }
      }
    />
  );

  return (
    <section
      id="case-study-hero"
      className="relative isolate -mt-14 overflow-hidden bg-[#121212] md:-mt-[72px]"
      aria-labelledby="case-study-title"
    >
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate="visible"
        variants={fadeUpVariants(reducedMotion, 16)}
      >
        {isAetna ? (
          <>
            <div className={aetnaStyles.background} aria-hidden="true" />
            <div className={aetnaStyles.layer}>{heroImage}</div>
          </>
        ) : (
          heroImage
        )}
        <div
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.82)_0%,rgba(8,8,8,0.36)_24%,rgba(8,8,8,0.24)_52%,rgba(8,8,8,0.86)_100%)]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.12),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_34%)]"
          aria-hidden="true"
        />
        {project.heroLeftFade ? (
          <div
            className={`absolute inset-0 bg-[linear-gradient(90deg,rgba(8,8,8,0.4)_0%,rgba(8,8,8,0.2)_34%,rgba(8,8,8,0.05)_56%,transparent_72%)] ${isAetna ? aetnaStyles.fade : ""}`}
            aria-hidden="true"
          />
        ) : null}
      </motion.div>

      <motion.div
        className={`relative z-10 mx-auto flex min-h-[60svh] ${SECTION_MAX} flex-col px-4 pb-10 pt-16 sm:px-8 sm:pb-16 sm:pt-24 md:min-h-[90svh] md:px-12 md:pb-20 md:pt-[96px]`}
        initial={false}
        animate="visible"
        variants={staggerContainerVariants(0.08)}
      >
        <motion.div variants={fadeUpVariants(reducedMotion, 10)}>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-[12px] font-medium text-white/88 transition-colors duration-200 hover:text-white focus:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#171717] sm:text-sm"
          >
            <span aria-hidden="true">←</span>
            Back to Work
          </Link>
        </motion.div>

        <div className="mt-auto max-w-[860px] pt-14 sm:pt-20 md:pt-24">
          <motion.p
            className="text-[12px] font-semibold uppercase tracking-[1.8px] text-white/78 sm:text-sm"
            variants={fadeUpVariants(reducedMotion, 16)}
          >
            {eyebrow}
          </motion.p>
          <motion.h1
            id="case-study-title"
            tabIndex={-1}
            className="mt-5 max-w-[16ch] text-[40px] font-medium leading-[0.92] tracking-[-1.4px] text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#171717] sm:text-[56px] sm:tracking-[-1.8px] md:text-[82px] md:tracking-[-2.4px]"
            variants={fadeUpVariants(reducedMotion, 16)}
          >
            {title}
          </motion.h1>
          <motion.p
            className="mt-5 max-w-[40rem] text-[15px] leading-[1.45] text-white/82 sm:text-[17px] md:text-[20px] md:leading-[1.4]"
            variants={fadeUpVariants(reducedMotion, 16)}
          >
            {specialization}
          </motion.p>
          <motion.p
            className="mt-4 text-[12px] font-semibold uppercase tracking-[1.8px] text-white/78 sm:text-[13px]"
            variants={fadeUpVariants(reducedMotion, 16)}
          >
            {hideRolePrefix ? (
              project.role
            ) : (
              <>
                Role <span className="font-semibold">·</span> {project.role}
              </>
            )}
          </motion.p>
          <motion.p
            className="mt-5 max-w-full whitespace-pre-line text-[16px] leading-[1.55] text-white/92 sm:text-[19px] sm:leading-[1.5] md:text-[25px] md:leading-[1.38]"
            variants={fadeUpVariants(reducedMotion, 16)}
          >
            {supportingLine}
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
}
