"use client";

import { ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import type { Project, ProjectLink } from "@/content/types";
import { useI18n } from "@/lib/i18n";
import { openProject } from "@/lib/projectLink";
import { MODULE_STATUSES, MODULE_UI, moduleCounts } from "@/lib/projectMeta";
import { cn } from "@/lib/utils";
import { OriginBadge, StatusBadge } from "./Badges";
import { GithubIcon } from "./icons";
import { ModuleDot } from "./ui";

export function LinkIcon({ kind, className }: { kind: ProjectLink["kind"]; className?: string }) {
  return kind === "github" ? <GithubIcon className={className} /> : <ArrowUpRight className={className} aria-hidden="true" />;
}

/** Item counts per implementation status of a lab project (computed from its modules). */
export function ModuleCountsLine({ project, className }: { project: Project; className?: string }) {
  const { ui } = useI18n();
  if (!project.modules?.length) return null;
  const counts = moduleCounts(project);
  return (
    <ul className={cn("flex flex-wrap gap-x-3 gap-y-1 text-xs text-fg-muted", className)}>
      {MODULE_STATUSES.filter((s) => counts[s] > 0).map((s) => (
        <li key={s} className="inline-flex items-center gap-1.5">
          <ModuleDot status={s} />
          <span className="font-mono text-fg">{counts[s]}</span>
          {ui(MODULE_UI[s])}
        </li>
      ))}
    </ul>
  );
}

function OutsideLinks({ project: p, max }: { project: Project; max: number }) {
  const { t, ui } = useI18n();
  const links = (p.links ?? []).slice(0, max);
  if (!links.length && !p.privateCode) return null;
  return (
    <>
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-[2] inline-flex min-h-11 items-center gap-1.5 rounded-[8px] px-2 text-sm text-fg-muted transition-colors first:-ml-2 hover:bg-surface-2 hover:text-fg"
        >
          <LinkIcon kind={l.kind} className="h-3.5 w-3.5" />
          {t(l.label)}
        </a>
      ))}
      {p.privateCode && (
        <span className={cn("inline-flex min-h-11 items-center gap-1.5 text-xs text-fg-dim", links.length ? "px-2" : "")}>
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          {ui("privateCode")}
        </span>
      )}
    </>
  );
}

/**
 * Project card. The whole card opens the case study (a stretched button);
 * outside links sit above it so they stay clickable on their own.
 * `compact` is the denser row used for the secondary list.
 */
export function ProjectCard({ project: p, compact = false }: { project: Project; compact?: boolean }) {
  const { t, tp, ui } = useI18n();
  const techCount = compact ? 3 : 4;
  const tech = p.techStack.slice(0, techCount);
  const moreTech = p.techStack.length - tech.length;
  const name = t(p.name);

  return (
    <article className={cn("card card-hover group relative flex h-full flex-col", compact ? "p-4 sm:p-5" : "p-5 sm:p-6")}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <OriginBadge origin={p.origin} />
        <StatusBadge status={p.status} />
        {p.period && <span className="text-xs text-fg-muted">{tp(p.period)}</span>}
      </div>

      <h3 className={cn("mt-3 font-display font-bold tracking-[-0.01em] text-fg", compact ? "text-lg" : "text-xl sm:text-[22px]")}>{name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-fg-muted sm:text-[15px]">{t(p.tagline)}</p>

      {!compact && p.modules && <ModuleCountsLine project={p} className="mt-3" />}

      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={ui("csStack")}>
        {tech.map((x) => (
          <li key={x} className="chip">
            {x}
          </li>
        ))}
        {moreTech > 0 && <li className="chip text-fg-dim">+{moreTech}</li>}
      </ul>

      <div className="mt-auto flex flex-wrap items-center gap-x-1 gap-y-1 pt-4">
        <OutsideLinks project={p} max={2} />
        <span aria-hidden="true" className="ml-auto inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-link">
          {ui("caseStudy")}
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </div>

      <button
        type="button"
        data-project-open={p.id}
        onClick={() => openProject(p.id)}
        aria-label={`${name} — ${ui("caseStudy")}`}
        className="absolute inset-0 z-[1] rounded-[14px]"
      />
    </article>
  );
}
