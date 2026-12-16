/**
 * Data reconciliation demo: synthetic snapshots and pure logic (no React).
 * This is a reconstruction with invented data. It is not production code.
 */

export type Loc = "fr" | "en";
export type LText = { en: string; fr: string };

export type RawRecord = {
  key: string;
  name: string;
  qty: string | number;
  status: string;
  updatedAt: string;
};

export type NormRecord = {
  key: string;
  name: string;
  qty: number;
  status: string;
  /** Canonical ISO time, UTC. */
  updatedAt: string;
  updatedMs: number;
};

export type DiscrepancyType = "missing_in_b" | "missing_in_a" | "value_mismatch" | "stale_sync";

export const TYPES: DiscrepancyType[] = ["missing_in_b", "missing_in_a", "value_mismatch", "stale_sync"];

export type Discrepancy = {
  type: DiscrepancyType;
  key: string;
  name: string;
  a?: NormRecord;
  b?: NormRecord;
  /** For value_mismatch: which fields differ. */
  fields?: ("qty" | "status")[];
  /** For stale_sync: how many minutes System B is behind. */
  minutesBehind?: number;
};

export type Fixes = { padding: number; case: number; numbers: number; dates: number };

export type ReconcileResult = {
  /** Total number of values changed by normalization, both snapshots. */
  normalizedCount: number;
  fixes: Fixes;
  /** Keys found in both snapshots. */
  matched: number;
  /** Keys that differ only by format: identical once normalized. */
  formatOnly: number;
  discrepancies: Discrepancy[];
};

export type ReportRow = {
  type: DiscrepancyType;
  typeLabel: string;
  key: string;
  detail: string;
  action: string;
  procedure: string;
};

export const SNAPSHOT_TIME = { a: "2026-03-14T10:00:00Z", b: "14/03/2026 10:00" };
export const STALE_MINUTES = 60;

export const TYPE_LABEL: Record<DiscrepancyType, LText> = {
  missing_in_b: { en: "Missing in System B", fr: "Absent du Système B" },
  missing_in_a: { en: "Missing in System A", fr: "Absent du Système A" },
  value_mismatch: { en: "Value mismatch", fr: "Valeur différente" },
  stale_sync: { en: "Stale sync", fr: "Synchro en retard" },
};

/** Short wording for the summary line ("3 missing in System B"). */
export const TYPE_SHORT: Record<DiscrepancyType, LText> = {
  missing_in_b: { en: "missing in System B", fr: "absents du Système B" },
  missing_in_a: { en: "missing in System A", fr: "absents du Système A" },
  value_mismatch: { en: "value mismatches", fr: "valeurs différentes" },
  stale_sync: { en: "stale syncs", fr: "synchros en retard" },
};

const ACTION: Record<DiscrepancyType, LText> = {
  missing_in_b: {
    en: "Check the last sync batch for this item, then replay it.",
    fr: "Vérifier le dernier lot de synchronisation pour cet article, puis le rejouer.",
  },
  missing_in_a: {
    en: "Confirm the item exists in System A before creating it; it may have been removed.",
    fr: "Confirmer que l'article existe dans le Système A avant de le créer; il a peut-être été supprimé.",
  },
  value_mismatch: {
    en: "Compare the two values with the source owner and correct the system that is wrong.",
    fr: "Comparer les deux valeurs avec le responsable de la source et corriger le système fautif.",
  },
  stale_sync: {
    en: "Check the synchronization job status and its last successful run.",
    fr: "Vérifier l'état de la tâche de synchronisation et sa dernière exécution réussie.",
  },
};

/** Fictional, generic procedure codes. Plain text, not links. */
const PROCEDURE: Record<DiscrepancyType, string> = {
  missing_in_b: "PROC-SYNC-01",
  missing_in_a: "PROC-DATA-01",
  value_mismatch: "PROC-DATA-02",
  stale_sync: "PROC-SYNC-02",
};

