/**
 * Locales, their URLs and the rule that picks one for a visitor.
 * Shared by the proxy (server), the layouts and the language switch (client).
 */
export const LOCALES = ["fr", "en"] as const;
export type Locale = (typeof LOCALES)[number];

/** Locale for a visitor with no saved choice and no usable signal. */
export const FALLBACK_LOCALE: Locale = "en";

/** Cookie that remembers the visitor's own choice (set by the language switch). */
export const LOCALE_COOKIE = "locale";

/** BCP 47 tags for hreflang and Open Graph. */
export const HREFLANG: Record<Locale, string> = { fr: "fr-CA", en: "en-CA" };
export const OG_LOCALE: Record<Locale, string> = { fr: "fr_CA", en: "en_CA" };

export const SITE_URL = "https://amine-hamane.vercel.app";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

export function otherLocale(locale: Locale): Locale {
  return locale === "fr" ? "en" : "fr";
}

/** "/" -> "/fr", "/cv" -> "/fr/cv". */
export function localePath(locale: Locale, path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return clean === "/" ? `/${locale}` : `/${locale}${clean}`;
}

/** Locale named by the first path segment, if any: "/en/cv" -> "en". */
export function localeOfPath(pathname: string): Locale | null {
  const first = pathname.split("/")[1];
  return isLocale(first) ? first : null;
}

/** The same page in another locale: "/fr/cv" -> "/en/cv". */
export function swapLocale(pathname: string, to: Locale): string {
  const current = localeOfPath(pathname);
  const rest = current ? pathname.slice(current.length + 1) : pathname;
  return localePath(to, rest || "/");
}

type Signals = {
  /** Value of the locale cookie, if any. */
  cookie?: string | null;
  /** ISO 3166-1 country of the request (Vercel: x-vercel-ip-country). */
  country?: string | null;
  /** ISO 3166-2 region code without the country (Vercel: x-vercel-ip-country-region), e.g. "QC". */
  region?: string | null;
  /** Raw Accept-Language header. */
  acceptLanguage?: string | null;
};

/**
 * A saved choice wins; then visitors in Québec get French; then the browser's
 * preferred language between French and English; then English.
 */
export function pickLocale({ cookie, country, region, acceptLanguage }: Signals): Locale {
  if (isLocale(cookie)) return cookie;
  if (country?.toUpperCase() === "CA" && region?.toUpperCase() === "QC") return "fr";
  return preferredFromHeader(acceptLanguage) ?? FALLBACK_LOCALE;
}

/** First of fr/en in an Accept-Language header, by quality then order. */
export function preferredFromHeader(header: string | null | undefined): Locale | null {
  if (!header) return null;
  const ranked = header
    .split(",")
    .map((part, index) => {
      const [tag, ...params] = part.trim().toLowerCase().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      const quality = q ? Number.parseFloat(q.slice(2)) : 1;
      return { lang: tag.split("-")[0], quality: Number.isFinite(quality) ? quality : 0, index };
    })
    .filter((x) => x.quality > 0)
    .sort((a, b) => b.quality - a.quality || a.index - b.index);
  return ranked.map((x) => x.lang).find(isLocale) ?? null;
}
