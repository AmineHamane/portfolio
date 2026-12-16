"use client";

import { useId, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import type { Domain, Project } from "@/content/types";
import { useI18n } from "@/lib/i18n";
import { DOMAINS, DOMAIN_UI } from "@/lib/projectMeta";
import { useReduced } from "@/lib/useHydrated";
import { cn } from "@/lib/utils";
import { CaseStudy } from "./CaseStudy";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type Filter = "all" | Domain;

export function Projects() {
  const { ui, site } = useI18n();
  const reduce = useReduced();
  const [filter, setFilter] = useState<Filter>("all");
  const [showMore, setShowMore] = useState(false);
  const moreId = useId();

  const { grid, more, counts } = useMemo(() => {
    const flagship = site.projects.filter((p) => p.tier === "flagship");
    const main = site.projects.filter((p) => p.tier === "main");
    const counts = new Map<Domain, number>();
    for (const p of site.projects) for (const d of p.domains) counts.set(d, (counts.get(d) ?? 0) + 1);
    return {
      grid: [...flagship, ...main],
      more: site.projects.filter((p) => p.tier === "more"),
      counts,
    };
  }, [site.projects]);

  const domains = DOMAINS.filter((d) => counts.has(d));
  const match = (p: Project) => filter === "all" || p.domains.includes(filter);
  const visible = grid.filter(match);
  const visibleMore = more.filter(match);

  const item = (p: Project, compact: boolean) => (
    <motion.li
      key={p.id}
      layout={!reduce}
      initial={{ opacity: 0, scale: reduce ? 1 : 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: reduce ? 1 : 0.98, transition: { duration: 0.12 } }}
      transition={{ duration: reduce ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="min-w-0"
    >
      <ProjectCard project={p} compact={compact} />
    </motion.li>
  );

  return (
    <section id="projects" tabIndex={-1} className="mx-auto max-w-6xl px-4 py-20 outline-none sm:px-6 sm:py-28">
      <SectionHeading eyebrow={ui("projectsEyebrow")} heading={ui("projectsHeading")} sub={ui("projectsSub")} />

      <Reveal>
        <div role="group" aria-label={ui("filtersLabel")} className="mb-6 flex flex-wrap gap-2 sm:mb-8">
          {(["all", ...domains] as Filter[]).map((f) => {
            const on = filter === f;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(f)}
                className={cn(
                  "inline-flex min-h-11 items-center gap-2 rounded-[10px] border px-3.5 text-sm transition-colors",
                  on ? "border-accent bg-accent-soft text-fg" : "border-border bg-surface text-fg-muted hover:border-border-strong hover:text-fg",
                )}
              >
                {f === "all" ? ui("filterAll") : ui(DOMAIN_UI[f])}
                <span className={cn("font-mono text-xs", on ? "text-fg-muted" : "text-fg-dim")}>
                  {f === "all" ? site.projects.length : counts.get(f)}
                </span>
              </button>
            );
          })}
        </div>

        {visible.length === 0 && visibleMore.length === 0 && <p className="text-sm text-fg-muted">{ui("emptyFilter")}</p>}

        {visible.length > 0 && (
          <motion.ul layout={!reduce} className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((p) => item(p, false))}
            </AnimatePresence>
          </motion.ul>
        )}

        {visibleMore.length > 0 && (
          <div className="mt-10">
            <h3 className="font-display text-xl font-semibold text-fg">{ui("moreProjects")}</h3>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-fg-muted">{ui("moreSub")}</p>
            <button
              type="button"
              aria-expanded={showMore}
              aria-controls={moreId}
              onClick={() => setShowMore((v) => !v)}
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-[10px] border border-border bg-surface px-3.5 text-sm text-fg transition-colors hover:border-border-strong hover:bg-surface-2"
            >
              {showMore ? ui("moreHide") : ui("moreShow")}
              <span className="font-mono text-xs text-fg-dim">{visibleMore.length}</span>
              <ChevronDown className={cn("h-4 w-4 transition-transform", showMore && "rotate-180")} aria-hidden="true" />
            </button>
            <ul id={moreId} hidden={!showMore} className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {visibleMore.map((p) => (
                <li key={p.id} className="min-w-0">
                  <ProjectCard project={p} compact />
                </li>
              ))}
            </ul>
          </div>
        )}
      </Reveal>

      <CaseStudy />
    </section>
  );
}
