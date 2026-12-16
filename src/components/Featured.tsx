"use client";

import { ArrowRight, Info } from "lucide-react";
import type { Project } from "@/content/types";
import { useI18n } from "@/lib/i18n";
import { openProject } from "@/lib/projectLink";
import { OriginBadge, StatusBadge } from "./Badges";
import { PipelineChips } from "./Pipeline";
import { ModuleCountsLine } from "./ProjectCard";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { buttonClass } from "./ui";

function FeaturedCard({ project: p }: { project: Project }) {
  const { t, tp, ui } = useI18n();
  const tech = p.techStack.slice(0, 6);
  const moreTech = p.techStack.length - tech.length;
  const hasProof = Boolean(p.modules?.length || p.metrics?.length || p.pipeline?.length);

  return (
    <article className="card flex h-full flex-col p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <OriginBadge origin={p.origin} />
        <StatusBadge status={p.status} />
        {p.period && <span className="text-xs text-fg-muted">{tp(p.period)}</span>}
      </div>

      <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.01em] text-fg">{t(p.name)}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-fg-muted">{t(p.tagline)}</p>

      {p.notice && (
        <p className="mt-4 flex gap-2 rounded-[10px] border border-warn/40 bg-surface-2 p-3 text-xs leading-relaxed text-fg-muted">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-warn" aria-hidden="true" />
          <span className="line-clamp-3">{t(p.notice)}</span>
        </p>
      )}

      {hasProof && (
        <div className="mt-4">
          {p.modules?.length ? (
            <ModuleCountsLine project={p} />
          ) : p.metrics?.length ? (
            <dl className="grid grid-cols-2 gap-2">
              {p.metrics.slice(0, 4).map((m) => (
                <div key={m.label.en} className="rounded-[10px] border border-border bg-surface-2 p-2.5">
                  <dt className="text-xs text-fg-muted">{t(m.label)}</dt>
                  <dd className="mt-0.5 text-lg font-semibold text-fg">{m.value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            p.pipeline && <PipelineChips steps={p.pipeline} />
          )}
        </div>
      )}

      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={ui("csStack")}>
        {tech.map((x) => (
          <li key={x} className="chip">
            {x}
          </li>
        ))}
        {moreTech > 0 && <li className="chip text-fg-dim">+{moreTech}</li>}
      </ul>

      <div className="mt-auto pt-5">
        <button type="button" data-project-open={p.id} onClick={() => openProject(p.id)} aria-label={`${ui("explore")} — ${t(p.name)}`} className={buttonClass("primary", "w-full sm:w-auto")}>
          {ui("explore")}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

/** The three flagship projects, right after the hero: infrastructure, automation and AI, with where each was done. */
export function Featured() {
  const { ui, site } = useI18n();
  const flagships = site.projects.filter((p) => p.tier === "flagship");
  return (
    <section id="featured" tabIndex={-1} className="mx-auto max-w-6xl px-4 py-20 outline-none sm:px-6 sm:py-28">
      <SectionHeading eyebrow={ui("featuredEyebrow")} heading={ui("featuredHeading")} sub={ui("featuredSub")} />
      <Reveal>
        <ul className="grid gap-4 lg:grid-cols-3">
          {flagships.map((p) => (
            <li key={p.id} className="min-w-0">
              <FeaturedCard project={p} />
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
