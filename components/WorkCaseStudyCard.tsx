"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import type { Project } from "@/lib/projects";
import { fadeUpVariants, MOTION, staggerContainerVariants } from "@/lib/motion";

interface WorkCaseStudyCardProps {
  project: Project;
  variant?: "feature" | "compact";
  reverse?: boolean;
  priority?: boolean;
}

export function WorkCaseStudyCard({
  project,
  variant = "feature",
  reverse = false,
  priority = false,
}: WorkCaseStudyCardProps) {
  const isFeature = variant === "feature";
  const reducedMotion = Boolean(useReducedMotion());
  const isComingSoon = project.status === "coming-soon";
  const role = project.homepageRole ?? project.role;
  const description =
    project.workDescription ?? project.homepageDescription ?? project.description;

  return (
    <motion.article
      aria-label={
        isComingSoon ? `${project.title} case study – coming soon` : undefined
      }
      className={
        isFeature
          ? "grid grid-cols-1 gap-5 sm:gap-7 lg:grid-cols-12 lg:items-center lg:gap-x-10 lg:gap-y-6"
          : "flex h-full flex-col gap-4 sm:gap-6"
      }
      initial={false}
      animate="visible"
      variants={fadeUpVariants(reducedMotion, 10)}
    >
      <motion.div
        className={`relative overflow-hidden rounded-[20px] border border-[#e5e5e5] bg-gradient-to-br from-[#f5f5f5] to-[#fafafa] shadow-[0_8px_24px_rgba(23,23,23,0.04)] ${
          isFeature
            ? `aspect-[16/11] w-full lg:col-span-7 ${reverse ? "lg:order-1" : "lg:order-2"}`
            : "aspect-[16/11] w-full"
        }`}
        variants={fadeUpVariants(reducedMotion, 10)}
      >
        <motion.div
          className="relative h-full w-full"
          whileHover={
            reducedMotion || isComingSoon
              ? undefined
              : { scale: MOTION.scale.image }
          }
          transition={{ duration: MOTION.duration.base, ease: MOTION.easeOut }}
        >
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            priority={priority}
            className="object-cover opacity-90"
            sizes={
              isFeature
                ? "(max-width: 1024px) 100vw, 58vw"
                : "(max-width: 768px) 100vw, 50vw"
            }
          />
        </motion.div>
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/10 to-transparent"
          aria-hidden="true"
        />

        {isComingSoon && (
          <div className="pointer-events-none absolute left-4 top-4">
            <span className="inline-flex items-center rounded-full border border-white/70 bg-white/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[1.8px] text-[#525252] backdrop-blur">
              Coming Soon
            </span>
          </div>
        )}
      </motion.div>

      <motion.div
        className={`flex flex-1 flex-col ${
          isFeature
            ? `lg:col-span-5 ${reverse ? "lg:order-2" : "lg:order-1"}`
            : ""
        }`}
        variants={staggerContainerVariants(0.06)}
      >
        <div className="flex flex-col">
          <motion.div
            className="mb-4 flex flex-col gap-2 sm:mb-5"
            variants={fadeUpVariants(reducedMotion, 10)}
          >
            <motion.h2
              className={`font-medium tracking-[-0.35px] text-[#171717] ${
                isFeature
                  ? "text-[28px] leading-[1.08] sm:text-[34px] md:text-[44px] md:leading-[1.06] md:tracking-[-0.9px]"
                  : "text-[24px] leading-[1.08] sm:text-[28px] md:text-[32px] md:tracking-[-0.7px]"
              }`}
            >
              {project.title}
            </motion.h2>
            <p
              className={`text-[15px] leading-[1.45] text-[#525252] ${
                isFeature ? "sm:text-[15px] md:text-[18px] md:leading-[1.4]" : "sm:text-[15px] md:text-[16px]"
              }`}
            >
              {project.specialization}
            </p>
          </motion.div>

          <motion.p
            className="mb-2 text-[14px] font-medium leading-[1.45] text-[#3d3d3d] sm:mb-3 md:text-base"
            variants={fadeUpVariants(reducedMotion, 10)}
          >
            {role}
          </motion.p>

          <motion.p
            className={`whitespace-pre-line text-[16px] leading-[1.6] text-[#3d3d3d] ${
              isFeature
                ? "mb-5 sm:mb-6 sm:leading-[1.58] md:text-[18px] md:leading-[1.55]"
                : "mb-6 sm:text-[16px] sm:leading-[1.6] md:text-[16px] md:leading-[1.58]"
            }`}
            variants={fadeUpVariants(reducedMotion, 10)}
          >
            {description}
          </motion.p>
        </div>

        {!isComingSoon && (
          <motion.div variants={fadeUpVariants(reducedMotion, 10)}>
            <Link
              href={`/work/${project.slug}`}
              aria-label={`View Case Study: ${project.companyName ?? project.title}`}
              className="group inline-flex min-h-11 items-center justify-center gap-1 rounded-full border border-[#171717] bg-white px-4 text-[13px] font-medium text-[#171717] transition-colors duration-200 hover:bg-[#171717] hover:text-white focus:bg-[#171717] focus:text-white focus:outline-none focus:ring-2 focus:ring-[#171717] focus:ring-offset-2 sm:min-h-11 sm:gap-2 sm:px-6 sm:text-[14px] md:min-h-14 md:px-8 md:text-base"
            >
              View Case Study
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-focus:translate-x-0.5"
              >
                →
              </span>
            </Link>
          </motion.div>
        )}
      </motion.div>
    </motion.article>
  );
}
