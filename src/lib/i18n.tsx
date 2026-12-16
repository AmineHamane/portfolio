"use client";

import { createContext, useCallback, useContext, useEffect, useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import { site } from "@/content/site";
import type { LS, LL } from "@/content/types";
import { LOCALE_COOKIE, otherLocale, swapLocale, type Locale } from "./locales";

type I18nValue = {
  locale: Locale;
  /** Switch language: remembers the choice and opens the same page in that language. */
  setLocale: (l: Locale) => void;
  toggle: () => void;
  /** Resolve a localized string. */
  t: (v: LS) => string;
  /** Resolve a localized list. */
  tl: (v: LL) => string[];
  /** Localize a display period such as "Feb 2020 – Present". */
  tp: (period: string) => string;
  /** UI chrome string by key. */
  ui: (key: keyof typeof site.ui) => string;
  site: typeof site;
};

const I18nContext = createContext<I18nValue | null>(null);
/** Where the previous version of the site kept the choice (before locale URLs). */
const LEGACY_STORAGE_KEY = "amine-portfolio-locale";

const PERIOD_FR: Record<string, string> = {
  Jan: "janv.", Feb: "févr.", Mar: "mars", Apr: "avr.", May: "mai", Jun: "juin", Jul: "juill.",
  Aug: "août", Sep: "sept.", Oct: "oct.", Nov: "nov.", Dec: "déc.", Present: "aujourd'hui",
};
const periodFr = (period: string) => period.replace(/[A-Z][a-z]+/g, (word) => PERIOD_FR[word] ?? word);

function saveChoice(locale: Locale) {
  // One year; read by the proxy when a visitor opens a page without a locale.
  document.cookie = `${LOCALE_COOKIE}=${locale}; Path=/; Max-Age=31536000; SameSite=Lax`;
}

function hasSavedChoice() {
  return document.cookie.split("; ").some((c) => c.startsWith(`${LOCALE_COOKIE}=`));
}

/** The locale comes from the URL (/fr or /en); the provider only resolves strings and switches pages. */
export function I18nProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  // A choice saved by the previous version of the site becomes the cookie the proxy reads.
  useEffect(() => {
    if (hasSavedChoice()) return;
    try {
      const legacy = window.localStorage.getItem(LEGACY_STORAGE_KEY);
      if (legacy === "fr" || legacy === "en") saveChoice(legacy);
    } catch {
      /* storage unavailable */
    }
  }, []);

  const setLocale = useCallback(
    (l: Locale) => {
      saveChoice(l);
      if (l === locale) return;
      const { search, hash } = window.location;
      router.push(`${swapLocale(pathname, l)}${search}${hash}`, { scroll: false });
    },
    [locale, pathname, router],
  );

  const toggle = useCallback(() => setLocale(otherLocale(locale)), [locale, setLocale]);

  const value = useMemo<I18nValue>(
    () => ({
      locale,
      setLocale,
      toggle,
      t: (v: LS) => v[locale],
      tl: (v: LL) => v[locale],
      tp: (period) => (locale === "fr" ? periodFr(period) : period),
      ui: (key) => site.ui[key][locale],
      site,
    }),
    [locale, setLocale, toggle],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
