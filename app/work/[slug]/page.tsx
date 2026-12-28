import { notFound } from "next/navigation";
import { CaseStudyPageTemplate } from "@/components/case-study/CaseStudyPageTemplate";
import { Header } from "@/components/Header";
import {
  ALL_CASE_STUDIES,
  getNextCaseStudy,
  getProjectBySlug,
} from "@/lib/projects";
import { getCaseStudyPageConfig } from "@/lib/case-study-configs";
import { SITE_URL } from "@/lib/professional";

export function generateStaticParams() {
  return ALL_CASE_STUDIES.map((project) => ({ slug: project.slug }));
}

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  const canonical = `/work/${project.slug}`;
  return {
    title: `${project.title}`,
    description: project.description,
    alternates: { canonical },
    openGraph: {
      title: `${project.title} | Joel Premier`,
      description: project.description,
      url: `${SITE_URL}${canonical}`,
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const nextProject = getNextCaseStudy(slug);

  if (!project || project.status === "coming-soon" || !nextProject) {
    notFound();
  }

  const config = getCaseStudyPageConfig(project);

  return (
    <>
      <Header heroOverlay />
      <main id="main-content" className="min-h-screen bg-white">
        <CaseStudyPageTemplate
          project={project}
          nextProject={nextProject}
          config={config}
        />
      </main>
    </>
  );
}
