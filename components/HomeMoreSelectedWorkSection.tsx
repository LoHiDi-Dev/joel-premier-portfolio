"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectSupportCard } from "@/components/ProjectSupportCard";
import { ADDITIONAL_PROJECTS } from "@/lib/projects";
import { fadeUpVariants } from "@/lib/motion";

export function HomeMoreSelectedWorkSection() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <section
      className="bg-[#f7f6f4] page-gutter pt-8 pb-10 sm:pt-10 sm:pb-12 md:pt-12 md:pb-16"
      aria-labelledby="more-selected-work-heading"
    >
      <div className="mx-auto max-w-[1280px] border-t border-[#e8e8e8] pt-8 sm:pt-10 md:pt-12">
        <motion.div
          className="motion-reveal mb-6 sm:mb-10 md:mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUpVariants(reducedMotion, 16)}
        >
          <SectionHeading
            headingId="more-selected-work-heading"
            title="More Selected Work"
            description="A broader look at my work across healthcare, retail, and travel, addressing distinct user needs and business challenges."
            editorialDescription
          />
        </motion.div>

        <div className="grid gap-10 sm:grid-cols-2 sm:gap-8 md:grid-cols-3 md:gap-6">
          {ADDITIONAL_PROJECTS.map((project) => (
            <ProjectSupportCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
