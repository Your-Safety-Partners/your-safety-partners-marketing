import {
  BRAND_NAME,
  COMPANY_NAME,
  DEFAULT_OG_IMAGE_URL,
  LINKEDIN_URL,
  SITE_URL,
} from "@/lib/seo-metadata";

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY_NAME,
    alternateName: BRAND_NAME,
    url: SITE_URL,
    logo: DEFAULT_OG_IMAGE_URL,
    sameAs: [LINKEDIN_URL],
  };
}
