"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Project, ProjectCategory } from "@/content/types";
import { useI18n } from "@/lib/i18n";
import { CATEGORY_UI } from "@/lib/projectMeta";
import { useReduced } from "@/lib/useHydrated";
import { cn } from "@/lib/utils";
import { CaseStudy } from "./CaseStudy";
import { ProjectCard, type CardVariant } from "./ProjectCard";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type Filter = "all" | ProjectCategory;

const ORDER: ProjectCategory[] = ["flagship", "cloud", "mobile", "fullstack", "automation", "ml", "data-engineering", "nlp", "web-app", "coursework"];
/** Shown as a wide card with its pipeline when nothing is filtered. */
const PIPELINE_CARD = "m365-azure-ai-lab";

function layoutFor(p: Project, all: boolean): { variant: CardVariant; span?: string } {
  if (!all) return { variant: "default" };
  if (p.category === "flagship") return { variant: "wide", span: "md:col-span-2 lg:col-span-3" };
  if (p.id === PIPELINE_CARD) return { variant: "pipeline", span: "md:col-span-2" };
  return { variant: "default" };
}

export function Projects() {
  const { ui, site } = useI18n();
  const reduce = useReduced();
  const [filter, setFilter] = useState<Filter>("all");

  const counts = useMemo(() => {
    const m = new Map<ProjectCategory, number>();
    for (const p of site.projects) m.set(p.category, (m.get(p.category) ?? 0) + 1);
    return m;
  }, [site.projects]);
  const categories = ORDER.filter((c) => counts.has(c));
  const visible = filter === "all" ? site.projects : site.projects.filter((p) => p.category === filter);

  return (
    <section id="projects" tabIndex={-1} className="mx-auto max-w-6xl px-4 py-20 outline-none sm:px-6 sm:py-28">
      <SectionHeading eyebrow={ui("projectsEyebrow")} heading={ui("projectsHeading")} sub={ui("projectsSub")} />

      <Reveal>
        <div role="group" aria-label={ui("filtersLabel")} className="mb-6 flex flex-wrap gap-2 sm:mb-8">
          {(["all", ...categories] as Filter[]).map((f) => {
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
                {f === "all" ? ui("filterAll") : ui(CATEGORY_UI[f])}
                <span className={cn("font-mono text-xs", on ? "text-fg-muted" : "text-fg-dim")}>{f === "all" ? site.projects.length : counts.get(f)}</span>
              </button>
            );
          })}
        </div>

        <motion.ul layout={!reduce} className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((p) => {
              const { variant, span } = layoutFor(p, filter === "all");
              return (
                <motion.li
                  key={p.id}
                  layout={!reduce}
                  initial={{ opacity: 0, scale: reduce ? 1 : 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: reduce ? 1 : 0.98, transition: { duration: 0.12 } }}
                  transition={{ duration: reduce ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className={cn("min-w-0", span)}
                >
                  <ProjectCard project={p} variant={variant} />
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </Reveal>

      <CaseStudy />
    </section>
  );
}
