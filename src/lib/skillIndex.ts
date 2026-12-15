import { site } from "@/content/site";
import type { ExperienceItem, Project } from "@/content/types";

/**
 * Where each listed skill was used: projects whose tech stack names it, and
 * jobs whose description names it. Computed from the content, no hand counts.
 */
export type SkillHit =
  | { kind: "job"; job: ExperienceItem; index: number }
  | { kind: "project"; project: Project };

export type SkillEntry = {
  skill: string;
  group: number;
  hits: SkillHit[];
  projects: number;
  jobs: number;
};

/** Skill labels that are written differently in tech stacks or job text. */
const ALIASES: Record<string, string[]> = {
  "Expo / React Native": ["Expo", "React Native"],
  "Snowflake / BigQuery": ["Snowflake", "BigQuery"],
  "DNS / DHCP": ["DNS/DHCP", "DNS / DHCP"],
  "AI agents / MCP": ["MCP", "AI agents"],
  "Linux / Unix": ["Linux", "Unix"],
  "Anomaly detection / Isolation Forest": ["Isolation Forest"],
  Claude: ["Claude", "Claude API"],
  // Concepts listed by the tools that do them in the tech stacks.
  NLP: ["NLP", "NLTK", "VADER", "RoBERTa", "Hugging Face Transformers"],
  "Time-series": ["Time-series", "Temporal Fusion Transformer", "pytorch-forecasting"],
  "LLM / AI services": ["LLM", "Claude API", "Ollama"],
};

const terms = (skill: string) => ALIASES[skill] ?? [skill];
const lower = (s: string) => s.toLowerCase();
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function projectUses(project: Project, skill: string) {
  const wanted = terms(skill).map(lower);
  return project.techStack.some((tech) => wanted.includes(lower(tech)));
}

function jobUses(job: ExperienceItem, skill: string) {
  // English text only: French prose has look-alikes ("vite" is not Vite).
  const text = [job.role.en, ...job.bullets.en].join(" ");
  return terms(skill).some((term) =>
    new RegExp(`(^|[^\\p{L}\\p{N}])${escapeRe(term)}(?=[^\\p{L}\\p{N}]|$)`, "iu").test(text),
  );
}

function build(): Map<string, SkillEntry> {
  const index = new Map<string, SkillEntry>();
  site.skillGroups.forEach((group, gi) => {
    for (const skill of group.skills) {
      if (index.has(skill)) continue;
      const jobs: SkillHit[] = site.experience
        .map((job, i) => ({ job, i }))
        .filter(({ job }) => jobUses(job, skill))
        .map(({ job, i }) => ({ kind: "job", job, index: i }));
      const projects: SkillHit[] = site.projects
        .filter((p) => projectUses(p, skill))
        .map((project) => ({ kind: "project", project }));
      index.set(skill, {
        skill,
        group: gi,
        hits: [...jobs, ...projects],
        projects: projects.length,
        jobs: jobs.length,
      });
    }
  });
  return index;
}

export const skillIndex = build();

/** Skill shown first: the one closest to Microsoft 365 administration roles. */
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
