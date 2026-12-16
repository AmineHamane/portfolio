import type { MetadataRoute } from "next";
import { HREFLANG, LOCALES, SITE_URL } from "@/lib/locales";
import { site } from "@/content/site";

/** Each page in both languages, with its hreflang alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/cv"];
  const lastModified = new Date(`${site.asOf}-01T00:00:00Z`);
  return pages.flatMap((page) =>
    LOCALES.map((locale) => ({
      url: `${SITE_URL}/${locale}${page}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: page === "" ? 1 : 0.8,
      alternates: {
        languages: Object.fromEntries(LOCALES.map((l) => [HREFLANG[l], `${SITE_URL}/${l}${page}`])),
      },
    })),
  );
}