/* ----------------------------------------------------------------- data */

export const SNAPSHOT_A: RawRecord[] = [
  { key: "ITM-00001", name: "Torque wrench", qty: 1200, status: "ACTIVE", updatedAt: "2026-03-14T09:00:00Z" },
  { key: "ITM-00002", name: "Hex bolt M8", qty: 540, status: "ACTIVE", updatedAt: "2026-03-14T09:05:00Z" },
  { key: "ITM-00003", name: "Gasket kit", qty: 75, status: "ACTIVE", updatedAt: "2026-03-14T09:10:00Z" },
  { key: "ITM-00004", name: "Filter cartridge", qty: "2,300", status: "ACTIVE", updatedAt: "2026-03-14T09:12:00Z" },
  { key: "ITM-00005", name: "Pump seal", qty: 18, status: "ACTIVE", updatedAt: "2026-03-14T09:20:00Z" },
  { key: "ITM-00006", name: "Valve body", qty: 42, status: "ACTIVE", updatedAt: "2026-03-14T09:25:00Z" },
  { key: "ITM-00007", name: "Bearing 6204", qty: 310, status: "ACTIVE", updatedAt: "2026-03-14T09:30:00Z" },
  { key: "ITM-00008", name: "Coupling", qty: 64, status: "ACTIVE", updatedAt: "2026-03-14T09:35:00Z" },
  { key: "ITM-00009", name: "Hose clamp", qty: 900, status: "ACTIVE", updatedAt: "2026-03-14T09:40:00Z" },
  { key: "ITM-00010", name: "Cable gland", qty: 250, status: "ACTIVE", updatedAt: "2026-03-14T09:45:00Z" },
  { key: "ITM-00011", name: "Fuse 10A", qty: "1,500", status: "ACTIVE", updatedAt: "2026-03-14T09:50:00Z" },
  { key: "ITM-00012", name: "Spacer ring", qty: 33, status: "ACTIVE", updatedAt: "2026-03-14T09:50:00Z" },
  { key: "ITM-00013", name: "Washer M10", qty: "4,800", status: "ACTIVE", updatedAt: "2026-03-14T09:51:00Z" },
  { key: "ITM-00014", name: "Bracket L", qty: 120, status: "ACTIVE", updatedAt: "2026-03-14T09:52:00Z" },
  { key: "ITM-00015", name: "Adapter plate", qty: "1,050", status: "ACTIVE", updatedAt: "2026-03-14T09:55:00Z" },
  { key: "ITM-00016", name: "Locking pin", qty: 88, status: "ACTIVE", updatedAt: "2026-03-14T09:58:00Z" },
];

export const SNAPSHOT_B: RawRecord[] = [
  { key: "ITM-1", name: "Torque wrench", qty: "1,200", status: "Active ", updatedAt: "14/03/2026 09:00" },
  { key: "ITM-00002", name: "Hex bolt M8", qty: 540, status: "active", updatedAt: "14/03/2026 09:05" },
  { key: "ITM-3", name: "Gasket kit", qty: 75, status: " ACTIVE", updatedAt: "14/03/2026 09:10" },
  { key: "ITM-00004", name: "Filter cartridge", qty: 2300, status: "Active", updatedAt: "14/03/2026 09:12" },
  { key: "ITM-5", name: "Pump seal", qty: "18", status: "ACTIVE", updatedAt: "14/03/2026 09:20" },
  { key: "ITM-00006", name: "Valve body", qty: 40, status: "Active ", updatedAt: "14/03/2026 09:26" },
  { key: "ITM-7", name: "Bearing 6204", qty: 310, status: "On hold ", updatedAt: "14/03/2026 09:31" },
  { key: "ITM-00008", name: "Coupling", qty: "61", status: "ACTIVE", updatedAt: "14/03/2026 09:35" },
  { key: "ITM-00009", name: "Hose clamp", qty: 900, status: "Active", updatedAt: "14/03/2026 08:10" },
  { key: "ITM-10", name: "Cable gland", qty: 250, status: "ACTIVE ", updatedAt: "14/03/2026 08:30" },
  { key: "ITM-00011", name: "Fuse 10A", qty: "1,500", status: "active", updatedAt: "14/03/2026 08:20" },
  { key: "ITM-14", name: "Bracket L", qty: 120, status: "Active ", updatedAt: "14/03/2026 09:52" },
  { key: "ITM-00015", name: "Adapter plate", qty: "1,050", status: "active", updatedAt: "14/03/2026 09:55" },
  { key: "ITM-16", name: "Locking pin", qty: 88, status: "ACTIVE", updatedAt: "14/03/2026 09:58" },
  { key: "ITM-00020", name: "Gear housing", qty: 14, status: "ACTIVE", updatedAt: "14/03/2026 09:15" },
  { key: "ITM-21", name: "Spring washer", qty: "3,200", status: "Active ", updatedAt: "14/03/2026 09:42" },
];

