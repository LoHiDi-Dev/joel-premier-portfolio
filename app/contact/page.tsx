import { Header } from "@/components/Header";
import { ContactPageContent } from "@/components/ContactPageContent";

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
      <main>
        <ContactPageContent />
      </main>
    </>
  );
}
