"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useInView } from "motion/react";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { consoleScenarios, type ConsoleLineKind } from "@/content/consoleDemo";
import { useI18n } from "@/lib/i18n";
import { openProject } from "@/lib/projectLink";
import { useReduced } from "@/lib/useHydrated";
import { cn } from "@/lib/utils";

const FIRST_LINE_MS = 300;
const NEXT_LINE_MS = 420;

const TAG: Record<ConsoleLineKind, { glyph: string; tone: string; text: string }> = {
  cmd: { glyph: "›", tone: "text-console-link", text: "text-console-fg" },
  ok: { glyph: "✓", tone: "text-console-ok", text: "text-console-muted" },
  info: { glyph: "·", tone: "text-console-dim", text: "text-console-muted" },
  ask: { glyph: "?", tone: "text-console-warn", text: "text-console-fg" },
  warn: { glyph: "!", tone: "text-console-warn", text: "text-console-warn" },
};

/**
 * Hero console: three short illustrative runs (sample data), one per tab. Lines appear one
 * at a time (under 3 s, then it stops); with reduced motion they all show at once.
 * Every scenario is laid out in the same grid cell, so the card never changes size.
 */
export function OpsConsole() {
  const { t, ui } = useI18n();
  const reduce = useReduced();
  const [tab, setTab] = useState(0);
  const [shown, setShown] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const baseId = useId();
  const tabId = (i: number) => `${baseId}-tab-${i}`;
  const panelId = (i: number) => `${baseId}-panel-${i}`;

  const scenario = consoleScenarios[tab];
  const total = scenario.lines.length;
  const visible = reduce ? total : shown;
  const running = visible < total;

  useEffect(() => {
    if (reduce || !inView || shown >= total) return;
    const id = window.setTimeout(() => setShown((n) => n + 1), shown === 0 ? FIRST_LINE_MS : NEXT_LINE_MS);
    return () => window.clearTimeout(id);
  }, [reduce, inView, shown, total]);

  const select = (i: number) => {
    if (i === tab) return;
    setTab(i);
    setShown(0);
  };

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const n = consoleScenarios.length;
    const next =
      e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowLeft" ? (i - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (next < 0) return;
    e.preventDefault();
    select(next);
    document.getElementById(tabId(next))?.focus();
  };

  return (
    <div ref={ref} className="overflow-hidden rounded-[14px] border border-console-line bg-console text-console-fg shadow-pop">
      <div className="flex items-center justify-between gap-3 border-b border-console-line bg-console-bar px-4 py-2.5">
        <span className="font-mono text-xs text-console-muted">{ui("consoleTitle")}</span>
        {running ? (
          <span className="flex items-center gap-1.5 font-mono text-xs text-console-warn">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-console-warn" />
            {ui("consoleRunning")}
          </span>
        ) : (
          <span className="flex items-center gap-1.5 font-mono text-xs text-console-ok">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            {ui("consoleDone")}
          </span>
        )}
      </div>

      <p className="border-b border-console-line px-4 py-2 font-mono text-xs leading-snug text-console-muted">{ui("consoleNote")}</p>

      <div role="tablist" aria-label={ui("consoleTabs")} className="flex border-b border-console-line px-2">
        {consoleScenarios.map((s, i) => {
          const on = i === tab;
          const [product, action] = t(s.label).split(" · ");
          return (
            <button
              key={s.id}
              id={tabId(i)}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls={panelId(i)}
              tabIndex={on ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(e) => onTabKey(e, i)}
              className={cn(
                "relative min-h-11 whitespace-nowrap px-3 font-mono text-xs transition-colors",
                on ? "text-console-fg" : "text-console-muted hover:text-console-fg",
              )}
            >
              {product}
              {/* Full label where the console is wide: 640–1023px (one column) and from 1280px. */}
              {action && <span className="hidden sm:inline lg:hidden xl:inline"> · {action}</span>}
              <span
                aria-hidden="true"
                className={cn("absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-console-link transition-opacity", on ? "opacity-100" : "opacity-0")}
              />
            </button>
          );
        })}
      </div>

      <div className="grid">
        {consoleScenarios.map((s, i) => {
          const current = i === tab;
          const count = current ? visible : 0;
          return (
            <div
              key={s.id}
              id={panelId(i)}
              role="tabpanel"
              aria-labelledby={tabId(i)}
              tabIndex={current ? 0 : -1}
              aria-busy={current && running}
              className={cn("p-4 outline-none [grid-area:1/1] sm:p-5", !current && "invisible")}
            >
              <ol className="space-y-2 font-mono text-[13px] leading-relaxed">
                {s.lines.map((line, j) => {
                  const on = j < count;
                  const tag = TAG[line.kind];
                  return (
                    <li
                      key={j}
                      className={cn(
                        "flex gap-3 transition-[opacity,transform] duration-200",
                        on ? "opacity-100" : "invisible translate-y-1 opacity-0",
                      )}
                    >
                      <span aria-hidden="true" className={cn("w-3 shrink-0 text-center", tag.tone)}>
                        {tag.glyph}
                      </span>
                      <span className={cn("min-w-0 break-words", tag.text)}>
                        {t(line.text)}
                        {current && running && j === count - 1 && (
                          <span
                            aria-hidden="true"
                            className="cursor-blink ml-1.5 inline-block h-[1.05em] w-[0.55em] translate-y-[0.18em] bg-console-link"
                          />
                        )}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-end border-t border-console-line px-2 py-1 sm:px-3">
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => openProject(scenario.projectId)}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-[8px] px-3 text-xs font-medium text-console-link transition-colors hover:bg-console-chip"
          >
            {ui("consoleCase")}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setShown(0)}
            disabled={reduce}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-[8px] px-3 text-xs font-medium text-console-muted transition-colors hover:bg-console-chip hover:text-console-fg disabled:hidden"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            {ui("consoleReplay")}
          </button>
        </div>
      </div>
    </div>
  );
}