/** Keys dropped from System B when a synchronization failure is simulated (the latest batch). */
export const FAILED_BATCH = ["ITM-00014", "ITM-00015", "ITM-00016"];

export function getSnapshots(simulateFailure: boolean): { a: RawRecord[]; b: RawRecord[] } {
  if (!simulateFailure) return { a: SNAPSHOT_A, b: SNAPSHOT_B };
  const dropped = new Set(FAILED_BATCH);
  return { a: SNAPSHOT_A, b: SNAPSHOT_B.filter((r) => !dropped.has(normalizeKey(r.key))) };
}

/* ---------------------------------------------------------------- logic */

const KEY_RE = /^\s*itm[-\s]?0*(\d+)\s*$/i;
const ISO_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/;
const FR_DATE_RE = /^(\d{2})\/(\d{2})\/(\d{4})\s+(\d{2}):(\d{2})$/;

export function normalizeKey(key: string): string {
  const m = KEY_RE.exec(key);
  return m ? `ITM-${m[1].padStart(5, "0")}` : key.trim().toUpperCase();
}

function parseDate(raw: string): number {
  const fr = FR_DATE_RE.exec(raw.trim());
  if (fr) return Date.UTC(+fr[3], +fr[2] - 1, +fr[1], +fr[4], +fr[5]);
  return Date.parse(raw);
}

function parseQty(qty: string | number): number {
  return typeof qty === "number" ? qty : Number(qty.replace(/[\s,]/g, ""));
}

export function normalize(r: RawRecord): NormRecord {
  const ms = parseDate(r.updatedAt);
  return {
    key: normalizeKey(r.key),
    name: r.name.trim(),
    qty: parseQty(r.qty),
    status: r.status.trim().toUpperCase(),
    updatedAt: new Date(ms).toISOString().replace(".000Z", "Z"),
    updatedMs: ms,
  };
}

function countFixes(rows: RawRecord[]): Fixes {
  const f: Fixes = { padding: 0, case: 0, numbers: 0, dates: 0 };
  for (const r of rows) {
    if (r.key !== normalizeKey(r.key)) f.padding++;
    if (r.status !== r.status.trim().toUpperCase()) f.case++;
    if (typeof r.qty === "string") f.numbers++;
    if (!ISO_RE.test(r.updatedAt)) f.dates++;
  }
  return f;
}

