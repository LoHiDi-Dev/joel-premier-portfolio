import { Header } from "@/components/Header";
import { WorkPageContent } from "@/components/WorkPageContent";

export const metadata = {
  title: "Work",
  description:
    "Selected product design case studies by Joel Premier across Jillamy, Ulta Beauty, Tractor Supply Company, Aetna, and American Airlines.",
  alternates: { canonical: "/work" },
  openGraph: {
    url: "/work",
  },
};

export default function WorkPage() {
  return (
    <>
      <Header />
      <WorkPageContent />
    </>
  );
}
