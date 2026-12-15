import type { LS } from "./types";

/**
 * Hero console: three short, illustrative runs drawn from the case studies.
 * Sample data only; every step matches what the project really does.
 */
export type ConsoleLineKind = "cmd" | "ok" | "info" | "ask" | "warn";

export type ConsoleScenario = {
  id: string;
  label: LS;
  /** Case study the scenario comes from. */
  projectId: string;
  lines: { kind: ConsoleLineKind; text: LS }[];
};

export const consoleScenarios: ConsoleScenario[] = [
  {
    id: "m365",
    label: { en: "M365 · accounts", fr: "M365 · comptes" },
    projectId: "m365-azure-ai-lab",
    lines: [
      { kind: "cmd", text: { en: "PS> .\\New-LabUsers.ps1 -Csv .\\hr.csv -WhatIf", fr: "PS> .\\New-LabUsers.ps1 -Csv .\\rh.csv -WhatIf" } },
      { kind: "ok", text: { en: "Target tenant verified: NovaTech lab (trial)", fr: "Tenant cible vérifié : labo NovaTech (essai)" } },
      { kind: "info", text: { en: "Preview: accounts, dynamic groups by department, group-based licences", fr: "Aperçu : comptes, groupes dynamiques par service, licences par groupe" } },
      { kind: "info", text: { en: "Nothing is written without approval", fr: "Rien n'est écrit sans approbation" } },
      { kind: "ask", text: { en: "Approve the changes? [y/N]  y", fr: "Approuver les changements ? [o/N]  o" } },
      { kind: "ok", text: { en: "Applied: every change is recorded for cleanup", fr: "Appliqué : chaque création est notée pour le nettoyage" } },
    ],
  },
  {
    id: "jd",
    label: { en: "JD Market · alerts", fr: "JD Market · alertes" },
    projectId: "jd-market-v2",
    lines: [
      { kind: "cmd", text: { en: "New watch: “automatic watch”", fr: "Nouvelle veille : « montre automatique »" } },
      { kind: "info", text: { en: "Five listing sites checked on the plan's schedule", fr: "Cinq sites d'annonces vérifiés selon l'horaire du forfait" } },
      { kind: "ok", text: { en: "New listing found", fr: "Nouvelle annonce trouvée" } },
      { kind: "info", text: { en: "AI score: matches what you're looking for", fr: "Score IA : correspond à ce que vous cherchez" } },
      { kind: "ok", text: { en: "Rules matched: alert sent to Telegram", fr: "Règles respectées : alerte envoyée sur Telegram" } },
    ],
  },
  {
    id: "trip",
    label: { en: "TripChecker · verdict", fr: "TripChecker · verdict" },
    projectId: "tripchecker",
    lines: [
      { kind: "cmd", text: { en: "Offer read on screen: $14.82 · 27 min · 14.2 mi", fr: "Offre lue à l'écran : 14,82 $ · 27 min · 14,2 mi" } },
      { kind: "info", text: { en: "Earnings: $0.55/min · $1.04/mi", fr: "Revenu : 0,55 $/min · 1,04 $/mi" } },
      { kind: "ok", text: { en: "Plausible reading: no impossible values", fr: "Lecture plausible : aucune valeur impossible" } },
      { kind: "info", text: { en: "Driver's rules: minimum fare, pickup, destination", fr: "Règles du chauffeur : tarif minimum, prise en charge, destination" } },
      { kind: "warn", text: { en: "Verdict: avoid this ride", fr: "Verdict : course à éviter" } },
    ],
  },
];
