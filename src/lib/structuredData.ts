import { site } from "@/content/site";
import { HREFLANG, SITE_URL, type Locale } from "./locales";
import { skillIndex } from "./skillIndex";

/**
 * schema.org ProfilePage for the home page (Next.js guide "JSON-LD").
 * Only facts shown on the page; no phone or e-mail.
 */
export function profileJsonLd(locale: Locale) {
  const id = site.identity;
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}/${locale}`,
    inLanguage: HREFLANG[locale],
    name: site.seo.title[locale],
    mainEntity: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: id.name,
      jobTitle: id.title[locale],
      description: site.seo.description[locale],
      url: SITE_URL,
      sameAs: [id.githubUrl],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Brossard",
        addressRegion: "QC",
        addressCountry: "CA",
      },
      knowsLanguage: ["fr", "en"],
      // Skills used in a salaried job or in production work only (no lab or learning skills).
      knowsAbout: [...skillIndex.values()]
        .filter((e) => e.context === "professional" || e.context === "production")
        .map((e) => (locale === "fr" && e.skill.fr ? e.skill.fr : e.skill.name)),
    },
  };
}

/** JSON for a <script type="application/ld+json">, with "<" escaped (XSS-safe). */
export function jsonLdScript(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
