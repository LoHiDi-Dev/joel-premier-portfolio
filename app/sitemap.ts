import type { MetadataRoute } from "next";
import { ALL_CASE_STUDIES } from "@/lib/projects";
import { SITE_URL } from "@/lib/professional";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/about", "/resume", "/contact"].map((path) => ({
    url: `${SITE_URL}${path || "/"}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const caseStudies = ALL_CASE_STUDIES.filter((project) => project.status !== "coming-soon").map(
    (project) => ({
      url: `${SITE_URL}/work/${project.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    }),
  );

  return [...pages, ...caseStudies];
}
