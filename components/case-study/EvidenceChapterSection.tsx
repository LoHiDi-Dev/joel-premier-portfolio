"use client";

import { motion } from "framer-motion";
import { fadeUpVariants, staggerContainerVariants } from "@/lib/motion";
import { LABEL_CLASS, BODY_CLASS, EVIDENCE_ASPECT } from "./constants";
import { ScreenshotFrame } from "./ScreenshotFrame";
import type { EvidenceChapter } from "./types";

interface EvidenceChapterSectionProps {
  chapter: EvidenceChapter;
  chapterIndex: number;
  reducedMotion: boolean;
  onOpenLightbox: (chapterIndex: number, imageIndex: number) => void;
}

export function EvidenceChapterSection({
  chapter,
  chapterIndex,
  reducedMotion,
  onOpenLightbox,
}: EvidenceChapterSectionProps) {
  const visualCount = chapter.visuals.length;
  const isSingleVisual = visualCount === 1;
  const isMultiVisual = visualCount > 1;
  const isTextOnly = visualCount === 0;

  return (
    <motion.article
      className={
        isSingleVisual
          ? "grid gap-8 border-t border-[#ebebeb] pt-8 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-start md:gap-10 md:pt-12 lg:gap-12"
          : isTextOnly
            ? "border-t border-[#ebebeb] pt-8 md:pt-12"
            : "grid gap-6 border-t border-[#ebebeb] pt-8 md:gap-10 md:pt-12 xl:grid-cols-[minmax(0,0.28fr)_minmax(0,0.72fr)] xl:gap-16"
      }
      variants={staggerContainerVariants(0.06)}
    >
      <motion.div variants={fadeUpVariants(reducedMotion, 10)}>
        <p className={LABEL_CLASS}>{chapter.label}</p>
        <h3 className="mt-5 text-[24px] font-medium leading-[1.08] tracking-[-0.55px] text-[#171717] sm:text-[28px] md:text-[32px] md:tracking-[-0.8px]">
          {chapter.title}
        </h3>
        <div
          className={`mt-5 space-y-4 ${
            isSingleVisual || isTextOnly ? "max-w-[46rem]" : "max-w-[46rem] xl:max-w-[30rem]"
          }`}
        >
          {chapter.paragraphs.map((paragraph) => (
            <p key={paragraph} className={BODY_CLASS}>
              {paragraph}
            </p>
          ))}
        </div>
      </motion.div>
      {!isTextOnly && (
        <motion.div
          className={isMultiVisual ? "grid gap-6 md:grid-cols-2 md:gap-8" : "min-w-0"}
          variants={staggerContainerVariants(0.06)}
        >
          {chapter.visuals.map((visual, imageIndex) => (
            <ScreenshotFrame
              key={`${chapter.label}-${visual.src}-${imageIndex}`}
              {...visual}
              aspectClass={visual.aspectClass ?? EVIDENCE_ASPECT}
              sizes={
                isSingleVisual
                  ? "(max-width: 767px) 100vw, 40vw"
                  : "(max-width: 768px) 100vw, 48vw"
              }
              onLightboxOpen={() => onOpenLightbox(chapterIndex, imageIndex)}
            />
          ))}
        </motion.div>
      )}
    </motion.article>
  );
}
