"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Play, RotateCcw } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import {
  SNAPSHOT_TIME,
  TYPES,
  TYPE_SHORT,
  buildReport,
  countByType,
  getSnapshots,
  reconcile,
  type LText,
  type RawRecord,
} from "@/content/demos/reconciliation";

const STEP_MS = 250;

const T = {
  notice: {
    en: "Reconstructed demonstration · synthetic data · not production code from the employer",
    fr: "Démonstration reconstituée · données synthétiques · pas le code de production de l'employeur",
  },
  title: { en: "Data reconciliation", fr: "Réconciliation de données" },
  intro: {
    en: "Two systems should hold the same items. The comparison cleans both snapshots, matches them by item code, and lists what does not line up.",
    fr: "Deux systèmes devraient contenir les mêmes articles. La comparaison nettoie les deux instantanés, les apparie par code d'article et liste ce qui ne concorde pas.",
  },
  run: { en: "Run the comparison", fr: "Lancer la comparaison" },
  running: { en: "Running…", fr: "En cours…" },
  rerun: { en: "Run again", fr: "Relancer" },
  reset: { en: "Reset", fr: "Réinitialiser" },
  simulate: { en: "Simulate a synchronization failure", fr: "Simuler une panne de synchronisation" },
  simulateHint: {
    en: "Removes the 3 most recent items from System B.",
    fr: "Retire les 3 articles les plus récents du Système B.",
  },
  steps: {
    en: ["Extract", "Normalize", "Compare", "Detect", "Report"],
    fr: ["Extraire", "Normaliser", "Comparer", "Détecter", "Rapport"],
  },
  stepWord: { en: "Step", fr: "Étape" },
  done: { en: "done", fr: "terminée" },
  current: { en: "in progress", fr: "en cours" },
  todo: { en: "not started", fr: "à faire" },
  records: { en: "records", fr: "enregistrements" },
  fixed: { en: "values fixed", fr: "valeurs corrigées" },
  matchedByKey: { en: "matched by item code", fr: "appariés par code d'article" },
  discrepanciesWord: { en: "discrepancies", fr: "écarts" },
  snapshot: { en: "Snapshot", fr: "Instantané" },
  at: { en: "taken at", fr: "pris à" },
  sysA: { en: "System A", fr: "Système A" },
  sysB: { en: "System B", fr: "Système B" },
  cols: {
    key: { en: "Item", fr: "Article" },
    qty: { en: "Qty", fr: "Qté" },
    status: { en: "Status", fr: "Statut" },
    updated: { en: "Updated", fr: "Mis à jour" },
  },
  fixKinds: {
    padding: { en: "code padding", fr: "format des codes" },
    case: { en: "status case and spaces", fr: "casse et espaces des statuts" },
    numbers: { en: "numbers", fr: "nombres" },
    dates: { en: "dates", fr: "dates" },
  },
  formatOnly: {
    en: "records match only after normalization",
    fr: "enregistrements concordent seulement après la normalisation",
  },
  caption: {
    en: "Discrepancy report with recommended actions (procedure codes are fictional)",
    fr: "Rapport d'écarts avec actions recommandées (les codes de procédure sont fictifs)",
  },
  headers: {
    type: { en: "Type", fr: "Type" },
    item: { en: "Item", fr: "Article" },
    detail: { en: "Detail", fr: "Détail" },
    action: { en: "Recommended action", fr: "Action recommandée" },
    procedure: { en: "Procedure", fr: "Procédure" },
  },
  idle: {
    en: "Run the comparison to see the report.",
    fr: "Lancez la comparaison pour voir le rapport.",
  },
  none: { en: "No discrepancies.", fr: "Aucun écart." },
} satisfies Record<string, unknown>;

const pick = (v: LText, l: "fr" | "en") => v[l];

