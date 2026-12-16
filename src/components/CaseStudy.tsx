"use client";

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import dynamic from "next/dynamic";
import Image from "next/image";
import { AnimatePresence, motion, useIsPresent } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Info, Link2, Lock, X } from "lucide-react";
import type { LL, LS, Project } from "@/content/types";
import { useI18n } from "@/lib/i18n";
import { lockPage, restoreFocus } from "@/lib/modal";
import { closeProject, openProject, projectUrl, useLinkedProjectId } from "@/lib/projectLink";
import { MODULE_STATUSES, MODULE_UI, ORIGIN_UI, moduleCounts } from "@/lib/projectMeta";
import { requestSkill, skillLabel, skillsOfProject } from "@/lib/skillIndex";
import { useHydrated, useReduced } from "@/lib/useHydrated";
import { cn } from "@/lib/utils";
import { ContextBadge, ModuleBadge, OriginBadge, StatusBadge } from "./Badges";
import { PipelineFlow } from "./Pipeline";
import { LinkIcon } from "./ProjectCard";
import { ModuleDot, buttonClass, iconButtonClass } from "./ui";

// Demos are loaded on demand, only when a case study that has one is opened.
const ReconciliationDemo = dynamic(() => import("./demos/ReconciliationDemo").then((m) => m.ReconciliationDemo));
const RagDemo = dynamic(() => import("./demos/RagDemo").then((m) => m.RagDemo));

const L = {
  skillsBacked: { en: "Skills this project backs", fr: "Compétences que ce projet appuie" },
} as const;

/**
 * Case study sheet, opened by #project/<id> in the URL (cards, search,
 * console, skills). The page behind is inert while it is open; closing puts
 * focus back on what opened it, or on the project's card.
 */
export function CaseStudy() {
  const { site } = useI18n();
  const linked = useLinkedProjectId();
  const hydrated = useHydrated();
  const project = linked ? (site.projects.find((p) => p.id === linked) ?? null) : null;
  const open = project !== null;
  const lastId = useRef<string | null>(null);

  useEffect(() => {
    if (project) lastId.current = project.id;
  }, [project]);

  // Layout effect: runs before the sheet moves focus inside, so the opener is still focused.
  useLayoutEffect(() => {
    if (!open) return;
    const opener = document.activeElement;
    const unlock = lockPage();
    return () => {
      unlock();
      // After React's commit: React re-focuses the element that had focus before
      // the commit (the sheet's title, still on screen while it fades out).
      queueMicrotask(() =>
        restoreFocus(
          opener,
          () =>
            document.querySelector<HTMLElement>(`[data-project-open="${lastId.current}"]`) ??
            document.getElementById("projects"),
        ),
      );
    };
  }, [open]);

  if (!hydrated) return null;
  return createPortal(<AnimatePresence>{project && <Sheet key="case-study" project={project} />}</AnimatePresence>, document.body);
}

function Section({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={className}>
      <h3 className="font-display text-lg font-semibold text-fg">{title}</h3>
      <div className="mt-2">{children}</div>
    </section>
  );
}

function Prose({ children }: { children: string }) {
  return <p className="text-[15px] leading-relaxed text-fg-muted">{children}</p>;
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((x, i) => (
        <li key={i} className="flex gap-2.5 text-[15px] leading-relaxed text-fg-muted">
          <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-fg-dim" />
          <span className="min-w-0">{x}</span>
        </li>
      ))}
    </ul>
  );
}

