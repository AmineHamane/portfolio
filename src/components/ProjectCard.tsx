"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check, Lock } from "lucide-react";
import type { Project, ProjectLink } from "@/content/types";
import { useI18n } from "@/lib/i18n";
import { openProject } from "@/lib/projectLink";
import { CATEGORY_UI, STATUS_UI } from "@/lib/projectMeta";
import { cn } from "@/lib/utils";
import { GithubIcon } from "./icons";
import { PipelineChips } from "./Pipeline";
import { StatusDot } from "./ui";

export type CardVariant = "default" | "wide" | "pipeline";

export function LinkIcon({ kind, className }: { kind: ProjectLink["kind"]; className?: string }) {
  return kind === "github" ? <GithubIcon className={className} /> : <ArrowUpRight className={className} aria-hidden="true" />;
}

/**
 * Project card. The whole card opens the case study (a stretched button);
 * outside links sit above it so they stay clickable on their own.
 */
export function ProjectCard({ project: p, variant = "default" }: { project: Project; variant?: CardVariant }) {
  const { t, tl, tp, ui } = useI18n();
  const wide = variant === "wide";
  const shots = wide ? (p.shots ?? []).slice(0, 2) : [];
  const tech = p.techStack.slice(0, wide ? 8 : variant === "pipeline" ? 6 : 4);
  const moreTech = p.techStack.length - tech.length;
  const links = (p.links ?? []).slice(0, wide ? 3 : 2);

  return (
    <article className={cn("card card-hover group relative flex h-full flex-col p-5 sm:p-6", wide && "lg:flex-row lg:gap-8")}>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className={cn("flex gap-x-3 gap-y-1.5", variant === "default" ? "flex-col" : "flex-wrap items-center justify-between")}>
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-link">{ui(CATEGORY_UI[p.category])}</p>
          <p className="flex items-center gap-1.5 text-xs text-fg-muted">
            <StatusDot status={p.status} />
            {ui(STATUS_UI[p.status])}
            {p.period && <span>· {tp(p.period)}</span>}
          </p>
        </div>

        <h3 className={cn("mt-3 font-display font-bold tracking-[-0.01em] text-fg", wide ? "text-2xl sm:text-3xl" : "text-xl sm:text-[22px]")}>
          {p.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-fg-muted sm:text-[15px]">{t(p.tagline)}</p>

        {wide && (
          <ul className="mt-4 space-y-2">
            {tl(p.highlights)
              .slice(0, 3)
              .map((h) => (
                <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-fg">
                  <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-ok" aria-hidden="true" />
                  {h}
                </li>
              ))}
          </ul>
        )}

        {variant === "pipeline" && p.pipeline && <PipelineChips steps={p.pipeline} className="mt-4" />}

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={ui("mTech")}>
          {tech.map((x) => (
            <li key={x} className="chip">
              {x}
            </li>
          ))}
          {moreTech > 0 && <li className="chip text-fg-dim">+{moreTech}</li>}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-1 gap-y-1 pt-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-[2] inline-flex min-h-11 items-center gap-1.5 rounded-[8px] px-2 text-sm text-fg-muted transition-colors first:-ml-2 hover:bg-surface-2 hover:text-fg"
            >
              <LinkIcon kind={l.kind} className="h-3.5 w-3.5" />
              {l.label}
            </a>
          ))}
          {p.privateCode && (
            <span className={cn("inline-flex min-h-11 items-center gap-1.5 text-xs text-fg-dim", links.length ? "px-2" : "")}>
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              {ui("privateCode")}
            </span>
          )}
          <span aria-hidden="true" className="ml-auto inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-link">
            {ui("caseStudy")}
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>

      {shots.length > 0 && (
        <div className="mt-5 flex gap-3 lg:mt-0 lg:w-[40%] lg:shrink-0">
          {shots.map((s) => (
            <div key={s.src} className="aspect-[9/14] min-w-0 flex-1 overflow-hidden rounded-[10px] border border-border bg-surface-2">
              <Image
                src={s.src}
                width={s.width}
                height={s.height}
                alt={t(s.alt)}
                sizes="(min-width: 1024px) 220px, 45vw"
                className="h-full w-full object-cover object-top"
              />
            </div>
          ))}
        </div>
      )}

      <button
        type="button"
        data-project-open={p.id}
        onClick={() => openProject(p.id)}
        aria-label={`${p.name} — ${ui("caseStudy")}`}
        className="absolute inset-0 z-[1] rounded-[14px]"
      />
    </article>
  );
}
