"use client";

import Link from "next/link";
import { ArrowLeft, Download, Printer } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { formatPeriod, monthIndex } from "@/lib/experience";
import { otherLocale } from "@/lib/locales";
import { buttonClass } from "@/components/ui";
import type { ExperienceItem, YearMonth } from "@/content/types";

/**
 * One-column, text-only CV generated from the same content as the site, built
 * to be read by applicant-tracking systems: real headings, no tables, no
 * icons, no images, dates as text. Printed (and saved as the PDF) on US Letter.
 */

const PRINT_CSS = `
@page { size: letter; margin: 0.55in; }
@media print {
  :root, :root[data-theme="light"] { color-scheme: light !important; }
  html, body { background: #fff !important; color: #000 !important; }
  .cv-doc { padding: 0 !important; margin: 0 !important; max-width: none !important; width: 100% !important; box-shadow: none !important; }
  .cv-doc a { color: #000 !important; text-decoration: none !important; }
  .cv-doc h2 { break-after: avoid; }
  .cv-avoid { break-inside: avoid; }
  /* A job may continue on the next page, but never splits a bullet or leaves its header alone at the bottom. */
  .cv-job-head { break-after: avoid; }
  .cv-doc li { break-inside: avoid; }
}
`;

/** Labels local to the CV page (everything else comes from site.ui). */
const L = {
  otherLang: { en: "Français", fr: "English" },
} as const;

/** Salaried job (if any) whose dates share a month with this engagement. */
function overlappingJob(
  period: { start: YearMonth; end: YearMonth | null },
  jobs: ExperienceItem[],
): ExperienceItem | undefined {
  const s = monthIndex(period.start);
  const e = period.end ? monthIndex(period.end) : Infinity;
  return jobs.find((j) => {
    const js = monthIndex(j.start);
    const je = j.end ? monthIndex(j.end) : Infinity;
    return s <= je && js <= e;
  });
}

