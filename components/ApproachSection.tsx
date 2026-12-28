"use client";

import { useState } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { motion, AnimatePresence } from "framer-motion";
import { APPROACH_ITEMS } from "@/lib/projects";
import { SectionHeading } from "./SectionHeading";

export interface ApproachItem {
  title: string;
  description: string;
}

interface ApproachSectionProps {
  sectionId?: string;
  headingId?: string;
  title?: string;
  description?: string;
  items?: readonly ApproachItem[];
  itemIdPrefix?: string;
  cardLayout?: boolean;
}

export function ApproachSection({
  sectionId = "process",
  headingId = "approach-heading",
  title = "Designing for Clarity",
  description = "Combining product strategy, systems thinking, and technical fluency to simplify complex digital experiences.",
  items = APPROACH_ITEMS,
  itemIdPrefix = "approach-item",
  cardLayout = false,
}: ApproachSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const reducedMotion = useReducedMotion();

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id={sectionId}
      className="page-gutter pt-10 pb-14 sm:pt-14 sm:pb-20 md:pt-16 md:pb-24"
      aria-labelledby={headingId}
    >
      <div className="mx-auto max-w-[1280px] pt-10 sm:pt-10 md:pt-12">
        <div className="mb-6 text-center sm:mb-10 md:mb-16">
          <SectionHeading
            headingId={headingId}
            title={title}
            description={description}
            centered
          />
        </div>

        {/* Mobile only: accordion */}
        <div className="flex flex-col gap-2 md:hidden" role="list">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.title} role="listitem">
                <h3>
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    className="w-full rounded-[16px] text-left"
                    aria-expanded={isOpen}
                    aria-controls={
                      isOpen ? `${itemIdPrefix}-${index}` : undefined
                    }
                  >
                    <div className="flex items-start justify-between gap-4 rounded-[16px] border border-[#e5e5e5] bg-white px-4 py-4 transition-colors duration-200 hover:bg-[#f7f6f4] active:bg-[#f0eeec]">
                      <div className="flex items-start gap-3">
                        <span className="text-[16px] font-semibold leading-[1.3] tracking-[-0.3px] text-[#171717]">
                          {item.title}
                        </span>
                      </div>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{
                          duration: reducedMotion ? 0 : 0.2,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="mt-1 flex-shrink-0 text-[18px] leading-none text-[#525252]"
                        aria-hidden
                      >
                        ↓
                      </motion.span>
                    </div>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`${itemIdPrefix}-${index}`}
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        height: {
                          duration: reducedMotion ? 0 : 0.3,
                          ease: [0.22, 1, 0.36, 1],
                        },
                        opacity: { duration: reducedMotion ? 0 : 0.2 },
                      }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 pt-3">
                        <p className="whitespace-pre-line text-[16px] leading-[1.62] text-[#525252]">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Desktop: unchanged grid – hidden below md */}
        <div
          className={`hidden md:grid md:grid-cols-3 ${cardLayout ? "gap-6" : "md:gap-x-6 md:gap-y-8"}`}
          role="list"
        >
          {items.map((item) => (
            <div
              key={item.title}
              className={
                cardLayout
                  ? "h-full rounded-[20px] border border-[#e8e8e8] bg-[#fafafa] px-6 py-7 text-left"
                  : "mx-auto max-w-[18rem] text-center"
              }
              role="listitem"
            >
              <h3 className="text-[18px] font-medium leading-[1.25] tracking-[-0.2px] text-[#171717] md:text-[20px]">
                {item.title}
              </h3>
              <p className="mt-3 whitespace-pre-line text-[15px] leading-[1.62] text-[#525252] sm:text-[16px] md:text-[16px] md:leading-[1.6]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
