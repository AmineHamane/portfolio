import type { site } from "@/content/site";
import type { Domain, ModuleEnv, ModuleStatus, Origin, Project, ProjectStatus } from "@/content/types";

type UiKey = keyof typeof site.ui;

/** Interface string for each project status. */
export const STATUS_UI: Record<ProjectStatus, UiKey> = {
  production: "statusProduction",
  delivered: "statusDelivered",
  "closed-test": "statusClosedTest",
  prototype: "statusPrototype",
  "in-progress": "statusInProgress",
  coursework: "statusCoursework",
};

/** Interface string for where the work was done. */
export const ORIGIN_UI: Record<Origin, UiKey> = {
  employment: "originEmployment",
  freelance: "originFreelance",
  independent: "originIndependent",
  lab: "originLab",
  coursework: "originCoursework",
};

/** Project filters, in display order. */
export const DOMAINS: Domain[] = ["infra", "automation", "ai", "data", "apps"];
export const DOMAIN_UI: Record<Domain, UiKey> = {
  infra: "domainInfra",
  automation: "domainAutomation",
  ai: "domainAi",
  data: "domainData",
  apps: "domainApps",
};

/** Lab item status, in order from most to least done. */
export const MODULE_STATUSES: ModuleStatus[] = ["tested", "limited", "in-progress", "planned", "conceptual"];
export const MODULE_UI: Record<ModuleStatus, UiKey> = {
  tested: "modTested",
  limited: "modLimited",
  "in-progress": "modInProgress",
  planned: "modPlanned",
  conceptual: "modConceptual",
};

export const ENV_UI: Record<ModuleEnv, UiKey> = {
  tenant: "envTenant",
  local: "envLocal",
  offline: "envOffline",
};

/** Item counts per status across a project's lab modules (for summaries). */
export function moduleCounts(project: Project) {
  const counts = Object.fromEntries(MODULE_STATUSES.map((s) => [s, 0])) as Record<ModuleStatus, number>;
  for (const m of project.modules ?? []) for (const it of m.items) counts[it.status]++;
  return counts;
}