const urlText = (url: string) => url.replace(/^https?:\/\//, "");

const h2 = "mt-4 mb-1.5 border-b border-black pb-0.5 text-[11.5pt] font-bold uppercase tracking-wide text-black";

export function CvDocument() {
  const { t, tl, ui, site, locale } = useI18n();
  const id = site.identity;
  const jobs = site.experience.filter((e) => e.kind === "employment");
  const cvProjects = site.projects.filter((p) => p.cv);

  return (
    <div className="cv-page min-h-screen bg-bg px-0 py-0 sm:py-8">
      <style>{PRINT_CSS}</style>

      {/* Screen-only controls */}
      <div className="mx-auto mb-4 flex max-w-[850px] flex-wrap items-center justify-between gap-2 px-4 print:hidden">
        <Link href={`/${locale}`} className={buttonClass("secondary", "text-fg-muted")}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {ui("cvBack")}
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/${otherLocale(locale)}/cv`}
            hrefLang={otherLocale(locale)}
            lang={otherLocale(locale)}
            className={buttonClass("secondary")}
          >
            {L.otherLang[locale]}
          </Link>
          <a href="/Amine_Hamane_CV_FR.pdf" download className={buttonClass("secondary")}>
            <Download className="h-4 w-4" aria-hidden="true" />
            {ui("cvPdfFr")}
          </a>
          <a href="/Amine_Hamane_CV_EN.pdf" download className={buttonClass("secondary")}>
            <Download className="h-4 w-4" aria-hidden="true" />
            {ui("cvPdfEn")}
          </a>
          <button type="button" onClick={() => window.print()} className={buttonClass("primary")}>
            <Printer className="h-4 w-4" aria-hidden="true" />
            {ui("cvPrint")}
          </button>
        </div>
      </div>

      <article
        className="cv-doc mx-auto w-full max-w-[850px] bg-white px-6 py-8 text-[10.5pt] leading-[1.35] text-black shadow-2xl sm:px-12 sm:py-10 print:text-[10pt]"
        style={{ fontFamily: "var(--font-inter), Arial, sans-serif" }}
      >
        <header>
          <h1 className="text-[22pt] font-bold leading-tight text-black">{id.name}</h1>
          <p className="mt-0.5 text-[11.5pt] font-semibold text-black">{t(id.title)}</p>
          <p className="mt-1.5">
            {id.phone} ·{" "}
            <a href={`mailto:${id.email}`} className="underline">
              {id.email}
            </a>{" "}
            · {t(id.location)}
          </p>
          <p>
            GitHub:{" "}
            <a href={id.githubUrl} className="underline">
              {urlText(id.githubUrl)}
            </a>{" "}
            · Portfolio:{" "}
            <a href={id.siteUrl} className="underline">
              {urlText(id.siteUrl)}
            </a>
          </p>
        </header>

        <section aria-labelledby="cv-profile">
          <h2 id="cv-profile" className={h2}>
            {ui("cvProfile")}
          </h2>
          <p>{t(site.cv.summary)}</p>
        </section>

        <section aria-labelledby="cv-skills">
          <h2 id="cv-skills" className={h2}>
            {ui("cvSkills")}
          </h2>
          <ul className="space-y-0.5">
            {site.cv.competencies.map((c) => (
              <li key={c.label.en}>
                <span className="font-semibold">{t(c.label)}: </span>
                {t(c.items)}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="cv-exp">
          <h2 id="cv-exp" className={h2}>
            {ui("cvExperience")}
          </h2>
          <div className="space-y-2.5">
            {site.experience.map((job) => {
              const bullets = tl(job.cvBullets ?? job.bullets);
              return (
                <div key={job.id}>
                  <div className="cv-job-head">
                    <h3 className="flex flex-wrap justify-between gap-x-4 font-bold text-black">
                      <span>{t(job.role)}</span>
                      {/* With documented engagements, the dated list below replaces one span that would include undocumented gaps. */}
                      {!job.periods && <span className="font-semibold">{formatPeriod(job, locale)}</span>}
                    </h3>
                    <p className="font-semibold">
                      {t(job.company)} · {t(job.location)}
                    </p>
                    {job.periods && (
                      <ul className="mt-0.5 space-y-0">
                        {job.periods.map((p) => {
                          const alongside = overlappingJob(p, jobs);
                          return (
                            <li key={p.label.en}>
                              <span className="font-semibold">{t(p.label)}</span> · {formatPeriod(p, locale)}
                              {alongside && ` (${ui("expAlongside")} ${t(alongside.company)})`}
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                  {bullets.length > 0 && (
                    <ul className="mt-0.5 list-disc space-y-0.5 pl-5">
                      {bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="cv-projects">
          <h2 id="cv-projects" className={h2}>
            {ui("cvProjects")}
          </h2>
          <ul className="list-disc space-y-1 pl-5">
            {cvProjects.map((p) => (
              <li key={p.id} className="cv-avoid">
                {t(p.cv!)}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="cv-edu" className="cv-avoid">
          <h2 id="cv-edu" className={h2}>
            {ui("cvEducation")}
          </h2>
          <ul className="space-y-0.5">
            {site.education.map((e) => (
              <li key={e.degree.en}>
                <span className="font-semibold">{t(e.degree)}</span>, {t(e.school)}, {e.year}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="cv-certs" className="cv-avoid">
          <h2 id="cv-certs" className={h2}>
            {ui("cvCerts")}
          </h2>
          <ul className="space-y-0.5">
            {site.certifications.map((c) => (
              <li key={c.name}>
                {c.name}, {c.issuer}
                {c.status === "in-progress" ? ` · ${ui("certInProgress")}` : c.year ? `, ${c.year}` : ""}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="cv-lang" className="cv-avoid">
          <h2 id="cv-lang" className={h2}>
            {ui("cvLanguages")}
          </h2>
          <ul className="space-y-0.5">
            {site.languages.map((l) => (
              <li key={l.en}>{t(l)}</li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
