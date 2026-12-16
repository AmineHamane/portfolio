"use client";

import { useRef } from "react";
import { motion, useScroll } from "motion/react";
import { ArrowRight, Award, GraduationCap, Languages } from "lucide-react";
import { figures } from "@/content/profile";
import type { ExperienceItem } from "@/content/types";
import { formatDuration, formatMonth, formatPeriod, monthsOf, overlapMonths, unionMonths } from "@/lib/experience";
import { useI18n } from "@/lib/i18n";
import { openProject } from "@/lib/projectLink";
import { useReduced } from "@/lib/useHydrated";
import { OriginBadge, StatusBadge } from "./Badges";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** Local labels (not in the shared interface strings). */
const L = {
  summary: { en: "Experience in numbers", fr: "L'expérience en chiffres" },
  scope: { en: "Scope", fr: "Portée" },
  duration: { en: "Duration", fr: "Durée" },
} as const;

function Totals() {
  const { t, ui, locale, site } = useI18n();
  const rows = [
    { label: ui("totSalaried"), value: t(figures.salaried), sub: false },
    { label: ui("totSelf"), value: t(figures.selfEmployed), sub: false },
    { label: ui("totConcurrent"), value: t(figures.concurrent), sub: true },
  ];

  return (
    <Reveal className="mb-8 sm:mb-10">
      <section aria-labelledby="exp-totals" className="card p-5 sm:p-6">
        <h3 id="exp-totals" className="mono-label">
          {L.summary[locale]}
        </h3>
        <div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-8">
          <dl className="space-y-2.5">
            {rows.map((r) => (
              <div
                key={r.label}
                className={
                  r.sub
                    ? "flex flex-wrap items-baseline justify-between gap-x-4 pl-4 text-sm"
                    : "flex flex-wrap items-baseline justify-between gap-x-4"
                }
              >
                <dt className={r.sub ? "text-fg-muted" : "text-sm text-fg"}>{r.label}</dt>
                <dd className={r.sub ? "font-mono text-fg-muted" : "font-mono text-fg"}>{r.value}</dd>
              </div>
            ))}
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 border-t border-border pt-3">
              <dt className="text-sm font-medium text-fg">{ui("totTotal")}</dt>
              <dd className="font-display text-xl font-bold text-fg">{t(figures.total)}</dd>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 text-xs text-fg-dim">
              <dt>{ui("totAsOf")}</dt>
              <dd className="font-mono">{formatMonth(site.asOf, locale)}</dd>
            </div>
          </dl>

          <div className="border-t border-border pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="mono-label">{L.scope[locale]}</p>
            <dl className="mt-3 space-y-4">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <dt className="text-sm text-fg">{ui("totM365")}</dt>
                  <dd className="font-mono text-fg">
                    {formatPeriod(site.experience.find((e) => e.id === "gildan") ?? site.experience[0], locale)}
                  </dd>
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-fg-muted">{ui("totM365Note")}</p>
              </div>
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <dt className="text-sm text-fg">{ui("totAzure")}</dt>
                  <dd className="font-mono text-fg">{ui("totAzureValue")}</dd>
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-fg-muted">{ui("totAzureNote")}</p>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </Reveal>
  );
}

function RelatedProject({ id }: { id: string }) {
  const { t, ui, site } = useI18n();
  const project = site.projects.find((p) => p.id === id);
  if (!project) return null;
  return (
    <li>
      <button
        type="button"
        onClick={() => openProject(project.id)}
        className="group flex min-h-12 w-full items-center gap-3 rounded-[10px] border border-border px-3 py-2 text-left transition-colors hover:border-border-strong hover:bg-surface-2"
      >
        <span className="min-w-0 flex-1">
          <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
            {ui("expRelated")}
          </span>
          <span className="block text-sm font-medium text-fg">{t(project.name)}</span>
          <span className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5">
            <OriginBadge origin={project.origin} />
            <StatusBadge status={project.status} />
          </span>
        </span>
        <ArrowRight
          className="h-4 w-4 shrink-0 text-fg-dim transition-colors group-hover:text-link"
          aria-hidden="true"
        />
      </button>
    </li>
  );
}

