import type { ReactNode } from "react";
import type { ModuleStatus, ProjectStatus } from "@/content/types";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

/** Shared button look: 44px tall, one accent, quiet secondary and ghost styles. */
export function buttonClass(variant: Variant = "secondary", className?: string) {
  return cn(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] px-4 text-sm font-medium",
    "transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.98]",
    "disabled:pointer-events-none disabled:opacity-50",
    variant === "primary" && "bg-accent text-accent-fg hover:bg-accent-hover",
    variant === "secondary" && "border border-border bg-surface text-fg hover:border-border-strong hover:bg-surface-2",
    variant === "ghost" && "text-fg-muted hover:bg-surface-2 hover:text-fg",
    className,
  );
}

/** Square 44px icon button (always pair with an aria-label). */
export const iconButtonClass = (className?: string) =>
  cn(
    "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border border-border bg-surface text-fg-muted",
    "transition-colors duration-200 hover:border-border-strong hover:text-fg",
    className,
  );

/** Section eyebrow, e.g. "03 — Projects". */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("mono-label", className)}>{children}</p>;
}

export function Kbd({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <kbd
      className={cn(
        "inline-flex h-5 items-center rounded border border-border bg-surface-2 px-1.5 font-mono text-xs leading-none text-fg-dim",
        className,
      )}
    >
      {children}
    </kbd>
  );
}

const STATUS_TONE: Record<ProjectStatus, string> = {
  production: "bg-ok",
  delivered: "bg-link",
  "closed-test": "bg-warn",
  "in-progress": "bg-warn",
  prototype: "bg-fg-muted",
  coursework: "bg-fg-dim",
};

/** Status colour dot. Always shown next to the status text, never alone. */
export function StatusDot({ status, className }: { status: ProjectStatus; className?: string }) {
  return <span aria-hidden="true" className={cn("inline-block h-2 w-2 shrink-0 rounded-full", STATUS_TONE[status], className)} />;
}

const MODULE_TONE: Record<ModuleStatus, string> = {
  tested: "bg-ok",
  limited: "bg-warn",
  "in-progress": "bg-link",
  planned: "border border-fg-dim bg-transparent",
  conceptual: "border border-dashed border-fg-dim bg-transparent",
};

/** Lab item status dot: filled when something was built, hollow when it was not. Never shown alone. */
export function ModuleDot({ status, className }: { status: ModuleStatus; className?: string }) {
  return <span aria-hidden="true" className={cn("inline-block h-2 w-2 shrink-0 rounded-full", MODULE_TONE[status], className)} />;
}
