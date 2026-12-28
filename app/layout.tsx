import type { Metadata } from "next";
import { Suspense } from "react";
import { Inter } from "next/font/google";
import { Footer } from "@/components/Footer";
import { AnalyticsProvider } from "@/components/AnalyticsProvider";
import { JsonLd } from "@/components/JsonLd";
import { SkipLink } from "@/components/SkipLink";
import { IDENTITY, SITE_URL } from "@/lib/professional";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const title = "Joel Premier | Senior Product Designer | UX Strategy & Digital Products";
const description =
  "Joel Premier is a Dallas-based Senior Product Designer with experience across enterprise SaaS, e-commerce, healthcare and travel. Explore selected work, professional experience and product design expertise.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: "%s | Joel Premier",
  },
  description,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title,
    description,
    type: "website",
    url: SITE_URL,
    siteName: `${IDENTITY.brandName} Portfolio`,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} flex min-h-screen flex-col overflow-x-hidden font-sans antialiased`}
      >
        <JsonLd />
        <SkipLink />
        <div className="min-h-screen flex-1">{children}</div>
        <Footer />
        <Suspense fallback={null}>
          <AnalyticsProvider />
        </Suspense>
      </body>
    </html>
  );
}
