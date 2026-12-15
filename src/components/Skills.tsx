"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Brain, Briefcase, Cloud, Database, FolderOpen, Server, type LucideIcon } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { goToSection } from "@/lib/palette";
import { openProject } from "@/lib/projectLink";
import { STATUS_UI } from "@/lib/projectMeta";
import { DEFAULT_SKILL, onSkillRequest, skillIndex, type SkillEntry } from "@/lib/skillIndex";
import { useReduced } from "@/lib/useHydrated";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { StatusDot } from "./ui";

const ICONS: Record<string, LucideIcon> = { brain: Brain, cloud: Cloud, server: Server, database: Database };

function useCounts() {
  const { ui } = useI18n();
  return (e: SkillEntry) => {
    const parts: string[] = [];
    if (e.projects) parts.push(`${e.projects} ${e.projects === 1 ? ui("projectOne") : ui("projectMany")}`);
    if (e.jobs) parts.push(`${e.jobs} ${e.jobs === 1 ? ui("roleOne") : ui("roleMany")}`);
    return parts.join(" · ");
  };
}

/** Where the selected skill was used: jobs first, then projects. */
function SkillResults({ entry, className }: { entry: SkillEntry; className?: string }) {
  const { t, tp, ui, locale } = useI18n();
  const counts = useCounts();
  const reduce = useReduced();
  const total = entry.hits.length;

  return (
    <div data-skill-results tabIndex={-1} className={cn("card p-5 outline-none sm:p-6", className)}>
      <p className="mono-label">{ui("skillsResults")}</p>
      <p className="mt-2 font-display text-2xl font-bold tracking-[-0.01em] text-fg">{entry.skill}</p>
      <p aria-live="polite" className="mt-1 text-sm text-fg-muted">
        {total} {total === 1 ? ui("resultOne") : ui("resultMany")} {locale === "fr" ? `« ${entry.skill} »` : `“${entry.skill}”`} ·{" "}
        {counts(entry)}
      </p>
      <ul className="mt-4 space-y-1.5">
        {entry.hits.map((hit) => {
          if (hit.kind === "job") {
            const job = hit.job;
            return (
              <li key={`job-${hit.index}`}>
                <button
                  type="button"
                  onClick={() => goToSection(`job-${hit.index}`, !reduce)}
                  className="group flex min-h-12 w-full items-center gap-3 rounded-[10px] border border-border px-3 py-2 text-left transition-colors hover:border-border-strong hover:bg-surface-2"
                >
                  <Briefcase className="h-4 w-4 shrink-0 text-link" aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="sr-only">{ui("navExperience")} : </span>
                    <span className="block text-sm font-medium text-fg">{t(job.role)}</span>
                    <span className="block text-xs text-fg-muted">
                      {t(job.company)} · {tp(job.period)}
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-fg-dim transition-colors group-hover:text-link" aria-hidden="true" />
                </button>
              </li>
            );
          }
          const p = hit.project;
          return (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => openProject(p.id)}
                className="group flex min-h-12 w-full items-center gap-3 rounded-[10px] border border-border px-3 py-2 text-left transition-colors hover:border-border-strong hover:bg-surface-2"
              >
                <FolderOpen className="h-4 w-4 shrink-0 text-link" aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="sr-only">{ui("navProjects")} : </span>
                  <span className="block text-sm font-medium text-fg">{p.name}</span>
                  <span className="flex items-center gap-1.5 text-xs text-fg-muted">
                    <StatusDot status={p.status} className="h-1.5 w-1.5" />
                    {ui(STATUS_UI[p.status])}
                    {p.period && <> · {tp(p.period)}</>}
                  </span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-fg-dim transition-colors group-hover:text-link" aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Skills() {
  const { t, ui, site } = useI18n();
  const counts = useCounts();
  const reduce = useReduced();
  const [selected, setSelected] = useState<string>(DEFAULT_SKILL);
  const [request, setRequest] = useState(0);
  const entry = skillIndex.get(selected) ?? skillIndex.get(DEFAULT_SKILL)!;

  // A skill picked in the search palette: select it, then bring its results into view.
  useEffect(
    () =>
      onSkillRequest((skill) => {
        if (!skillIndex.get(skill)?.hits.length) return;
        setSelected(skill);
        setRequest((n) => n + 1);
      }),
    [],
  );

  useEffect(() => {
    if (!request) return;
    const panel = [...document.querySelectorAll<HTMLElement>("[data-skill-results]")].find((el) => el.offsetParent !== null);
    if (!panel) return;
    panel.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    panel.focus({ preventScroll: true });
  }, [request, reduce]);

  return (
    <section id="skills" tabIndex={-1} className="mx-auto max-w-6xl px-4 py-20 outline-none sm:px-6 sm:py-28">
      <SectionHeading eyebrow={ui("skillsEyebrow")} heading={ui("skillsHeading")} sub={ui("skillsSub")} />

      <Reveal>
        <p className="mb-5 max-w-2xl text-sm leading-relaxed text-fg-muted">
          {ui("skillsPick")} {ui("skillsCountNote")}
        </p>
        <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-6">
          <div className="space-y-4">
            {site.skillGroups.map((group, gi) => {
              const Icon = ICONS[group.icon] ?? Brain;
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
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {group.skills.map((skill) => {
                        const e = skillIndex.get(skill);
                        if (!e || !e.hits.length) {
                          return (
                            <li key={skill} className="inline-flex h-9 items-center rounded-[10px] border border-border px-3 text-sm text-fg-muted">
                              {skill}
                            </li>
                          );
                        }
                        const on = selected === skill;
                        return (
                          <li key={skill}>
                            <button
                              type="button"
                              aria-pressed={on}
                              onClick={() => setSelected(skill)}
                              className={cn(
                                "relative inline-flex h-9 items-center gap-2 rounded-[10px] border pl-3 pr-1.5 text-sm transition-colors before:absolute before:-inset-1",
                                on
                                  ? "border-accent bg-accent-soft text-fg"
                                  : "border-border bg-surface text-fg hover:border-border-strong hover:bg-surface-2",
                              )}
                            >
                              {skill}
                              <span
                                aria-hidden="true"
                                className={cn(
                                  "inline-flex h-6 min-w-6 items-center justify-center rounded-[6px] px-1.5 font-mono text-xs",
                                  on ? "bg-surface text-fg" : "bg-surface-2 text-fg-muted",
                                )}
                              >
                                {e.hits.length}
                              </span>
                              <span className="sr-only">— {counts(e)}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                  {entry && skillIndex.get(selected)?.group === gi && <SkillResults entry={entry} className="lg:hidden" />}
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
