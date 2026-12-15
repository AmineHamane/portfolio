"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useIsPresent } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Link2, Lock, X } from "lucide-react";
import type { Project } from "@/content/types";
import { useI18n } from "@/lib/i18n";
import { lockPage, restoreFocus } from "@/lib/modal";
import { closeProject, openProject, projectUrl, useLinkedProjectId } from "@/lib/projectLink";
import { CATEGORY_UI, STATUS_UI } from "@/lib/projectMeta";
import { useHydrated, useReduced } from "@/lib/useHydrated";
import { PipelineStepper } from "./Pipeline";
import { LinkIcon } from "./ProjectCard";
import { StatusDot, buttonClass, iconButtonClass } from "./ui";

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

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h3 className="font-display text-lg font-semibold text-fg">{title}</h3>
      <div className="mt-2">{children}</div>
    </section>
  );
}

function Sheet({ project: p }: { project: Project }) {
  const { t, tl, tp, ui, site } = useI18n();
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

  const shots = p.shots ?? [];
  const links = p.links ?? [];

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
        className="relative flex h-full w-full max-w-5xl flex-col overflow-hidden bg-bg shadow-pop outline-none sm:h-auto sm:max-h-[calc(100dvh-2.5rem)] sm:rounded-[16px] sm:border sm:border-border lg:max-h-[calc(100dvh-4rem)]"
      >
        {/* Header */}
        <div className="flex shrink-0 items-center gap-2 border-b border-border px-4 py-2.5 sm:px-6">
          <p className="min-w-0 flex-1 truncate font-mono text-xs uppercase tracking-[0.12em] text-link">
            {ui("caseStudy")} · {String(index + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
            <span className="text-fg-dim"> · {ui(CATEGORY_UI[p.category])}</span>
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
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-fg-muted">
              <StatusDot status={p.status} />
              {ui(STATUS_UI[p.status])}
              {p.period && <span>· {tp(p.period)}</span>}
            </p>
            <h2
              id={titleId}
              ref={headingRef}
              tabIndex={-1}
              className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-fg outline-none sm:text-4xl"
            >
              {p.name}
            </h2>
            <p className="mt-3 max-w-3xl text-lg leading-snug text-fg">{t(p.tagline)}</p>

            <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_17.5rem] lg:gap-10">
              <div className="min-w-0 space-y-8">
                <div className="rounded-[12px] border border-border border-l-accent bg-surface p-5 [border-left-width:3px]">
                  <p className="mono-label">{ui("mWhy")}</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-fg">{t(p.recruiterPitch)}</p>
                </div>

                <p className="text-[15px] leading-relaxed text-fg-muted">{t(p.summary)}</p>

                {shots.length > 0 && (
                  <Section title={ui("mShots")}>
                    <div className="grid grid-cols-3 gap-3">
                      {shots.map((s) => (
                        <div key={s.src} className="overflow-hidden rounded-[10px] border border-border bg-surface-2">
                          <Image
                            src={s.src}
                            width={s.width}
                            height={s.height}
                            alt={t(s.alt)}
                            sizes="(min-width: 1024px) 200px, 30vw"
                            className="h-auto w-full"
                          />
                        </div>
                      ))}
                    </div>
                  </Section>
                )}

                <Section title={ui("mProblem")}>
                  <p className="text-[15px] leading-relaxed text-fg-muted">{t(p.problem)}</p>
                </Section>
                <Section title={ui("mApproach")}>
                  <p className="text-[15px] leading-relaxed text-fg-muted">{t(p.approach)}</p>
                </Section>

                {p.pipeline && p.pipeline.length > 0 && (
                  <Section title={ui("mPipeline")}>
                    <PipelineStepper key={p.id} steps={p.pipeline} />
                  </Section>
                )}

                <Section title={ui("mArchitecture")}>
                  <p className="text-[15px] leading-relaxed text-fg-muted">{t(p.architecture)}</p>
                </Section>

                <Section title={ui("mHighlights")}>
                  <ul className="space-y-2">
                    {tl(p.highlights).map((h) => (
                      <li key={h} className="flex gap-2.5 text-[15px] leading-relaxed text-fg">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-ok" aria-hidden="true" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </Section>

                <Section title={ui("mFeatures")}>
                  <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
                    {tl(p.features).map((f) => (
                      <li key={f} className="flex gap-2.5 text-sm leading-relaxed text-fg-muted">
                        <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-fg-dim" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </Section>

                <Section title={ui("mOutcome")}>
                  <p className="text-[15px] leading-relaxed text-fg-muted">{t(p.outcome)}</p>
                </Section>
              </div>

              {/* Side rail */}
              <aside className="min-w-0 space-y-6">
                {p.metrics.length > 0 && (
                  <section>
                    <h3 className="text-sm text-fg-muted">{ui("mMetrics")}</h3>
                    <dl className="mt-2 grid grid-cols-2 gap-2 lg:grid-cols-1">
                      {p.metrics.map((m) => (
                        <div key={m.label.en} className="rounded-[10px] border border-border bg-surface p-3">
                          <dt className="text-xs text-fg-muted">{t(m.label)}</dt>
                          <dd className="mt-1 text-xl font-semibold text-fg">{m.value}</dd>
                          {m.note && <dd className="mt-0.5 text-xs text-fg-dim">{t(m.note)}</dd>}
                        </div>
                      ))}
                    </dl>
                  </section>
                )}

                {(p.role || p.period) && (
                  <dl className="space-y-3 text-sm">
                    {p.role && (
                      <div>
                        <dt className="text-fg-muted">{ui("roleLabel")}</dt>
                        <dd className="mt-0.5 text-fg">{t(p.role)}</dd>
                      </div>
                    )}
                    {p.period && (
                      <div>
                        <dt className="text-fg-muted">{ui("periodLabel")}</dt>
                        <dd className="mt-0.5 text-fg">{tp(p.period)}</dd>
                      </div>
                    )}
                  </dl>
                )}

                <section>
                  <h3 className="text-sm text-fg-muted">{ui("mTech")}</h3>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {p.techStack.map((x) => (
                      <li key={x} className="chip">
                        {x}
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h3 className="text-sm text-fg-muted">{ui("mSkills")}</h3>
                  <ul className="mt-2 space-y-1.5">
                    {tl(p.skillsShown).map((s) => (
                      <li key={s} className="text-sm leading-snug text-fg">
                        {s}
                      </li>
                    ))}
                  </ul>
                </section>

                {links.length > 0 && (
                  <ul className="space-y-2">
                    {links.map((l) => (
                      <li key={l.href}>
                        <a
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={buttonClass(l.kind === "demo" ? "primary" : "secondary", "w-full justify-between")}
                        >
                          {l.label}
                          <LinkIcon kind={l.kind} className="h-4 w-4" />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}

                {p.privateCode && (
                  <p className="flex gap-2.5 rounded-[10px] border border-border bg-surface p-3 text-sm leading-relaxed text-fg-muted">
                    <Lock className="mt-0.5 h-4 w-4 shrink-0 text-fg-dim" aria-hidden="true" />
                    {ui("privateCodeNote")}
                  </p>
                )}
              </aside>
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
              <span className="block font-mono text-xs text-fg-dim">{ui("prevProject")}</span>
              <span className="block truncate text-sm text-fg">{prev.name}</span>
            </span>
          </button>
          <button
            type="button"
            onClick={() => openProject(next.id)}
            className="group flex min-h-12 min-w-0 flex-1 basis-0 items-center justify-end gap-2 rounded-[10px] px-3 text-right transition-colors hover:bg-surface-2"
          >
            <span className="min-w-0">
              <span className="block font-mono text-xs text-fg-dim">{ui("nextProject")}</span>
              <span className="block truncate text-sm text-fg">{next.name}</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-fg-dim transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
