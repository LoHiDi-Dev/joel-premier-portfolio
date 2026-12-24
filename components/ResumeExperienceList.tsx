import Link from "next/link";
import { CTA } from "@/lib/professional";
import { EXPERIENCE } from "@/lib/resume-data";

const CASE_STUDY_LINK_CLASS =
  "group mt-5 inline-flex items-center gap-1 text-[12px] font-medium text-[#171717] transition-opacity hover:opacity-80 focus:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2 sm:text-xs md:gap-2 md:text-base";

export function ResumeExperienceList() {
  return (
    <div>
      {EXPERIENCE.map((entry, index) => (
        <article
          key={entry.id}
          className={index > 0 ? "mt-8 border-t border-[#e5e5e5] pt-8 sm:mt-10 sm:pt-10" : ""}
        >
          <div className="flex flex-col gap-1 md:flex-row md:items-start md:justify-between md:gap-8">
            <div className="min-w-0">
              <h3 className="text-[24px] font-medium leading-[1.12] tracking-[-0.45px] text-[#171717] sm:text-[26px] md:text-[28px] md:tracking-[-0.6px]">
                {entry.company}
              </h3>
              <p className="mt-1.5 text-[16px] font-medium leading-[1.4] text-[#171717] sm:text-[17px]">
                {entry.title}
              </p>
              <p className="mt-1 text-[14px] leading-[1.5] text-[#525252] md:hidden">
                {entry.dates}
              </p>
              <p className="mt-0.5 text-[14px] leading-[1.5] text-[#737373] md:mt-1">
                {entry.location}
              </p>
            </div>
            <p className="hidden shrink-0 pt-1 text-right text-[14px] leading-[1.5] text-[#525252] md:block">
              {entry.dates}
            </p>
          </div>
          <p className="mt-3 text-[13px] font-medium leading-[1.5] text-[#525252] sm:text-[14px]">
            {entry.industry}
          </p>
          <ul className="mt-5 space-y-4">
            {entry.bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex gap-3 text-[15px] leading-[1.7] text-[#3d3d3d] md:text-[16px] md:leading-[1.68]"
              >
                <span className="mt-[0.45em] flex-shrink-0 text-[12px] text-[#525252]">–</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
          <Link
            href={`/work/${entry.caseStudySlug}`}
            aria-label={`${CTA.viewCaseStudy}: ${entry.company}`}
            className={CASE_STUDY_LINK_CLASS}
          >
            {CTA.viewCaseStudy}
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-focus:translate-x-0.5"
            >
              →
            </span>
          </Link>
        </article>
      ))}
    </div>
  );
}
