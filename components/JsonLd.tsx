import { IDENTITY, PROFESSIONAL_SUMMARY, SITE_URL } from "@/lib/professional";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: IDENTITY.legalName,
    alternateName: IDENTITY.brandName,
    jobTitle: IDENTITY.role,
    description: PROFESSIONAL_SUMMARY,
    email: IDENTITY.email,
    telephone: IDENTITY.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dallas",
      addressRegion: "TX",
      addressCountry: "US",
    },
    url: SITE_URL,
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${IDENTITY.brandName} Portfolio`,
    url: SITE_URL,
    description: PROFESSIONAL_SUMMARY,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
    </>
  );
}
