"use client";

import { useId, useState } from "react";
import type { PipelineStep } from "@/content/types";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Compact numbered steps for a project card. */
export function PipelineChips({ steps, className }: { steps: PipelineStep[]; className?: string }) {
  const { t } = useI18n();
  return (
    <ol className={cn("flex flex-wrap items-center gap-1.5", className)}>
      {steps.map((s, i) => (
        <li key={i} className="flex items-center gap-1.5">
          <span className="inline-flex h-7 items-center gap-1.5 rounded-[8px] border border-border bg-surface-2 px-2 text-xs text-fg-muted">
            <span className="font-mono text-link">{i + 1}</span>
            {t(s.label)}
          </span>
          {i < steps.length - 1 && (
            <span aria-hidden="true" className="text-fg-dim">
              →
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

/**
 * Case-study pipeline: pick a step to read what happens there.
 * Tabs pattern (arrow keys, Home, End); the bar shows how far along the step is.
 */
export function PipelineStepper({ steps }: { steps: PipelineStep[] }) {
  const { t, ui } = useI18n();
  const [active, setActive] = useState(0);
  const baseId = useId();
  const tabId = (i: number) => `${baseId}-step-${i}`;
  const panelId = `${baseId}-panel`;

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = steps.length;
    const next =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? (i + 1) % n
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? (i - 1 + n) % n
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? n - 1
              : -1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    document.getElementById(tabId(next))?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label={ui("mPipeline")} className="flex flex-wrap gap-2">
        {steps.map((s, i) => {
          const on = i === active;
          const done = i < active;
          return (
            <button
              key={i}
              id={tabId(i)}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls={panelId}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={cn(
                "inline-flex min-h-11 items-center gap-2 rounded-[10px] border px-3 text-sm transition-colors",
                on
                  ? "border-accent bg-accent-soft text-fg"
                  : "border-border bg-surface text-fg-muted hover:border-border-strong hover:text-fg",
              )}
            >
              <span className={cn("font-mono text-xs", on || done ? "text-link" : "text-fg-dim")}>{String(i + 1).padStart(2, "0")}</span>
              {t(s.label)}
            </button>
          );
        })}
      </div>

      <div aria-hidden="true" className="mt-3 h-0.5 overflow-hidden rounded-full bg-border">
        <div
          className="h-full origin-left bg-accent transition-transform duration-300 ease-out"
          style={{ transform: `scaleX(${(active + 1) / steps.length})` }}
        />
      </div>

      <div
        role="tabpanel"
        id={panelId}
        aria-labelledby={tabId(active)}
        tabIndex={0}
        className="mt-3 rounded-[10px] border border-border bg-surface p-4 outline-none"
      >
        <p className="font-mono text-xs text-fg-dim">
          {ui("stepWord")} {active + 1} / {steps.length}
        </p>
        <p className="mt-1 font-medium text-fg">{t(steps[active].label)}</p>
        <p className="mt-1 text-[15px] leading-relaxed text-fg-muted">{t(steps[active].desc)}</p>
      </div>
    </div>
  );
}
