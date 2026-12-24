import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";

interface ProjectSupportCardProps {
  project: Project;
}

export function ProjectSupportCard({ project }: ProjectSupportCardProps) {
  const isComingSoon = project.status === "coming-soon";
  const description = project.homepageDescription ?? project.description;

  return (
    <article
      className="row-span-5 grid h-full grid-rows-subgrid gap-0"
      aria-label={isComingSoon ? `${project.title} case study – coming soon` : undefined}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#f5f5f5] to-[#fafafa] md:rounded-2xl">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          className="object-cover opacity-90"
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/10 to-transparent"
          aria-hidden="true"
        />
        {isComingSoon && (
          <div className="pointer-events-none absolute left-3 top-3 sm:left-4 sm:top-4">
            <span className="inline-flex items-center rounded-full border border-white/70 bg-white/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[1.8px] text-[#525252] backdrop-blur">
              Coming Soon
            </span>
          </div>
        )}
      </div>

      <h3 className="mt-4 text-base font-medium tracking-[-0.2px] text-[#171717] sm:mt-5 sm:text-lg md:text-3xl">
        {project.title}
      </h3>
      <p className="mt-1 text-[13px] font-medium leading-[1.45] text-[#525252] sm:text-sm md:text-base">
        {project.role}
      </p>

      <p className="mt-2 text-sm leading-[1.5] text-[#404040] sm:text-sm md:text-lg md:leading-[1.55]">
        {description}
      </p>

      {!isComingSoon ? (
        <Link
          href={`/work/${project.slug}`}
          className="group mt-auto inline-flex items-center gap-1 self-end pt-4 text-[12px] font-medium text-[#171717] transition-opacity hover:opacity-80 focus:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2 sm:text-xs md:gap-2 md:text-base"
        >
          View Case Study
          <span
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-focus:translate-x-0.5"
          >
            →
          </span>
        </Link>
      ) : (
        <span />
      )}
    </article>
  );
}
