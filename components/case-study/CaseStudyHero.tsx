"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import type { CaseStudy } from "@/lib/projects";
import { fadeUpVariants, staggerContainerVariants } from "@/lib/motion";
import aetnaStyles from "./AetnaHero.module.css";
import contrastStyles from "./HeroContrast.module.css";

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
        ) : project.slug === "tractor-supply-co" ? (
          <div className={contrastStyles.tractorLayer}>
            <div className={contrastStyles.tractorForeground}>{heroImage}</div>
          </div>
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
        className={`relative z-10 mx-auto flex w-full min-h-[60svh] page-gutter-contained flex-col pb-10 pt-[88px] sm:pb-16 sm:pt-[120px] md:min-h-[90svh] md:pb-20 md:pt-[120px] ${
          project.slug === "tractor-supply-co" ? contrastStyles.tractorContent : ""
        }`}
        initial={false}
        animate="visible"
        variants={staggerContainerVariants(0.08)}
      >
        <div
          className={`${contrastStyles.copy} ${
            isAetna ? contrastStyles.aetna : ""
          } ${project.slug === "ulta-beauty" ? contrastStyles.ulta : ""} mt-auto max-w-[860px] pt-14 sm:pt-20 md:pt-24`}
        >
          <motion.p
            className="text-[12px] font-semibold uppercase tracking-[1.8px] text-white sm:text-sm"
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
            className="mt-5 max-w-[40rem] text-[16px] leading-[1.45] text-white sm:text-[17px] md:text-[20px] md:leading-[1.4]"
            variants={fadeUpVariants(reducedMotion, 16)}
          >
            {specialization}
          </motion.p>
          <motion.p
            className="mt-4 text-[12px] font-semibold uppercase tracking-[1.8px] text-white sm:text-[13px]"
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
            className="mt-5 max-w-full whitespace-pre-line text-[16px] leading-[1.55] text-white sm:text-[19px] sm:leading-[1.5] md:text-[25px] md:leading-[1.38]"
            variants={fadeUpVariants(reducedMotion, 16)}
          >
            {supportingLine}
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
}