function Modules({ project: p }: { project: Project }) {
  const { t, ui } = useI18n();
  const counts = moduleCounts(p);
  return (
    <div className="space-y-5">
      <div>
        <p className="mono-label">{ui("modLegend")}</p>
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-fg-muted">
          {MODULE_STATUSES.map((s) => (
            <li key={s} className="inline-flex items-center gap-1.5">
              <ModuleDot status={s} />
              {ui(MODULE_UI[s])}
              <span className="font-mono text-xs text-fg">{counts[s]}</span>
            </li>
          ))}
        </ul>
      </div>
      {(p.modules ?? []).map((m) => (
        <div key={m.id}>
          <h4 className="font-medium text-fg">{t(m.name)}</h4>
          <ul className="mt-2 space-y-1.5">
            {m.items.map((it, i) => {
              const notBuilt = it.status === "planned" || it.status === "conceptual";
              return (
                <li
                  key={i}
                  className={cn(
                    "flex flex-col gap-1 rounded-[10px] border px-3 py-2.5 sm:grid sm:grid-cols-[minmax(0,1fr)_minmax(0,12rem)] sm:gap-x-4",
                    notBuilt ? "border-dashed border-border-strong bg-transparent" : "border-border bg-surface",
                  )}
                >
                  <span className={cn("min-w-0 text-sm", notBuilt ? "italic text-fg-muted" : "text-fg")}>{t(it.label)}</span>
                  <ModuleBadge status={it.status} env={it.env} className="sm:justify-end sm:text-right" />
                  {it.note && <span className="min-w-0 text-xs leading-relaxed text-fg-dim sm:col-span-2">{t(it.note)}</span>}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Sheet({ project: p }: { project: Project }) {
  const { locale, t, tl, tp, ui, site } = useI18n();
  const reduce = useReduced();
  const present = useIsPresent();
  const titleId = useId();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  const index = site.projects.findIndex((x) => x.id === p.id);
  const total = site.projects.length;
  const prev = site.projects[(index - 1 + total) % total];
  const next = site.projects[(index + 1) % total];
  const skills = useMemo(() => skillsOfProject(p.id), [p.id]);

  // New study (first open, or previous / next): back to the top, focus the title.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
    headingRef.current?.focus({ preventScroll: true });
  }, [p.id]);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(id);
  }, [copied]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(projectUrl(p.id));
      setCopied(true);
    } catch {
      /* clipboard refused: the address bar still has the link */
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      closeProject();
    }
  };

  // Close the study, then let the skills explorer show the skill (it scrolls to and focuses its results).
  const showSkill = (name: string) => {
    closeProject();
    window.setTimeout(() => requestSkill(name), 150);
  };

  const text = (title: string, v?: LS) => (v ? <Section title={title}>{<Prose>{t(v)}</Prose>}</Section> : null);
  const list = (title: string, v?: LL, className?: string) => {
    const items = v ? tl(v) : [];
    return items.length ? (
      <Section title={title} className={className}>
        <Bullets items={items} />
      </Section>
    ) : null;
  };

  const shots = p.shots ?? [];
  const links = p.links ?? [];
  const metrics = p.metrics ?? [];
  const othersDid = p.othersDid ? tl(p.othersDid) : [];

  return (
    // While it fades out, a closing study can no longer be used or focused.
    <div inert={!present} className="fixed inset-0 z-[90] flex justify-center sm:items-start sm:p-5 lg:p-8" onKeyDown={onKeyDown}>
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-black/65"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.15 } }}
        transition={{ duration: 0.2 }}
        onClick={closeProject}
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        // Focusable, so a click on plain text keeps focus (and Esc) inside the study.
        tabIndex={-1}
        initial={{ opacity: 0, y: reduce ? 0 : 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: reduce ? 0 : 8, transition: { duration: 0.15 } }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex h-full w-full max-w-4xl flex-col overflow-hidden bg-bg shadow-pop outline-none sm:h-auto sm:max-h-[calc(100dvh-2.5rem)] sm:rounded-[16px] sm:border sm:border-border lg:max-h-[calc(100dvh-4rem)]"
      >
        {/* Header */}
        <div className="flex shrink-0 items-center gap-2 border-b border-border px-4 py-2.5 sm:px-6">
          <p className="min-w-0 flex-1 truncate font-mono text-xs uppercase tracking-[0.12em] text-link">
            {ui("caseStudy")} · {String(index + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
          </p>
          <button type="button" onClick={copyLink} className={buttonClass("ghost", "px-3 max-sm:w-11 max-sm:px-0")}>
            {copied ? <Check className="h-4 w-4 text-ok" aria-hidden="true" /> : <Link2 className="h-4 w-4" aria-hidden="true" />}
            <span className="max-sm:sr-only">{copied ? ui("linkCopied") : ui("copyLink")}</span>
          </button>
          <span role="status" className="sr-only">
            {copied ? ui("linkCopied") : ""}
          </span>
          <button type="button" onClick={closeProject} aria-label={ui("close")} className={iconButtonClass()}>
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="px-5 py-6 sm:px-8 sm:py-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <OriginBadge origin={p.origin} />
              <StatusBadge status={p.status} />
            </div>
            <h2
              id={titleId}
              ref={headingRef}
              tabIndex={-1}
              className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-fg outline-none sm:text-4xl"
            >
              {t(p.name)}
            </h2>
            <p className="mt-3 max-w-3xl text-lg leading-snug text-fg">{t(p.tagline)}</p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <p className="min-w-0 text-fg">{t(p.org)}</p>
              {p.role && (
                <p className="min-w-0">
                  <span className="text-fg-dim">{ui("roleLabel")} </span>
                  <span className="text-fg">{t(p.role)}</span>
                </p>
              )}
              {p.period && (
                <p className="min-w-0">
                  <span className="text-fg-dim">{ui("periodLabel")} </span>
                  <span className="text-fg">{tp(p.period)}</span>
                </p>
              )}
            </div>

            <div className="mt-8 min-w-0 space-y-8">
              {p.notice && (
                <div role="note" className="flex gap-3 rounded-[12px] border border-warn/50 bg-surface-2 p-4">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-warn" aria-hidden="true" />
                  <p className="text-[15px] leading-relaxed text-fg">{t(p.notice)}</p>
                </div>
              )}

              <div className="rounded-[12px] border border-border border-l-accent bg-surface p-5 [border-left-width:3px]">
                <p className="mono-label">{ui("csPitch")}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-fg">{t(p.pitch)}</p>
              </div>

              {text(ui("csContext"), p.context)}
              {text(ui("csProblem"), p.problem)}
              {list(ui("csResponsibilities"), p.responsibilities)}
              {othersDid.length > 0 && (
                <Section title={ui("csOthersDid")} className="rounded-[12px] border border-dashed border-border-strong bg-surface-2 p-4 sm:p-5">
                  <Bullets items={othersDid} />
                </Section>
              )}

              {(p.architecture || (p.pipeline && p.pipeline.length > 0)) && (
                <Section title={ui("csArchitecture")}>
                  {p.architecture && <Prose>{t(p.architecture)}</Prose>}
                  {p.pipeline && p.pipeline.length > 0 && (
                    <div className={p.architecture ? "mt-5" : undefined}>
                      <h4 className="mb-3 font-medium text-fg">{ui("csPipeline")}</h4>
                      <PipelineFlow steps={p.pipeline} />
                    </div>
                  )}
                </Section>
              )}

              <Section title={ui("csStack")}>
                <ul className="flex flex-wrap gap-1.5">
                  {p.techStack.map((x) => (
                    <li key={x} className="chip">
                      {x}
                    </li>
                  ))}
                </ul>
              </Section>

              {list(ui("csImplementation"), p.implementation)}
              {list(ui("csSecurity"), p.security)}
              {list(ui("csTesting"), p.testing)}
              {text(ui("csDeployment"), p.deployment)}
              {text(ui("csMonitoring"), p.monitoring)}
              {text(ui("csImpact"), p.impact)}

              {metrics.length > 0 && (
                <Section title={ui("csMetrics")}>
                  <dl className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {metrics.map((m) => (
                      <div key={m.label.en} className="rounded-[10px] border border-border bg-surface p-3">
                        <dt className="text-xs text-fg-muted">{t(m.label)}</dt>
                        <dd className="mt-1 text-xl font-semibold text-fg">{m.value}</dd>
                        {m.note && <dd className="mt-0.5 text-xs text-fg-dim">{t(m.note)}</dd>}
                      </div>
                    ))}
                  </dl>
                </Section>
              )}

              {p.modules && p.modules.length > 0 && (
                <Section title={ui("csModules")}>
                  <Modules project={p} />
                </Section>
              )}

              {p.demo && (
                <Section title={ui("csDemo")}>{p.demo === "reconciliation" ? <ReconciliationDemo key={p.id} /> : <RagDemo key={p.id} />}</Section>
              )}

              {shots.length > 0 && (
                <Section title={ui("csShots")}>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {shots.map((s) => (
                      <div key={s.src} className="overflow-hidden rounded-[10px] border border-border bg-surface-2">
                        <Image
                          src={s.src}
                          width={s.width}
                          height={s.height}
                          alt={t(s.alt)}
                          sizes="(min-width: 1024px) 240px, 45vw"
                          className="h-auto w-full"
                        />
                      </div>
                    ))}
                  </div>
                </Section>
              )}

              {list(ui("csLimitations"), p.limitations)}
              {list(ui("csLessons"), p.lessons)}
              {text(ui("csStatus"), p.statusNote)}
              {list(ui("csEvidence"), p.evidence)}

              {(links.length > 0 || p.privateCode) && (
                <Section title={ui("csLinks")}>
                  {links.length > 0 && (
                    <ul className="flex flex-wrap gap-2">
                      {links.map((l) => (
                        <li key={l.href}>
                          <a
                            href={l.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={buttonClass(l.kind === "site" || l.kind === "store" ? "primary" : "secondary")}
                          >
                            {t(l.label)}
                            <LinkIcon kind={l.kind} className="h-4 w-4" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                  {p.privateCode && (
                    <p className={cn("flex gap-2.5 rounded-[10px] border border-border bg-surface p-3 text-sm leading-relaxed text-fg-muted", links.length > 0 && "mt-3")}>
                      <Lock className="mt-0.5 h-4 w-4 shrink-0 text-fg-dim" aria-hidden="true" />
                      {ui("privateCodeNote")}
                    </p>
                  )}
                </Section>
              )}

              {skills.length > 0 && (
                <Section title={L.skillsBacked[locale]}>
                  <ul className="flex flex-wrap gap-2">
                    {skills.map((e) => (
                      <li key={e.skill.name}>
                        <button
                          type="button"
                          onClick={() => showSkill(e.skill.name)}
                          className="inline-flex min-h-11 items-center gap-2 rounded-[10px] border border-border bg-surface px-3 text-sm text-fg transition-colors hover:border-border-strong hover:bg-surface-2"
                        >
                          {skillLabel(e.skill, locale)}
                          <ContextBadge context={e.context} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </Section>
              )}
            </div>
          </div>
        </div>

        {/* Previous / next */}
        <div className="flex shrink-0 items-stretch justify-between gap-2 border-t border-border px-2 py-1.5 sm:px-4">
          <button
            type="button"
            onClick={() => openProject(prev.id)}
            className="group flex min-h-12 min-w-0 flex-1 basis-0 items-center gap-2 rounded-[10px] px-3 text-left transition-colors hover:bg-surface-2"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-fg-dim transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
            <span className="min-w-0">
              <span className="block font-mono text-xs text-fg-dim">
                {ui("prevProject")} · {ui(ORIGIN_UI[prev.origin])}
              </span>
              <span className="block truncate text-sm text-fg">{t(prev.name)}</span>
            </span>
          </button>
          <button
            type="button"
            onClick={() => openProject(next.id)}
            className="group flex min-h-12 min-w-0 flex-1 basis-0 items-center justify-end gap-2 rounded-[10px] px-3 text-right transition-colors hover:bg-surface-2"
          >
            <span className="min-w-0">
              <span className="block font-mono text-xs text-fg-dim">
                {ui("nextProject")} · {ui(ORIGIN_UI[next.origin])}
              </span>
              <span className="block truncate text-sm text-fg">{t(next.name)}</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-fg-dim transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
