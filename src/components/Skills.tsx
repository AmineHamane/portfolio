"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  Brain,
  Database,
  FolderOpen,
  Briefcase,
  Server,
  ShieldCheck,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { ExperienceItem } from "@/content/types";
import { formatPeriod } from "@/lib/experience";
import { useI18n } from "@/lib/i18n";
import { goToSection } from "@/lib/palette";
import { openProject } from "@/lib/projectLink";
import {
  CONTEXTS,
  CONTEXT_LONG_UI,
  CONTEXT_UI,
  DEFAULT_SKILL,
  onSkillRequest,
  skillIndex,
  skillLabel,
  type SkillContext,
  type SkillEntry,
} from "@/lib/skillIndex";
import { useReduced } from "@/lib/useHydrated";
import { cn } from "@/lib/utils";
import { ContextBadge, OriginBadge, StatusBadge } from "./Badges";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const ICONS: Record<string, LucideIcon> = {
  server: Server,
  workflow: Workflow,
  brain: Brain,
  shield: ShieldCheck,
  database: Database,
};

type Filter = "all" | SkillContext;

/** Local labels (not in the shared interface strings). */
const L = {
  legend: { en: "What the labels mean", fr: "Sens des étiquettes" },
  filter: { en: "Show skills used", fr: "Afficher les compétences utilisées" },
} as const;

function useCounts() {
  const { ui } = useI18n();
  return (e: SkillEntry) => {
    if (e.context === "learning" && !e.hits.length) return "";
    const parts: string[] = [];
    if (e.jobs) parts.push(`${e.jobs} ${e.jobs === 1 ? ui("roleOne") : ui("roleMany")}`);
    if (e.projects) parts.push(`${e.projects} ${e.projects === 1 ? ui("projectOne") : ui("projectMany")}`);
    return parts.join(" · ");
  };
}

const rowClass =
  "group flex min-h-12 w-full items-center gap-3 rounded-[10px] border border-border px-3 py-2 text-left transition-colors hover:border-border-strong hover:bg-surface-2";

function JobPeriod({ job }: { job: ExperienceItem }) {
  const { locale } = useI18n();
  // A role with documented engagements has no single continuous period.
  return job.periods ? null : <> · {formatPeriod(job, locale)}</>;
}

