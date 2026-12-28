"use client";

import { motion } from "framer-motion";
import { LABEL_CLASS } from "./constants";
import { caseStudySectionViewport, fadeUpVariants, staggerContainerVariants } from "@/lib/motion";

interface CaseStudyMetaRowProps {
  items: Array<{
    label: string;
    value: string;
  }>;
  reducedMotion: boolean;
  columns?: 3 | 4;
}

export function CaseStudyMetaRow({
  items,
  reducedMotion,
  columns = 3,
}: CaseStudyMetaRowProps) {
  const gridCols = columns === 4 ? "sm:grid-cols-2 md:grid-cols-4" : "md:grid-cols-3";
  return (
    <motion.section
      className="motion-reveal border-b border-[#e5e5e5] bg-white"
      initial="hidden"
      whileInView="visible"
      viewport={caseStudySectionViewport}
      variants={staggerContainerVariants(0.06)}
      aria-label="Project metadata"
    >
      <div className={`mx-auto grid w-full gap-4 page-gutter-contained py-6 sm:py-8 ${gridCols} md:gap-6 md:py-10`}>
        {items.map((item) => (
          <motion.div
            key={item.label}
            className="rounded-[24px] border border-[#e5e5e5] bg-[#fafafa] px-4 py-4 sm:px-5 sm:py-5"
            variants={fadeUpVariants(reducedMotion, 10)}
          >
            <p className={LABEL_CLASS}>
              {item.label}
            </p>
            <p className="mt-3 whitespace-pre-line text-[15px] leading-[1.6] text-[#171717]">
              {item.value}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
