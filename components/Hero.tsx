"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useAnimationControls } from "framer-motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { MOTION } from "@/lib/motion";
import { CTA, HERO_SUPPORTING_COPY } from "@/lib/professional";
import { trackRecruitmentEvent } from "@/lib/analytics/client";

export function Hero() {
  const reducedMotion = Boolean(useReducedMotion());
  const productDesignChipControls = useAnimationControls();
  const highlightControls = useAnimationControls();
  const uxWritingChipControls = useAnimationControls();

  useEffect(() => {
    let isCancelled = false;

    const runSequence = async () => {
      if (
        reducedMotion ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        productDesignChipControls.set({ opacity: 1, x: 0, y: 0, scale: 1 });
        highlightControls.set({ opacity: 1, scale: 1 });
        uxWritingChipControls.set({ opacity: 1, x: 0, y: 0, scale: 1 });
        return;
      }

      const viewportWidth = window.innerWidth;
      const productDesignChipOffset =
        viewportWidth < 640
          ? { x: 42, y: 30, scale: 0.95 }
          : viewportWidth < 1024
            ? { x: 68, y: 42, scale: 0.945 }
            : { x: 92, y: 12, scale: 0.94 };
      const uxWritingChipOffset =
        viewportWidth < 640
          ? { x: 8, y: 8, scale: 0.985 }
          : viewportWidth < 1024
            ? { x: 10, y: 9, scale: 0.982 }
            : { x: -12, y: 10, scale: 0.98 };
      const pause = (duration: number) =>
        new Promise<void>((resolve) => {
          window.setTimeout(resolve, duration);
        });

      productDesignChipControls.set({ opacity: 0, ...productDesignChipOffset });
      highlightControls.set({ opacity: 0, scale: 1.01 });
      uxWritingChipControls.set({ opacity: 0, ...uxWritingChipOffset });

      await uxWritingChipControls.start({
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        transition: {
          duration: 1.16,
          ease: MOTION.easeOut,
        },
      });

      if (isCancelled) {
        return;
      }

      await pause(90);

      if (isCancelled) {
        return;
      }

      await highlightControls.start({
        opacity: 1,
        scale: 1,
        transition: {
          duration: 0.38,
          ease: MOTION.easeOut,
        },
      });

      if (isCancelled) {
        return;
      }

      await pause(80);

      if (isCancelled) {
        return;
      }

      await productDesignChipControls.start({
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        transition: {
          duration: 0.78,
          ease: MOTION.easeOut,
        },
      });
    };

    void runSequence();

    return () => {
      isCancelled = true;
    };
  }, [
    highlightControls,
    productDesignChipControls,
    reducedMotion,
    uxWritingChipControls,
  ]);

  return (
    <section
      id="hero"
      className="relative overflow-x-hidden overflow-y-visible bg-gradient-to-b from-[#f5f5f5] via-white to-[#fafafa] px-4 pt-14 pb-20 sm:px-6 sm:pt-20 sm:pb-28 md:pt-24 md:pb-32"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto max-w-[1104px]">
        <h1
          id="hero-heading"
          className="relative mx-auto flex max-w-[980px] flex-col items-center text-center"
        >
          <span className="block text-[32px] font-medium leading-[0.98] tracking-[-1.2px] text-[#171717] sm:text-5xl md:text-[min(72px,7vw)] lg:text-[min(96px,8.8vw)] lg:leading-[105px]">
            Designing complex
          </span>

          <span className="relative mt-0.5 inline-block sm:mt-0.5 md:mt-1 lg:mt-1">
            <span className="relative inline-block shrink-0 border-2 border-transparent px-1 pt-px pb-1 text-[32px] font-medium leading-[0.98] tracking-[-1.2px] text-[#171717] sm:px-1.5 sm:pb-1.5 sm:text-5xl md:px-2 md:pb-2 md:text-[min(72px,7vw)] lg:px-2.5 lg:pb-2 lg:text-[min(96px,8.8vw)]">
              <motion.span
                aria-hidden="true"
                className="hero-decoration pointer-events-none absolute inset-[-2px] border-2 border-[#8b5cf6]"
                initial={{ opacity: reducedMotion ? 1 : 0, scale: reducedMotion ? 1 : 1.01 }}
                animate={highlightControls}
              />
              <span className="relative">products</span>
            </span>

            <motion.div
              aria-hidden="true"
              className="hero-decoration pointer-events-none absolute left-[calc(100%+20px)] top-[32px] hidden h-auto w-[110px] object-contain object-left lg:block"
              initial={{ opacity: reducedMotion ? 1 : 0, x: reducedMotion ? 0 : 88, y: reducedMotion ? 0 : 12, scale: reducedMotion ? 1 : 0.94 }}
              animate={productDesignChipControls}
            >
              <Image
                src="/hero-chip-product-design.png"
                alt=""
                aria-hidden
                priority
                width={120}
                height={40}
              />
            </motion.div>

            <motion.div
              aria-hidden="true"
              className="hero-decoration pointer-events-none absolute right-[calc(100%+20px)] top-[32px] hidden h-auto w-[108px] object-contain object-left lg:block"
              initial={{ opacity: reducedMotion ? 1 : 0, x: reducedMotion ? 0 : -12, y: reducedMotion ? 0 : 10, scale: reducedMotion ? 1 : 0.98 }}
              animate={uxWritingChipControls}
            >
              <Image
                src="/hero-chip-ux-writing.png"
                alt=""
                aria-hidden
                width={110}
                height={36}
              />
            </motion.div>
          </span>

          <span className="mt-0.5 block text-[32px] font-medium leading-[0.98] tracking-[-1.2px] text-[#525252] sm:mt-0.5 sm:whitespace-nowrap sm:text-5xl md:mt-1 md:text-[min(72px,7vw)] lg:text-[min(96px,8.8vw)] lg:leading-[105px]">
            people can actually use
          </span>
        </h1>

        <p className="mx-auto mt-4 max-w-[780px] text-center text-[16px] leading-[1.55] text-[#525252] sm:mt-3 sm:text-base sm:leading-[1.6] md:mt-4 md:text-2xl md:leading-[1.5]">
          {HERO_SUPPORTING_COPY}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:mt-5 sm:gap-4 md:mt-6">
          <Link
            href="/work"
            className="group flex min-h-11 items-center justify-center gap-1 rounded-full bg-[#171717] px-4 text-[13px] font-medium text-white shadow-sm transition-opacity duration-200 hover:opacity-90 focus:opacity-90 focus:outline-none focus:ring-2 focus:ring-[#171717] focus:ring-offset-2 sm:min-h-11 sm:px-6 sm:text-[14px] md:min-h-14 md:px-8 md:text-base"
          >
            {CTA.exploreWork}
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-focus:translate-x-0.5"
            >
              →
            </span>
          </Link>
          <Link
            href="/resume"
            className="group flex min-h-11 items-center justify-center gap-1 rounded-full border border-[#171717] bg-white px-4 text-[13px] font-medium text-[#171717] transition-colors duration-200 hover:bg-[#171717] hover:text-white focus:bg-[#171717] focus:text-white focus:outline-none focus:ring-2 focus:ring-[#171717] focus:ring-offset-2 sm:min-h-11 sm:gap-2 sm:px-6 sm:text-[14px] md:min-h-14 md:px-8 md:text-base"
            onClick={() => {
              trackRecruitmentEvent(
                "resume_view",
                { pageId: "home", placement: "hero" },
                { onceKey: "resume_view:hero" },
              );
            }}
          >
            {CTA.viewResume}
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-focus:translate-x-0.5"
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