export function reconcile(
  a: RawRecord[],
  b: RawRecord[],
  opts: { staleMinutes?: number } = {},
): ReconcileResult {
  const staleMs = (opts.staleMinutes ?? STALE_MINUTES) * 60_000;
  const fa = countFixes(a);
  const fb = countFixes(b);
  const fixes: Fixes = {
    padding: fa.padding + fb.padding,
    case: fa.case + fb.case,
    numbers: fa.numbers + fb.numbers,
    dates: fa.dates + fb.dates,
  };
  const normalizedCount = fixes.padding + fixes.case + fixes.numbers + fixes.dates;

  const mapA = new Map(a.map((r) => [normalizeKey(r.key), r]));
  const mapB = new Map(b.map((r) => [normalizeKey(r.key), r]));
  const discrepancies: Discrepancy[] = [];
  let matched = 0;
  let formatOnly = 0;

  for (const [key, rawA] of mapA) {
    const rawB = mapB.get(key);
    const na = normalize(rawA);
    if (!rawB) {
      discrepancies.push({ type: "missing_in_b", key, name: na.name, a: na });
      continue;
    }
    matched++;
    const nb = normalize(rawB);
    const fields: ("qty" | "status")[] = [];
    if (na.qty !== nb.qty) fields.push("qty");
    if (na.status !== nb.status) fields.push("status");
    const behind = na.updatedMs - nb.updatedMs;
    let flagged = false;
    if (fields.length) {
      discrepancies.push({ type: "value_mismatch", key, name: na.name, a: na, b: nb, fields });
      flagged = true;
    }
    if (behind > staleMs) {
      discrepancies.push({ type: "stale_sync", key, name: na.name, a: na, b: nb, minutesBehind: Math.round(behind / 60_000) });
      flagged = true;
    }
    // Same data once normalized, but written differently in the raw snapshots.
    if (
      !flagged &&
      (rawA.key !== rawB.key || rawA.qty !== rawB.qty || rawA.status !== rawB.status || rawA.updatedAt !== rawB.updatedAt)
    ) {
      formatOnly++;
    }
  }
  for (const [key, rawB] of mapB) {
    if (!mapA.has(key)) {
      const nb = normalize(rawB);
      discrepancies.push({ type: "missing_in_a", key, name: nb.name, b: nb });
    }
  }

  const order = new Map(TYPES.map((t, i) => [t, i]));
  discrepancies.sort((x, y) => order.get(x.type)! - order.get(y.type)! || x.key.localeCompare(y.key));
  return { normalizedCount, fixes, matched, formatOnly, discrepancies };
}

export function countByType(discrepancies: Discrepancy[]): Record<DiscrepancyType, number> {
  const out: Record<DiscrepancyType, number> = { missing_in_b: 0, missing_in_a: 0, value_mismatch: 0, stale_sync: 0 };
  for (const d of discrepancies) out[d.type]++;
  return out;
}

function detailText(d: Discrepancy, locale: Loc): string {
  const fr = locale === "fr";
  switch (d.type) {
    case "missing_in_b":
      return fr
        ? `${d.name} : présent dans le Système A (qté ${d.a!.qty}), absent du Système B.`
        : `${d.name}: present in System A (qty ${d.a!.qty}), absent from System B.`;
    case "missing_in_a":
      return fr
        ? `${d.name} : présent dans le Système B (qté ${d.b!.qty}), absent du Système A.`
        : `${d.name}: present in System B (qty ${d.b!.qty}), absent from System A.`;
    case "value_mismatch": {
      const parts = d.fields!.map((f) => {
        const label = f === "qty" ? (fr ? "qté" : "qty") : fr ? "statut" : "status";
        return `${label} ${d.a![f]} / ${d.b![f]}`;
      });
      return `${d.name}${fr ? " :" : ":"} ${parts.join(", ")} (A / B).`;
    }
    case "stale_sync":
      return fr
        ? `${d.name} : le Système B a ${d.minutesBehind} min de retard sur le Système A.`
        : `${d.name}: System B is ${d.minutesBehind} min behind System A.`;
  }
}

export function buildReport(discrepancies: Discrepancy[], locale: Loc): ReportRow[] {
  return discrepancies.map((d) => ({
    type: d.type,
    typeLabel: TYPE_LABEL[d.type][locale],
    key: d.key,
    detail: detailText(d, locale),
    action: ACTION[d.type][locale],
    procedure: PROCEDURE[d.type],
  }));
}