function Engagements({ job }: { job: ExperienceItem }) {
  const { t, ui, locale, site } = useI18n();
  if (!job.periods?.length) return null;
  const salaried = site.experience.filter((e) => e.kind === "employment");
  return (
    <div className="mt-5">
      <h4 className="mono-label">{ui("expEngagements")}</h4>
      <ul className="mt-2 space-y-2">
        {job.periods.map((p, i) => {
          const alongside = salaried.filter((s) => overlapMonths([p], [s], site.asOf) > 0);
          return (
            <li key={i} className="rounded-[10px] border border-border px-3 py-2.5">
              <p className="text-sm font-medium text-fg">{t(p.label)}</p>
              <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-fg-muted">
                <span className="font-mono">{formatPeriod(p, locale)}</span>
                <span className="font-mono">{formatDuration(monthsOf(p, site.asOf), locale)}</span>
                {alongside.length > 0 && (
                  <span className="inline-flex items-center rounded-full border border-warn/40 px-2 py-0.5 text-[11px] leading-4 text-warn">
                    {ui("expAlongside")} {alongside.map((s) => t(s.company)).join(", ")}
                  </span>
                )}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Job({ job }: { job: ExperienceItem }) {
  const { t, tl, ui, locale, site } = useI18n();
  // A role with documented engagements counts those months only, never the gaps between them.
  const months = job.periods ? unionMonths(job.periods, site.asOf) : monthsOf(job, site.asOf);
  const others = job.othersDid ? tl(job.othersDid) : [];

  return (
    <li id={`job-${job.id}`} tabIndex={-1} data-anchor className="group relative pl-9 outline-none sm:pl-11">
      <span
        aria-hidden="true"
        className="absolute left-[3px] top-6 h-3.5 w-3.5 rounded-full border-2 border-accent bg-bg"
      />
      <Reveal>
        <div className="card p-5 transition-colors group-focus:border-accent sm:p-6">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-link">
            {!job.periods && <span>{formatPeriod(job, locale)}</span>}
            <span>
              <span className="sr-only">{L.duration[locale]} : </span>
              {formatDuration(months, locale)}
            </span>
          </p>
          <h3 className="mt-2 font-display text-xl font-bold tracking-[-0.01em] text-fg">{t(job.role)}</h3>
          <p className="mt-0.5 text-sm text-fg-muted">
            {t(job.company)} · {t(job.location)}
          </p>
          {job.companyNote && <p className="text-sm text-fg-dim">{t(job.companyNote)}</p>}
          <p className="mt-3 max-w-[75ch] text-[15px] leading-relaxed text-fg">{t(job.summary)}</p>

          <Engagements job={job} />

          <h4 className="mono-label mt-5">{ui("expMine")}</h4>
          <ul className="mt-2 max-w-[75ch] space-y-2.5">
            {tl(job.bullets).map((b, bi) => (
              <li key={bi} className="flex gap-3 text-[15px] leading-relaxed text-fg-muted">
                <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-fg-dim" />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          {others.length > 0 && (
            <div className="mt-5 max-w-[75ch] rounded-[10px] border border-dashed border-border-strong bg-surface-2/50 p-4">
              <h4 className="mono-label">{ui("expOthers")}</h4>
              <ul className="mt-2 space-y-2">
                {others.map((o, oi) => (
                  <li key={oi} className="text-sm leading-relaxed text-fg-muted">
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {job.tech.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {job.tech.map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>
          )}

          {job.projects && job.projects.length > 0 && (
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {job.projects.map((id) => (
                <RelatedProject key={id} id={id} />
              ))}
            </ul>
          )}
        </div>
      </Reveal>
    </li>
  );
}

export function Experience() {
  const { t, ui, site } = useI18n();
  const reduce = useReduced();
  const railRef = useRef<HTMLOListElement>(null);
  // The rail fills as the timeline scrolls past the middle of the screen.
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 70%", "end 55%"],
  });

  return (
    <section id="experience" tabIndex={-1} className="mx-auto max-w-6xl px-4 py-20 outline-none sm:px-6 sm:py-28">
      <SectionHeading eyebrow={ui("experienceEyebrow")} heading={ui("experienceHeading")} sub={ui("experienceSub")} />

      <Totals />

      <div className="relative">
        <div aria-hidden="true" className="absolute bottom-3 left-[9px] top-3 w-0.5 rounded-full bg-border" />
        <motion.div
          aria-hidden="true"
          className="absolute bottom-3 left-[9px] top-3 w-0.5 origin-top rounded-full bg-accent"
          style={{ scaleY: reduce ? 1 : scrollYProgress }}
        />
        <ol ref={railRef} className="space-y-6">
          {site.experience.map((job) => (
            <Job key={job.id} job={job} />
          ))}
        </ol>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-3 lg:gap-6">
        <Reveal>
          <h3 className="flex items-center gap-2 text-sm text-fg-muted">
            <GraduationCap className="h-4 w-4 text-link" aria-hidden="true" />
            {ui("educationHeading")}
          </h3>
          <ul className="mt-3 space-y-3">
            {site.education.map((e, i) => (
              <li key={i} className="card p-5">
                <p className="font-mono text-xs text-link">{e.year}</p>
                <p className="mt-1 font-display text-lg font-semibold text-fg">{t(e.degree)}</p>
                <p className="text-sm text-fg-muted">{t(e.school)}</p>
                {e.detail && <p className="mt-2 text-sm leading-relaxed text-fg-muted">{t(e.detail)}</p>}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.05}>
          <h3 className="flex items-center gap-2 text-sm text-fg-muted">
            <Award className="h-4 w-4 text-link" aria-hidden="true" />
            {ui("certsHeading")}
          </h3>
          <ul className="card mt-3 divide-y divide-border">
            {site.certifications.map((c) => (
              <li key={c.name} className="flex items-start justify-between gap-3 px-5 py-3.5">
                <span>
                  <span className="block text-[15px] text-fg">{c.name}</span>
                  <span className="block text-xs text-fg-muted">{c.issuer}</span>
                </span>
                {c.status === "in-progress" ? (
                  <span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-fg-muted">
                    <span aria-hidden="true" className="h-2 w-2 rounded-full bg-warn" />
                    {ui("certInProgress")}
                  </span>
                ) : (
                  <span className="shrink-0 font-mono text-xs text-fg-muted">{c.year}</span>
                )}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <h3 className="flex items-center gap-2 text-sm text-fg-muted">
            <Languages className="h-4 w-4 text-link" aria-hidden="true" />
            {ui("languagesHeading")}
          </h3>
          <ul className="card mt-3 divide-y divide-border">
            {site.languages.map((l) => {
              const [name, level] = t(l).split(" — ");
              return (
                <li key={l.en} className="px-5 py-3.5">
                  <span className="block text-[15px] text-fg">{name}</span>
                  {level && <span className="block text-xs text-fg-muted">{level}</span>}
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
