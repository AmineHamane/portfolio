"use client";

import type { ModuleEnv, ModuleStatus, Origin, ProjectStatus } from "@/content/types";
import { useI18n } from "@/lib/i18n";
import { ENV_UI, MODULE_UI, ORIGIN_UI, STATUS_UI } from "@/lib/projectMeta";
import { CONTEXT_UI, type SkillContext } from "@/lib/skillIndex";
import { cn } from "@/lib/utils";
import { ModuleDot, StatusDot } from "./ui";

/** Project status: colour dot plus text (never colour alone). */
export function StatusBadge({ status, className }: { status: ProjectStatus; className?: string }) {
  const { ui } = useI18n();
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-xs text-fg-muted", className)}>
      <StatusDot status={status} />
      {ui(STATUS_UI[status])}
    </span>
  );
}

/** Where the work was done: employer, client, own product, lab or course. */
export function OriginBadge({ origin, className }: { origin: Origin; className?: string }) {
  const { ui } = useI18n();
  return <span className={cn("font-mono text-xs uppercase tracking-[0.12em] text-link", className)}>{ui(ORIGIN_UI[origin])}</span>;
}

/** Lab item status, with where it was exercised when known. */
export function ModuleBadge({ status, env, className }: { status: ModuleStatus; env?: ModuleEnv; className?: string }) {
  const { ui } = useI18n();
  return (
    <span className={cn("inline-flex flex-wrap items-center gap-x-1.5 text-xs text-fg-muted", className)}>
      <ModuleDot status={status} />
      <span className="text-fg">{ui(MODULE_UI[status])}</span>
      {env && <span>· {ui(ENV_UI[env])}</span>}
    </span>
  );
}

const CONTEXT_TONE: Record<SkillContext, string> = {
  professional: "border-ok/40 text-ok",
  production: "border-link/40 text-link",
  lab: "border-border-strong text-fg-muted",
  learning: "border-dashed border-border-strong text-fg-dim",
};

/** Where a skill was used (professional, production, lab or course, learning). */
export function ContextBadge({ context, className }: { context: SkillContext; className?: string }) {
  const { ui } = useI18n();
  return (
    <span className={cn("inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] leading-4", CONTEXT_TONE[context], className)}>
      {ui(CONTEXT_UI[context])}
    </span>
  );
}