function SnapshotTable({ title, time, rows, label }: { title: string; time: string; rows: RawRecord[]; label: string }) {
  const { locale } = useI18n();
  return (
    <div className="min-w-0 rounded-[10px] border border-border bg-surface">
      <div className="border-b border-border px-3 py-2">
        <p className="text-sm font-medium text-fg">{title}</p>
        <p className="font-mono text-xs text-fg-dim">
          {pick(T.snapshot, locale)} · {pick(T.at, locale)} {time} · {rows.length} {pick(T.records, locale)}
        </p>
      </div>
      <div className="max-h-64 overflow-auto" tabIndex={0} role="region" aria-label={label}>
        <table className="w-full min-w-[26rem] border-collapse text-left font-mono text-xs">
          <thead className="sticky top-0 bg-surface-2 text-fg-dim">
            <tr>
              <th scope="col" className="px-3 py-1.5 font-medium">{pick(T.cols.key, locale)}</th>
              <th scope="col" className="px-2 py-1.5 font-medium">{pick(T.cols.qty, locale)}</th>
              <th scope="col" className="px-2 py-1.5 font-medium">{pick(T.cols.status, locale)}</th>
              <th scope="col" className="px-2 py-1.5 font-medium">{pick(T.cols.updated, locale)}</th>
            </tr>
          </thead>
          <tbody className="text-fg-muted">
            {rows.map((r) => (
              <tr key={r.key} className="border-t border-hairline">
                <td className="whitespace-pre px-3 py-1 text-fg">{r.key}</td>
                <td className="whitespace-pre px-2 py-1">{String(r.qty)}</td>
                <td className="whitespace-pre px-2 py-1">{`"${r.status}"`}</td>
                <td className="whitespace-nowrap px-2 py-1">{r.updatedAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ReconciliationDemo() {
  const { locale } = useI18n();
  const reduced = useReducedMotion();
  const [simulate, setSimulate] = useState(false);
  /** 0 = idle, 1..5 = steps reached, running while timer is active. */
  const [stage, setStage] = useState(0);
  const [running, setRunning] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clear = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  }, []);
  useEffect(() => clear, [clear]);

  const start = useCallback(() => {
    clear();
    if (reduced) {
      setStage(5);
      setRunning(false);
      return;
    }
    setRunning(true);
    setStage(1);
    const advance = (n: number) => {
      timer.current = setTimeout(() => {
        setStage(n);
        if (n < 5) advance(n + 1);
        else setRunning(false);
      }, STEP_MS);
    };
    advance(2);
  }, [clear, reduced]);

  const reset = () => {
    clear();
    setStage(0);
    setRunning(false);
    setSimulate(false);
  };

  const onSimulate = (v: boolean) => {
    setSimulate(v);
    start();
  };

  const snaps = useMemo(() => getSnapshots(simulate), [simulate]);
  const result = useMemo(() => reconcile(snaps.a, snaps.b), [snaps]);
  const rows = useMemo(() => buildReport(result.discrepancies, locale), [result, locale]);
  const counts = useMemo(() => countByType(result.discrepancies), [result]);

  const total = result.discrepancies.length;
  const summary =
    stage < 5
      ? pick(T.idle, locale)
      : total === 0
        ? pick(T.none, locale)
        : `${total} ${pick(T.discrepanciesWord, locale)} : ` +
          TYPES.filter((t) => counts[t] > 0)
            .map((t) => `${counts[t]} ${TYPE_SHORT[t][locale]}`)
            .join(", ");
  const summaryText = locale === "en" ? summary.replace(" : ", ": ") : summary;

  const fixText = (
    ["padding", "case", "numbers", "dates"] as const
  )
    .map((k) => `${result.fixes[k]} ${pick(T.fixKinds[k], locale)}`)
    .join(" · ");

  const stepInfo = [
    `${snaps.a.length} + ${snaps.b.length} ${pick(T.records, locale)}`,
    `${result.normalizedCount} ${pick(T.fixed, locale)}`,
    `${result.matched} ${pick(T.matchedByKey, locale)}`,
    `${total} ${pick(T.discrepanciesWord, locale)}`,
    `${rows.length}`,
  ];
  const names = T.steps[locale];

  return (
    <section aria-label={pick(T.title, locale)} className="min-w-0 rounded-[14px] border border-border bg-surface-2 p-4 sm:p-5">
      <p className="rounded-[8px] border border-warn px-3 py-2 text-sm font-medium text-fg" role="note">
        <span className="font-mono text-xs uppercase tracking-wider text-warn">{locale === "fr" ? "Reconstitution" : "Reconstruction"}</span>
        <span className="mx-2 text-fg-dim" aria-hidden="true">/</span>
        {pick(T.notice, locale)}
      </p>

      <h3 className="mt-4 font-display text-lg font-semibold text-fg">{pick(T.title, locale)}</h3>
      <p className="mt-1 max-w-2xl text-[15px] leading-relaxed text-fg-muted">{pick(T.intro, locale)}</p>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={start}
          disabled={running}
          className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-[10px] bg-accent px-4 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover disabled:pointer-events-none disabled:opacity-60"
        >
          <Play size={16} aria-hidden="true" />
          {running ? pick(T.running, locale) : stage === 5 ? pick(T.rerun, locale) : pick(T.run, locale)}
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-[10px] border border-border bg-surface px-4 text-sm font-medium text-fg transition-colors hover:border-border-strong hover:bg-surface-2"
        >
          <RotateCcw size={16} aria-hidden="true" />
          {pick(T.reset, locale)}
        </button>
        <label className="inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-[10px] px-1 text-sm text-fg">
          <input
            type="checkbox"
            checked={simulate}
            onChange={(e) => onSimulate(e.target.checked)}
            className="h-5 w-5 shrink-0 accent-[var(--color-accent)]"
          />
          <span>
            {pick(T.simulate, locale)}
            <span className="block text-xs text-fg-dim">{pick(T.simulateHint, locale)}</span>
          </span>
        </label>
      </div>

      <ol className="mt-5 grid gap-2 sm:grid-cols-5">
        {names.map((name, i) => {
          const n = i + 1;
          const state = stage >= n ? (stage === n && running ? "current" : "done") : "todo";
          return (
            <li
              key={name}
              aria-current={state === "current" ? "step" : undefined}
              className={cn(
                "min-w-0 rounded-[10px] border px-3 py-2",
                state === "todo" && "border-border bg-surface text-fg-dim",
                state === "current" && "border-accent bg-accent-soft text-fg",
                state === "done" && "border-border-strong bg-surface text-fg",
              )}
            >
              <p className="font-mono text-xs text-link">
                {pick(T.stepWord, locale)} {n} · {pick(T[state], locale)}
              </p>
              <p className="text-sm font-medium">{name}</p>
              <p className="mt-0.5 min-h-4 break-words text-xs text-fg-muted">{state === "todo" ? "" : stepInfo[i]}</p>
            </li>
          );
        })}
      </ol>

      {stage >= 2 && (
        <p className="mt-2 break-words text-xs text-fg-dim">
          {fixText}
          {stage >= 3 && (
            <>
              {" · "}
              <strong className="font-medium text-fg-muted">
                {result.formatOnly} {pick(T.formatOnly, locale)}
              </strong>
            </>
          )}
        </p>
      )}
      {stage >= 4 && (
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {TYPES.map((t) => (
            <li key={t} className="chip">
              {counts[t]} · {TYPE_SHORT[t][locale]}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5 grid gap-3 md:grid-cols-2">
        <SnapshotTable
          title={pick(T.sysA, locale)}
          time={SNAPSHOT_TIME.a}
          rows={snaps.a}
          label={`${pick(T.sysA, locale)} – ${pick(T.snapshot, locale)}`}
        />
        <SnapshotTable
          title={pick(T.sysB, locale)}
          time={SNAPSHOT_TIME.b}
          rows={snaps.b}
          label={`${pick(T.sysB, locale)} – ${pick(T.snapshot, locale)}`}
        />
      </div>

      <p aria-live="polite" className="mt-5 text-sm font-medium text-fg">
        {summaryText}
      </p>

      {stage >= 5 && rows.length > 0 && (
        <div className="mt-2 overflow-x-auto rounded-[10px] border border-border bg-surface" tabIndex={0} role="region" aria-label={pick(T.caption, locale)}>
          <table className="w-full min-w-[46rem] border-collapse text-left text-sm">
            <caption className="px-3 py-2 text-left text-xs text-fg-dim">{pick(T.caption, locale)}</caption>
            <thead className="bg-surface-2 text-xs text-fg-dim">
              <tr>
                {(["type", "item", "detail", "action", "procedure"] as const).map((h) => (
                  <th key={h} scope="col" className="px-3 py-2 font-medium">
                    {pick(T.headers[h], locale)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={`${r.type}-${r.key}`} className="border-t border-hairline align-top">
                  <td className="px-3 py-2">
                    <span className="chip">{r.typeLabel}</span>
                  </td>
                  <td className="whitespace-nowrap px-3 py-2 font-mono text-xs text-fg">{r.key}</td>
                  <td className="px-3 py-2 text-fg-muted">{r.detail}</td>
                  <td className="px-3 py-2 text-fg-muted">{r.action}</td>
                  <td className="whitespace-nowrap px-3 py-2 font-mono text-xs text-fg-muted">{r.procedure}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default ReconciliationDemo;
