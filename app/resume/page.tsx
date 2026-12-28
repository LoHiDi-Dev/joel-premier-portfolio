import { Header } from "@/components/Header";
import { CTASection } from "@/components/CTASection";
import { ResumePageContent } from "@/components/ResumePageContent";

export const metadata = {
  title: "Résumé",
  description:
    "Online résumé for Joel Premier, Senior Product Designer in Dallas, Texas, covering UX strategy, enterprise SaaS, digital products, e-commerce, professional experience, and education.",
  alternates: { canonical: "/resume" },
  openGraph: {
    url: "/resume",
  },
};

export default function ResumePage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <ResumePageContent />
        <CTASection page="resume" />
      </main>
    </>
  );
}
