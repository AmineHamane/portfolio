import type { ExperienceItem, YearMonth } from "@/content/types";
import type { Locale } from "./locales";

/**
 * Durations are counted in whole calendar months, both end months included
 * (the usual résumé convention: Jun 2018 – Sep 2019 is 1 year 4 months).
 * Overlapping work is counted once.
 */
export const monthIndex = (ym: YearMonth) => {
  const [y, m] = ym.split("-").map(Number);
  return y * 12 + (m - 1);
};

const endOf = (item: { end: YearMonth | null }, asOf: YearMonth) => item.end ?? asOf;

export function monthsOf(item: { start: YearMonth; end: YearMonth | null }, asOf: YearMonth) {
  return monthIndex(endOf(item, asOf)) - monthIndex(item.start) + 1;
}

/** Months covered by any of the items, each month counted once. */
export function unionMonths(items: { start: YearMonth; end: YearMonth | null }[], asOf: YearMonth) {
  const months = new Set<number>();
  for (const it of items) {
    for (let i = monthIndex(it.start); i <= monthIndex(endOf(it, asOf)); i++) months.add(i);
  }
  return months.size;
}

/** Months two sets of items share. */
export function overlapMonths(
  a: { start: YearMonth; end: YearMonth | null }[],
  b: { start: YearMonth; end: YearMonth | null }[],
  asOf: YearMonth,
) {
  return unionMonths(a, asOf) + unionMonths(b, asOf) - unionMonths([...a, ...b], asOf);
}

export function formatDuration(months: number, locale: Locale) {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts: string[] = [];
  if (locale === "fr") {
    if (y) parts.push(`${y} an${y > 1 ? "s" : ""}`);
    if (m) parts.push(`${m} mois`);
  } else {
    if (y) parts.push(`${y} yr${y > 1 ? "s" : ""}`);
    if (m) parts.push(`${m} mo${m > 1 ? "s" : ""}`);
  }
  return parts.join(" ") || (locale === "fr" ? "0 mois" : "0 mos");
}

/** Whole years, rounded down: never more than what was worked. */
export const fullYears = (months: number) => Math.floor(months / 12);

const MONTHS: Record<Locale, string[]> = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  fr: ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juill.", "août", "sept.", "oct.", "nov.", "déc."],
};

export function formatMonth(ym: YearMonth, locale: Locale, yearOnly = false) {
  const [y, m] = ym.split("-").map(Number);
  return yearOnly ? String(y) : `${MONTHS[locale][m - 1]} ${y}`;
}

export function formatPeriod(item: Pick<ExperienceItem, "start" | "end">, locale: Locale, yearOnly = false) {
  const end = item.end ? formatMonth(item.end, locale, yearOnly) : locale === "fr" ? "aujourd'hui" : "Present";
  return `${formatMonth(item.start, locale, yearOnly)} – ${end}`;
}

/** The months a role really covers: its documented engagements when it lists them. */
type Interval = { start: YearMonth; end: YearMonth | null };
const intervalsOf = (items: ExperienceItem[]): Interval[] =>
  items.flatMap((e): Interval[] => e.periods ?? [{ start: e.start, end: e.end }]);

/** Totals shown on the site and the CV, all derived from the dates in profile.ts. */
export function experienceTotals(experience: ExperienceItem[], asOf: YearMonth) {
  const employment = intervalsOf(experience.filter((e) => e.kind === "employment"));
  const selfEmployed = intervalsOf(experience.filter((e) => e.kind === "self-employed"));
  return {
    /** Salaried IT roles, counted once. */
    salaried: unionMonths(employment, asOf),
    /** Documented self-employed engagements, counted once. */
    selfEmployed: unionMonths(selfEmployed, asOf),
    /** Self-employed months that ran alongside a salaried job (not added twice). */
    concurrent: overlapMonths(employment, selfEmployed, asOf),
    /** Every month with professional IT work, each counted once. */
    total: unionMonths([...employment, ...selfEmployed], asOf),
  };
}
