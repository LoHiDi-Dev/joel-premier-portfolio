"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectFeatureCard } from "@/components/ProjectFeatureCard";
import { FEATURED_PROJECTS } from "@/lib/projects";
import { fadeUpVariants } from "@/lib/motion";

export function HomeFeaturedWorkSection() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <section
      id="work"
      className="page-gutter pt-12 pb-8 sm:pt-20 sm:pb-12 md:pt-24 md:pb-16"
      aria-labelledby="featured-work-heading"
    >
      <div className="mx-auto max-w-[1280px]">
        <motion.div
          className="motion-reveal mb-6 sm:mb-8 md:mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUpVariants(reducedMotion, 16)}
        >
          <SectionHeading
            headingId="featured-work-heading"
            title="Featured Work"
            description="A selection of work exploring how product strategy, thoughtful design, and technology come together to solve complex challenges."
            editorialDescription
          />
        </motion.div>

        <div className="flex flex-col gap-10 sm:gap-16 md:gap-20">
          {FEATURED_PROJECTS.slice(0, 2).map((project, index) => (
            <ProjectFeatureCard
              key={project.slug}
              project={project}
              priority={index === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
