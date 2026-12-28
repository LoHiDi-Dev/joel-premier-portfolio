export const CTA_ARROW_CLASS =
  "transition-transform duration-200 group-hover:translate-x-0.5 group-focus:translate-x-0.5";

export const CTA_BUTTON_CLASS = {
  primaryLight:
    "group inline-flex min-h-11 items-center justify-center gap-1 rounded-full bg-[#171717] px-4 text-[13px] font-medium text-white shadow-sm transition-opacity duration-200 hover:opacity-90 focus:opacity-90 focus:outline-none focus:ring-2 focus:ring-[#171717] focus:ring-offset-2 sm:min-h-11 sm:gap-2 sm:px-6 sm:text-[14px] md:min-h-14 md:px-8 md:text-base",
  secondaryLight:
    "group inline-flex min-h-11 items-center justify-center gap-1 rounded-full border border-[#171717] bg-white px-4 text-[13px] font-medium text-[#171717] transition-colors duration-200 hover:bg-[#171717] hover:text-white focus:bg-[#171717] focus:text-white focus:outline-none focus:ring-2 focus:ring-[#171717] focus:ring-offset-2 sm:min-h-11 sm:gap-2 sm:px-6 sm:text-[14px] md:min-h-14 md:px-8 md:text-base",
  primaryDark:
    "group inline-flex min-h-11 items-center justify-center gap-1 rounded-full bg-white px-4 text-[13px] font-medium text-[#171717] transition-opacity duration-200 hover:opacity-90 focus:opacity-90 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#171717] sm:min-h-11 sm:px-6 sm:text-[14px] md:min-h-14 md:px-8 md:text-base",
  secondaryDark:
    "group inline-flex min-h-11 items-center justify-center gap-1 rounded-full border border-white bg-transparent px-4 text-[13px] font-medium text-white transition-colors duration-200 hover:bg-white/10 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#171717] sm:min-h-11 sm:gap-2 sm:px-6 sm:text-[14px] md:min-h-14 md:px-8 md:text-base",
  textDark:
    "group inline-flex min-h-11 items-center gap-1 text-[13px] font-medium text-white/80 transition-colors duration-200 hover:text-white hover:underline hover:underline-offset-4 focus:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#171717] sm:text-sm",
} as const;
