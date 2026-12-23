import type { Metadata } from "next";
import Script from "next/script";
import { Inter } from "next/font/google";
import { Footer } from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://joel-premier-portfolio.vercel.app"),
  title: {
    default: "Joel Premier | Senior Product Designer | Open to New Opportunities",
    template: "%s | Joel Premier",
  },
  description:
    "Senior Product Designer with 12+ years of experience across enterprise SaaS, e-commerce, healthcare and travel.",
  openGraph: {
    title: "Joel Premier | Senior Product Designer | Open to New Opportunities",
    description:
      "Senior Product Designer specializing in UX strategy, digital products, enterprise SaaS and e-commerce.",
    type: "website",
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
        <div className="min-h-screen flex-1">{children}</div>
        <Footer />
        {process.env.NODE_ENV === "production" && (
          <Script src="/_vercel/insights/script.js" strategy="afterInteractive" defer />
        )}
      </body>
    </html>
  );
}
