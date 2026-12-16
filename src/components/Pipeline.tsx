"use client";

import type { CSSProperties } from "react";
import type { PipelineStep } from "@/content/types";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Compact numbered steps for a card. */
export function PipelineChips({ steps, className }: { steps: PipelineStep[]; className?: string }) {
  const { t } = useI18n();
  return (
    <ol className={cn("flex flex-wrap items-center gap-1.5", className)}>
      {steps.map((s, i) => (
        <li key={i} className="flex items-center gap-1.5">
          <span className="inline-flex min-h-7 items-center gap-1.5 rounded-[8px] border border-border bg-surface-2 px-2 py-0.5 text-xs text-fg-muted">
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
 * Case-study pipeline as an ordered list: top to bottom on narrow screens,
 * left to right (wrapping after four) on wide ones. Every step shows its text.
 */
export function PipelineFlow({ steps }: { steps: PipelineStep[] }) {
  const { t, ui } = useI18n();
  const cols = Math.min(steps.length, 4);
  return (
    <ol
      className="grid gap-6 lg:[grid-template-columns:repeat(var(--cols),minmax(0,1fr))] lg:gap-x-8"
      style={{ "--cols": cols } as CSSProperties}
    >
      {steps.map((s, i) => {
        const last = i === steps.length - 1;
        const endOfRow = i % cols === cols - 1;
        return (
          <li key={i} className="relative min-w-0 rounded-[10px] border border-border bg-surface p-4">
            <p className="font-mono text-xs text-fg-dim">
              {ui("stepWord")} {i + 1}
            </p>
            <p className="mt-1 font-medium text-fg">{t(s.label)}</p>
            <p className="mt-1 text-sm leading-relaxed text-fg-muted">{t(s.desc)}</p>
            {!last && (
              <span
                aria-hidden="true"
                className={cn(
                  "absolute left-1/2 top-full flex h-6 -translate-x-1/2 items-center text-fg-dim",
                  "lg:left-full lg:top-1/2 lg:h-auto lg:w-8 lg:-translate-y-1/2 lg:translate-x-0 lg:justify-center",
                  endOfRow && "lg:hidden",
                )}
              >
                <span className="lg:hidden">↓</span>
                <span className="max-lg:hidden">→</span>
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
