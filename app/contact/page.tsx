import { Header } from "@/components/Header";
import { ContactPageContent } from "@/components/ContactPageContent";

export const metadata = {
  title: "Contact",
  description:
    "Contact Joel Premier, Senior Product Designer in Dallas, Texas, about senior product design, staff, lead, and UX strategy roles.",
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
