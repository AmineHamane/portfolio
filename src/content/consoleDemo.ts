import type { LS } from "./types";

/**
 * Hero console: three short, illustrative runs drawn from the case studies.
 * Sample data only. Names are fictional (System A, System B, novatech-lab,
 * PROC-SYNC-xx); no host, tenant, address or employer system appears, and
 * no figure is presented as a real result.
 */
export type ConsoleLineKind = "cmd" | "ok" | "info" | "ask" | "warn";

export type ConsoleScenario = {
  id: string;
  /** "Name · detail": the detail is hidden on narrow screens. */
  label: LS;
  /** Case study the scenario comes from. */
  projectId: string;
  lines: { kind: ConsoleLineKind; text: LS }[];
};

export const consoleScenarios: ConsoleScenario[] = [
  {
    id: "reconciliation",
    label: { en: "Reconciliation · data", fr: "Rapprochement · données" },
    projectId: "gildan-data-reconciliation",
    lines: [
      { kind: "cmd", text: { en: "$ reconcile --source “System A” --target “System B”", fr: "$ reconcile --source « Système A » --cible « Système B »" } },
      { kind: "info", text: { en: "Hourly snapshot of both systems", fr: "Instantané horaire des deux systèmes" } },
      { kind: "info", text: { en: "Comparing the two snapshots", fr: "Comparaison des deux instantanés" } },
      { kind: "warn", text: { en: "Discrepancies grouped by type: missing in one system, value mismatch, stale sync", fr: "Écarts regroupés par type : absent d'un système, valeur différente, synchronisation périmée" } },
      { kind: "ok", text: { en: "Report written, each group linked to a procedure: PROC-SYNC-01, PROC-SYNC-02, PROC-SYNC-03", fr: "Rapport produit, chaque groupe lié à une procédure : PROC-SYNC-01, PROC-SYNC-02, PROC-SYNC-03" } },
    ],
  },
  {
    id: "m365",
    label: { en: "M365 · accounts", fr: "M365 · comptes" },
    projectId: "m365-azure-ai-lab",
    lines: [
      { kind: "cmd", text: { en: "PS> New-LabUsersFromCsv -Path .\\users.csv -WhatIf", fr: "PS> New-LabUsersFromCsv -Path .\\users.csv -WhatIf" } },
      { kind: "info", text: { en: "Preview (-WhatIf): 12 users selected, nothing written", fr: "Aperçu (-WhatIf) : 12 utilisateurs sélectionnés, rien n'est écrit" } },
      { kind: "ok", text: { en: "Target check: tenant novatech-lab", fr: "Vérification de la cible : locataire novatech-lab" } },
      { kind: "ask", text: { en: "Typed confirmation: target confirmed (bulk creation of users from the CSV)", fr: "Confirmation saisie : cible confirmée (création en lot des utilisateurs à partir du CSV)" } },
      { kind: "ok", text: { en: "Applied: created 8, already existed 4, skipped 0, failed 0, manager links 11", fr: "Appliqué : 8 créés, 4 existaient déjà, 0 ignoré, 0 échec, 11 liens de gestionnaire" } },
      { kind: "info", text: { en: "Log and inventory updated", fr: "Journal et inventaire mis à jour" } },
    ],
  },
  {
    id: "jd",
    label: { en: "JD Market · alerts", fr: "JD Market · alertes" },
    projectId: "jd-market-v2",
    lines: [
      { kind: "cmd", text: { en: "scheduler: due search queued", fr: "planificateur : recherche à lancer mise en file d'attente" } },
      { kind: "info", text: { en: "A worker claims the job with a lease", fr: "Un worker prend la tâche avec un bail" } },
      { kind: "info", text: { en: "One marketplace per search", fr: "Une place de marché par recherche" } },
      { kind: "info", text: { en: "Listings normalized, already-seen ones dropped", fr: "Annonces normalisées, celles déjà vues écartées" } },
      { kind: "info", text: { en: "AI score from 1 to 5, fallback model if needed", fr: "Score IA de 1 à 5, modèle de repli au besoin" } },
      { kind: "ok", text: { en: "Rule met: score at least the user's strictness", fr: "Règle respectée : score au moins égal à la rigueur de l'utilisateur" } },
      { kind: "ok", text: { en: "Alert written to the outbox, delivered by push or Telegram", fr: "Alerte écrite dans la boîte d'envoi, livrée par notification push ou Telegram" } },
    ],
  },
];
