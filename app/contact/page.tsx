import { Header } from "@/components/Header";
import { ContactPageContent } from "@/components/ContactPageContent";
import { CTASection } from "@/components/CTASection";

export const metadata = {
  title: "Contact",
  description:
    "Contact Joel Premier, Senior Product Designer in Dallas, Texas, about product design, UX strategy, design leadership, contract, and international consulting opportunities.",
  alternates: { canonical: "/contact" },
  openGraph: {
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <ContactPageContent />
        <CTASection page="contact" />
      </main>
    </>
  );
}
