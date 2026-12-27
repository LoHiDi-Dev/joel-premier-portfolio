"use client";

import { SECTION_MAX } from "./constants";

interface InlineBackToTopProps {
  onClick: () => void;
}

export function InlineBackToTop({ onClick }: InlineBackToTopProps) {
  return (
    <div className="bg-[#f7f6f4] px-4 pb-10 sm:px-8 sm:pb-12 md:px-12 md:pb-14">
      <div className={`mx-auto flex ${SECTION_MAX} justify-end`}>
        <button
          type="button"
          onClick={onClick}
          className="group inline-flex min-h-11 items-center gap-1.5 text-[13px] font-medium text-[#171717] transition-colors duration-200 hover:underline hover:underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2 sm:text-sm"
        >
          Back to top ↑
        </button>
      </div>
    </div>
  );
}
