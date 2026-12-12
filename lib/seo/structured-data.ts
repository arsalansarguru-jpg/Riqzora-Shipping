import { BRAND } from "@/lib/data/brand";

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND.name,
    url: BRAND.domain,
    logo: `${BRAND.domain}/brand/riqzora-primary.png`,
    email: BRAND.email,
    description:
      "Dubai-based shipping and logistics solutions company coordinating international sea freight, air freight, freight forwarding, customs clearance, warehousing, and project cargo through partner networks.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dubai",
      addressCountry: "AE",
    },
    areaServed: ["AE", "IN", "Worldwide"],
  };
}
