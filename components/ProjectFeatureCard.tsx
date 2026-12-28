"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import type { Project } from "@/lib/projects";
import { fadeUpVariants, staggerContainerVariants } from "@/lib/motion";

interface ProjectFeatureCardProps {
  project: Project;
  priority?: boolean;
}

export function ProjectFeatureCard({
  project,
  priority = false,
}: ProjectFeatureCardProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const imageRef = useRef<HTMLDivElement | null>(null);
  const isComingSoon = project.status === "coming-soon";
  const role = project.homepageRole ?? project.role;
  const description = project.homepageDescription ?? project.description;

  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  });

  const imageOpacity = useTransform(scrollYProgress, [0, 0.18, 0.82, 1], [0, 1, 1, 0]);
  const imageY = useTransform(scrollYProgress, [0, 0.18, 0.82, 1], [16, 0, 0, 8]);
  const imageScale = useTransform(scrollYProgress, [0, 0.18, 1], [1.02, 1, 1]);

  return (
    <article className="flex flex-col gap-4 sm:gap-8 md:gap-12">
      <motion.div
        ref={imageRef}
        className="featured-project-image relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-[#e5e5e5] bg-gradient-to-br from-[#f5f5f5] to-[#fafafa] shadow-[0_8px_24px_rgba(23,23,23,0.04)]"
        style={
          reducedMotion
            ? { opacity: 1, y: 0, scale: 1, transform: "none" }
            : {
                opacity: imageOpacity,
                y: imageY,
                scale: imageScale,
              }
        }
      >
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          priority={priority}
          className="object-cover opacity-90"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1280px"
        />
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
        className="motion-reveal flex flex-col"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={staggerContainerVariants(0.06)}
      >
        <motion.div
          className="mb-4 flex flex-col gap-2 sm:mb-5"
          variants={fadeUpVariants(reducedMotion, 10)}
        >
          <h3 className="text-[28px] font-medium leading-[1.02] tracking-[-0.8px] text-[#171717] sm:text-[34px] md:text-[44px] md:tracking-[-1.1px]">
            {project.title}
          </h3>
          <p className="max-w-[48rem] text-[15px] leading-[1.45] text-[#525252] md:text-[18px] md:leading-[1.4]">
            {project.specialization}
          </p>
        </motion.div>

        <motion.p
          className="mb-2 text-[14px] font-medium leading-[1.45] text-[#525252] sm:mb-3 md:text-base"
          variants={fadeUpVariants(reducedMotion, 10)}
        >
          {role}
        </motion.p>

        <motion.p
          className="mb-5 max-w-[60rem] whitespace-pre-line text-[16px] leading-[1.6] text-[#3d3d3d] sm:mb-6 sm:leading-[1.58] md:text-[18px] md:leading-[1.55]"
          variants={fadeUpVariants(reducedMotion, 10)}
        >
          {description}
        </motion.p>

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
    </article>
  );
}
