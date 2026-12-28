import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HomeFeaturedWorkSection } from "@/components/HomeFeaturedWorkSection";
import { HomeMoreSelectedWorkSection } from "@/components/HomeMoreSelectedWorkSection";
import { ApproachSection } from "@/components/ApproachSection";
import { CTASection } from "@/components/CTASection";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <HomeFeaturedWorkSection />
        <HomeMoreSelectedWorkSection />
        <ApproachSection />
        <CTASection page="home" />
      </main>
    </>
  );
}
