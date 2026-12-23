import { EXPERIENCE } from "@/lib/resume-data";

export function ExperienceAccordion() {
  return (
    <div>
      {EXPERIENCE.map((entry, index) => (
        <article
          key={entry.id}
          className={index > 0 ? "mt-10 border-t border-[#e5e5e5] pt-10" : ""}
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
            <div>
              <h3 className="text-[20px] font-semibold leading-[1.15] tracking-[-0.4px] text-[#171717] md:text-[24px]">
                {entry.company}
              </h3>
              <p className="mt-1 text-[12px] font-semibold uppercase tracking-[1.8px] text-[#525252]">
                {entry.title}
              </p>
              <p className="mt-0.5 text-[13px] leading-[1.5] text-[#737373]">
                {entry.location}
              </p>
            </div>
            <p className="text-[13px] leading-[1.5] text-[#737373] sm:flex-shrink-0 sm:pt-1 sm:text-right">
              {entry.dates}
            </p>
          </div>
          <ul className="mt-6 space-y-3">
            {entry.bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex gap-3 text-[15px] leading-[1.62] text-[#3d3d3d] md:text-[16px]"
              >
                <span className="mt-[0.4em] flex-shrink-0 text-[12px] text-[#525252]">
                  –
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
