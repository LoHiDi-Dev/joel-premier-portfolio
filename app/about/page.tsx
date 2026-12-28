import { Header } from "@/components/Header";
import { AboutPageContent } from "@/components/AboutPageContent";

export const metadata = {
  title: "About",
  description:
    "I’m Joel Premier, a Senior Product Designer based in Dallas, Texas. I bring together design, strategy, and technology to create digital products that work better for people and businesses.",
  alternates: { canonical: "/about" },
  openGraph: {
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <AboutPageContent />
      </main>
    </>
  );
}
