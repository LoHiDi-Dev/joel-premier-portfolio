import Link from "next/link";
import { Header } from "@/components/Header";
import { BackToTop } from "@/components/BackToTop";
import { ResumePageContent } from "@/components/ResumePageContent";
import { ResumeDownloadLink } from "@/components/ResumeDownloadLink";
import { CTA, IDENTITY, PROFESSIONAL_SUMMARY } from "@/lib/professional";
import { CTA_ARROW_CLASS, CTA_BUTTON_CLASS } from "@/lib/cta-styles";

export const metadata = {
  title: "Résumé",
  description: PROFESSIONAL_SUMMARY,
  alternates: { canonical: "/resume" },
  openGraph: {
    url: "/resume",
  },
};

export default function ResumePage() {
  return (
    <>
      <Header />
      <main>
        <section
          className="px-3 pt-12 pb-0 sm:px-6 sm:pt-20 sm:pb-0 md:px-16 md:pt-24 md:pb-0"
          aria-labelledby="resume-heading"
        >
          <ResumePageContent />
        </section>

        <section
          className="border-t border-[#242424] bg-[#171717] px-4 py-16 text-white sm:px-8 sm:py-20 md:px-12 md:py-24"
          aria-labelledby="resume-endcap-title"
        >
          <div className="mx-auto max-w-[1280px]">
            <div className="mx-auto max-w-[896px] text-center">
              <p className="text-[12px] font-semibold uppercase tracking-[1.8px] text-white/72 sm:text-sm">
                RÉSUMÉ
              </p>
              <h2
                id="resume-endcap-title"
                className="mt-6 max-w-[20ch] text-[42px] font-medium leading-[0.94] tracking-[-1.3px] text-white sm:text-[56px] sm:tracking-[-1.8px] md:text-[72px] md:tracking-[-2px]"
              >
                The experience
                <br />
                in one place
              </h2>
              <p className="mx-auto mt-5 max-w-[36rem] text-[14px] leading-[1.6] text-[#c7c7c7] sm:mt-6 sm:text-[16px] sm:leading-[1.58] md:max-w-[40rem] md:text-[18px] md:leading-[1.56]">
                {IDENTITY.role} with {IDENTITY.yearsOfExperience} years of experience.
                Download the authoritative résumé or review the case studies behind the work.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:mt-9 sm:gap-4">
                <ResumeDownloadLink
                  placement="resume-endcap"
                  className={CTA_BUTTON_CLASS.primaryDark}
                >
                  {CTA.downloadResume}
                  <span aria-hidden="true" className={CTA_ARROW_CLASS}>
                    →
                  </span>
                </ResumeDownloadLink>
                <Link href="/work" className={CTA_BUTTON_CLASS.secondaryDark}>
                  {CTA.exploreWork}
                  <span aria-hidden="true" className={CTA_ARROW_CLASS}>
                    →
                  </span>
                </Link>
                <Link href="/contact" className={CTA_BUTTON_CLASS.textDark}>
                  {CTA.getInTouch}
                  <span aria-hidden="true" className={CTA_ARROW_CLASS}>
                    →
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </section>
        <BackToTop />
      </main>
    </>
  );
}
