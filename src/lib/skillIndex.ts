import { site } from "@/content/site";
import type { ExperienceItem, Project, Skill } from "@/content/types";
import type { Locale } from "./locales";

/**
 * Where each listed skill was used, computed from the content: jobs whose
 * tech list names it, projects whose tech stack names it, and the jobs or
 * projects a skill names as evidence. No count is typed by hand.
 *
 * Each piece of evidence has a context, and a skill shows its strongest one:
 *   professional  a salaried job, or a project done in one;
 *   production    client work or my own product, delivered or in production;
 *   lab           a lab, a prototype, a closed test or a course;
 *   learning      no supporting work yet (the skill must be marked `learning`).
 */
export type SkillContext = "professional" | "production" | "lab" | "learning";
export const CONTEXTS: SkillContext[] = ["professional", "production", "lab", "learning"];

type UiKey = keyof typeof site.ui;
export const CONTEXT_UI: Record<SkillContext, UiKey> = {
  professional: "ctxProfessional",
  production: "ctxProduction",
  lab: "ctxLab",
  learning: "ctxLearning",
};
export const CONTEXT_LONG_UI: Record<SkillContext, UiKey> = {
  professional: "ctxProfessionalLong",
  production: "ctxProductionLong",
  lab: "ctxLabLong",
  learning: "ctxLearningLong",
};

export type SkillHit =
  | { kind: "job"; job: ExperienceItem; context: SkillContext }
  | { kind: "project"; project: Project; context: SkillContext };

export type SkillEntry = {
  skill: Skill;
  group: number;
  hits: SkillHit[];
  jobs: number;
  projects: number;
  /** Strongest context among the hits ("learning" when there are none). */
  context: SkillContext;
};

export function jobContext(job: ExperienceItem): SkillContext {
  return job.kind === "employment" ? "professional" : "production";
}

export function projectContext(project: Project): SkillContext {
  if (project.origin === "employment") return "professional";
  const ownOrClient = project.origin === "freelance" || project.origin === "independent";
  if (ownOrClient && (project.status === "production" || project.status === "delivered")) return "production";
  return "lab";
}

const rank = (c: SkillContext) => CONTEXTS.indexOf(c);
const norm = (s: string) => s.toLowerCase();

/** Display name in the current language. */
export const skillLabel = (skill: Skill, locale: Locale) => (locale === "fr" && skill.fr ? skill.fr : skill.name);

function build(): Map<string, SkillEntry> {
  const jobIds = new Set(site.experience.map((j) => j.id));
  const projectIds = new Set(site.projects.map((p) => p.id));
  const index = new Map<string, SkillEntry>();

  site.skillGroups.forEach((group, gi) => {
    for (const skill of group.skills) {
      if (index.has(skill.name)) throw new Error(`Skill listed twice: ${skill.name}`);
      const terms = [skill.name, ...(skill.aliases ?? [])].map(norm);
      const named = new Set(skill.evidence ?? []);
      for (const id of named) {
        if (!jobIds.has(id) && !projectIds.has(id)) throw new Error(`Skill "${skill.name}" names unknown evidence "${id}"`);
      }

      const jobs: SkillHit[] = site.experience
        .filter((job) => named.has(job.id) || job.tech.some((t) => terms.includes(norm(t))))
        .map((job) => ({ kind: "job", job, context: jobContext(job) }));
      const projects: SkillHit[] = site.projects
        .filter((p) => named.has(p.id) || p.techStack.some((t) => terms.includes(norm(t))))
        .map((project) => ({ kind: "project" as const, project, context: projectContext(project) }))
        .sort((a, b) => rank(a.context) - rank(b.context));

      const hits = [...jobs, ...projects];
      if (!hits.length && !skill.learning) throw new Error(`Skill "${skill.name}" has no evidence and is not marked as learning`);
      const context = hits.length ? hits.reduce((best, h) => (rank(h.context) < rank(best) ? h.context : best), hits[0].context) : "learning";

      index.set(skill.name, { skill, group: gi, hits, jobs: jobs.length, projects: projects.length, context });
    }
  });
  return index;
}

export const skillIndex = build();

/** Skills a project backs, in skill-list order (used in case studies). */
export function skillsOfProject(projectId: string): SkillEntry[] {
  return [...skillIndex.values()].filter((e) => e.hits.some((h) => h.kind === "project" && h.project.id === projectId));
}

/** Skill shown first: the one closest to the roles I apply to. */
export const DEFAULT_SKILL = "Microsoft 365";

const SKILL_EVENT = "amine-skillselect";

/** Ask the skills explorer to show a skill (used by the search palette). */
export function requestSkill(skill: string) {
  window.dispatchEvent(new CustomEvent<string>(SKILL_EVENT, { detail: skill }));
}

export function onSkillRequest(handler: (skill: string) => void) {
  const listener = (e: Event) => handler((e as CustomEvent<string>).detail);
  window.addEventListener(SKILL_EVENT, listener);
  return () => window.removeEventListener(SKILL_EVENT, listener);
}
