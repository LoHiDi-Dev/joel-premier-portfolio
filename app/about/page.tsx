import { Header } from "@/components/Header";
import { AboutPageContent } from "@/components/AboutPageContent";

export const metadata = {
  title: "About",
  description:
    "Joel Premier is a Dallas-based Senior Product Designer with 12+ years of experience across information architecture, UX strategy, digital commerce, healthcare, and enterprise SaaS.",
  alternates: { canonical: "/about" },
  openGraph: {
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <AboutPageContent />
      </main>
    </>
  );
}