/** The selected skill: its note, the jobs and the projects behind it. */
function SkillResults({ entry, className }: { entry: SkillEntry; className?: string }) {
  const { t, ui, locale } = useI18n();
  const counts = useCounts();
  const reduce = useReduced();
  const jobs = entry.hits.filter((h) => h.kind === "job");
  const projects = entry.hits.filter((h) => h.kind === "project");
  const countLine = counts(entry);

  return (
    <div data-skill-results tabIndex={-1} className={cn("card p-5 outline-none sm:p-6", className)}>
      <p className="mono-label">{ui("skillsResults")}</p>
      <div aria-live="polite">
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <p className="font-display text-2xl font-bold tracking-[-0.01em] text-fg">
            {skillLabel(entry.skill, locale)}
          </p>
          <ContextBadge context={entry.context} />
        </div>
        <p className="mt-1 text-sm text-fg-muted">{ui(CONTEXT_LONG_UI[entry.context])}</p>
        {countLine && <p className="mt-1 font-mono text-xs text-fg-dim">{countLine}</p>}
        {entry.skill.note && <p className="mt-3 text-sm leading-relaxed text-fg">{t(entry.skill.note)}</p>}

        {!entry.hits.length && <p className="mt-3 text-sm leading-relaxed text-fg-muted">{ui("skillsNone")}</p>}

        {jobs.length > 0 && (
          <>
            <p className="mono-label mt-5">{ui("navExperience")}</p>
            <ul className="mt-2 space-y-1.5">
              {jobs.map((hit) => {
                if (hit.kind !== "job") return null;
                const job = hit.job;
                return (
                  <li key={job.id}>
                    <button type="button" onClick={() => goToSection(`job-${job.id}`, !reduce)} className={rowClass}>
                      <Briefcase className="h-4 w-4 shrink-0 text-link" aria-hidden="true" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium text-fg">{t(job.role)}</span>
                        <span className="block text-xs text-fg-muted">
                          {t(job.company)}
                          <JobPeriod job={job} />
                        </span>
                        <ContextBadge context={hit.context} className="mt-1" />
                      </span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-fg-dim transition-colors group-hover:text-link"
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </>
        )}

        {projects.length > 0 && (
          <>
            <p className="mono-label mt-5">{ui("navProjects")}</p>
            <ul className="mt-2 space-y-1.5">
              {projects.map((hit) => {
                if (hit.kind !== "project") return null;
                const p = hit.project;
                return (
                  <li key={p.id}>
                    <button type="button" onClick={() => openProject(p.id)} className={rowClass}>
                      <FolderOpen className="h-4 w-4 shrink-0 text-link" aria-hidden="true" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium text-fg">{t(p.name)}</span>
                        <span className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5">
                          <OriginBadge origin={p.origin} />
                          <StatusBadge status={p.status} />
                        </span>
                      </span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-fg-dim transition-colors group-hover:text-link"
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>
      <p className="mt-5 text-xs leading-relaxed text-fg-dim">{ui("skillsCountNote")}</p>
    </div>
  );
}

export function Skills() {
  const { t, ui, locale, site } = useI18n();
  const counts = useCounts();
  const reduce = useReduced();
  const [selected, setSelected] = useState<string>(DEFAULT_SKILL);
  const [filter, setFilter] = useState<Filter>("all");
  const [request, setRequest] = useState(0);
  const entry = skillIndex.get(selected) ?? skillIndex.get(DEFAULT_SKILL)!;

  // A skill requested by the search palette or a case study: select it, clear a filter that would hide it, show it.
  useEffect(
    () =>
      onSkillRequest((skill) => {
        const e = skillIndex.get(skill);
        if (!e) return;
        setSelected(skill);
        setFilter((f) => (f === "all" || f === e.context ? f : "all"));
        setRequest((n) => n + 1);
      }),
    [],
  );

  useEffect(() => {
    if (!request) return;
    const panel = [...document.querySelectorAll<HTMLElement>("[data-skill-results]")].find(
      (el) => el.offsetParent !== null,
    );
    if (!panel) return;
    panel.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "center",
    });
    panel.focus({ preventScroll: true });
  }, [request, reduce]);

  const chooseFilter = (next: Filter) => {
    setFilter(next);
    // Keep the panel on a skill the filter still shows.
    if (next !== "all" && skillIndex.get(selected)?.context !== next) {
      const first = [...skillIndex.values()].find((e) => e.context === next);
      if (first) setSelected(first.skill.name);
    }
  };

  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: ui("skillsAll") },
    ...CONTEXTS.map((c) => ({ id: c as Filter, label: ui(CONTEXT_UI[c]) })),
  ];

  return (
    <section id="skills" tabIndex={-1} className="mx-auto max-w-6xl px-4 py-20 outline-none sm:px-6 sm:py-28">
      <SectionHeading eyebrow={ui("skillsEyebrow")} heading={ui("skillsHeading")} sub={ui("skillsSub")} />

      <Reveal>
        <div className="mb-6 grid gap-5 md:grid-cols-2">
          <div>
            <p className="mono-label">{L.legend[locale]}</p>
            <ul className="mt-2 space-y-1.5">
              {CONTEXTS.map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-sm text-fg-muted">
                  <ContextBadge context={c} className="mt-0.5 shrink-0" />
                  <span>{ui(CONTEXT_LONG_UI[c])}</span>
                </li>
              ))}
            </ul>
          </div>
          <div role="group" aria-label={L.filter[locale]}>
            <p className="mono-label" aria-hidden="true">
              {L.filter[locale]}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {filters.map((f) => {
                const on = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => chooseFilter(f.id)}
                    className={cn(
                      "inline-flex min-h-11 items-center rounded-[10px] border px-3.5 text-sm transition-colors",
                      on
                        ? "border-accent bg-accent-soft text-fg"
                        : "border-border bg-surface text-fg-muted hover:border-border-strong hover:bg-surface-2 hover:text-fg",
                    )}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <p className="mb-5 max-w-2xl text-sm leading-relaxed text-fg-muted">{ui("skillsPick")}</p>

        <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-6">
          <div className="space-y-4">
            {site.skillGroups.map((group, gi) => {
              const Icon = ICONS[group.icon] ?? Brain;
              const visible = group.skills.filter((s) => {
                const e = skillIndex.get(s.name);
                return e && (filter === "all" || e.context === filter);
              });
              if (!visible.length) return null;
              return (
                <div key={gi} className="space-y-4">
                  <div className="card p-5 sm:p-6">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-border bg-surface-2 text-link">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-lg font-semibold leading-tight text-fg">{t(group.name)}</h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-fg-muted">{t(group.blurb)}</p>
                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {visible.map((skill) => {
                        const e = skillIndex.get(skill.name)!;
                        const on = selected === skill.name;
                        const countLine = counts(e);
                        return (
                          <li key={skill.name}>
                            <button
                              type="button"
                              aria-pressed={on}
                              onClick={() => setSelected(skill.name)}
                              className={cn(
                                "flex min-h-11 w-full flex-col items-start gap-1 rounded-[10px] border px-3 py-2 text-left transition-colors",
                                on
                                  ? "border-accent bg-accent-soft"
                                  : "border-border bg-surface hover:border-border-strong hover:bg-surface-2",
                              )}
                            >
                              <span className="text-sm font-medium text-fg">{skillLabel(skill, locale)}</span>
                              <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                                <ContextBadge context={e.context} />
                                {countLine && <span className="font-mono text-xs text-fg-muted">{countLine}</span>}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                  {skillIndex.get(selected)?.group === gi && <SkillResults entry={entry} className="lg:hidden" />}
                </div>
              );
            })}
          </div>

          <div className="hidden lg:sticky lg:top-24 lg:block">
            <SkillResults entry={entry} />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
