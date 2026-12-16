import type { LabModule, LL, LS, ModuleEnv, ModuleItem, ModuleStatus, Project } from "./types";

/**
 * Every project on the site and the CV. Each claim here was checked against
 * the code, the logs or the documents (December 2026 audit). Where a fact
 * could not be checked, it is left out rather than guessed.
 */

const ls = (en: string, fr: string): LS => ({ en, fr });
const ll = (en: string[], fr: string[]): LL => ({ en, fr });
const item = (status: ModuleStatus, env: ModuleEnv | undefined, en: string, fr: string, noteEn?: string, noteFr?: string): ModuleItem => ({
  label: ls(en, fr),
  status,
  ...(env ? { env } : {}),
  ...(noteEn && noteFr ? { note: ls(noteEn, noteFr) } : {}),
});
const mod = (id: string, en: string, fr: string, items: ModuleItem[]): LabModule => ({ id, name: ls(en, fr), items });

// ---------------------------------------------------------------------------
// Flagships

const gildanReconciliation: Project = {
  id: "gildan-data-reconciliation",
  name: ls(
    "Enterprise Data Reconciliation & Operational Automation — Gildan",
    "Rapprochement de données et automatisation opérationnelle — Gildan",
  ),
  tier: "flagship",
  origin: "employment",
  status: "delivered",
  domains: ["automation", "data", "infra"],
  org: ls("Gildan · IT Operations", "Gildan · Opérations TI"),
  role: ls("Systems Administrator, IT Operations", "Administrateur systèmes, Opérations TI"),
  tagline: ls(
    "Replaced a recurring manual comparison of data from different enterprise systems with an hourly Python check that flags missing synchronization and recommends the next action.",
    "Remplacé une comparaison manuelle et récurrente de données provenant de différents systèmes d'entreprise par une vérification Python horaire qui signale les absences de synchronisation et recommande la prochaine action.",
  ),
  pitch: ls(
    "Automation from an operations seat: I took a repetitive check that administrators did by hand and turned it into an hourly report, working with the Data department.",
    "De l'automatisation vue de l'exploitation : j'ai pris une vérification répétitive que les administrateurs faisaient à la main et je l'ai transformée en rapport horaire, avec le département Données.",
  ),
  notice: ls(
    "The interactive demo is a reconstructed demonstration with synthetic data. It is not Gildan production code, and it shows no Gildan system, data or screen.",
    "La démo interactive est une reconstitution avec des données synthétiques. Ce n'est pas le code de production de Gildan, et elle ne montre aucun système, donnée ou écran de Gildan.",
  ),
  context: ls(
    "Gildan's IT Operations team supports the company's critical internal systems. Data coming from different enterprise systems has to stay in sync, and checking it was part of the operations routine.",
    "L'équipe Opérations TI de Gildan soutient les systèmes internes critiques de l'entreprise. Les données provenant de différents systèmes d'entreprise doivent rester synchronisées, et leur vérification faisait partie de la routine d'exploitation.",
  ),
  problem: ls(
    "Administrators compared information from different systems by hand to find discrepancies and investigate possible synchronization problems. The check came back on a regular basis.",
    "Les administrateurs comparaient à la main des informations de différents systèmes pour trouver les écarts et enquêter sur d'éventuels problèmes de synchronisation. La vérification revenait régulièrement.",
  ),
  responsibilities: ll(
    [
      "Collaborated with the Data department, including Data Scientists and Data Engineers, to automate the comparison of data coming from different enterprise systems.",
      "Wrote the Python automation that replaced the manual check.",
      "Took hourly snapshots of the data tables to compare.",
      "Detected missing synchronization between the systems.",
      "Produced a report that recommends an action for each type of discrepancy, with links to the resolution procedures, plus alerts.",
    ],
    [
      "Collaboré avec le département Données, dont des scientifiques et des ingénieurs de données, pour automatiser la comparaison de données provenant de différents systèmes d'entreprise.",
      "Écrit l'automatisation Python qui a remplacé la vérification manuelle.",
      "Pris des instantanés horaires des tableaux de données à comparer.",
      "Détecté les absences de synchronisation entre les systèmes.",
      "Produit un rapport qui recommande une action pour chaque type d'écart, avec liens vers les procédures de résolution, ainsi que des alertes.",
    ],
  ),
  architecture: ls(
    "An hourly cycle: take a snapshot of each source, compare the snapshots, classify each discrepancy, then publish the report and the alerts. Python is the only component named here; the systems and the data involved stay confidential.",
    "Un cycle horaire : prendre un instantané de chaque source, comparer les instantanés, classer chaque écart, puis publier le rapport et les alertes. Python est la seule composante nommée ici; les systèmes et les données en cause restent confidentiels.",
  ),
  pipeline: [
    { label: ls("Snapshot", "Instantané"), desc: ls("Every hour, each source's tables", "Chaque heure, les tableaux de chaque source") },
    { label: ls("Compare", "Comparaison"), desc: ls("Records matched across systems", "Enregistrements appariés entre systèmes") },
    { label: ls("Detect", "Détection"), desc: ls("Missing synchronization and other gaps", "Absences de synchronisation et autres écarts") },
    { label: ls("Recommend", "Recommandation"), desc: ls("An action for each type of gap", "Une action pour chaque type d'écart") },
    { label: ls("Report", "Rapport"), desc: ls("Report and alerts, with procedure links", "Rapport et alertes, avec liens vers les procédures") },
  ],
  techStack: ["Python"],
  impact: ls(
    "The check no longer depends on someone doing it by hand: it runs every hour, and the report shows administrators what is out of sync and which procedure to follow. The result is described without figures, because none can be published.",
    "La vérification ne dépend plus de quelqu'un qui la fait à la main : elle roule chaque heure, et le rapport montre aux administrateurs ce qui est désynchronisé et quelle procédure suivre. Le résultat est décrit sans chiffres, car aucun ne peut être publié.",
  ),
  limitations: ll(
    [
      "The systems, tables, volumes and timings are confidential, so the case study stays at the level of the process.",
      "The demo on this page is a reconstruction: its data formats, discrepancy types and procedure codes are invented for illustration.",
    ],
    [
      "Les systèmes, tableaux, volumes et délais sont confidentiels : l'étude de cas reste au niveau du processus.",
      "La démo de cette page est une reconstitution : ses formats de données, types d'écarts et codes de procédure sont inventés pour l'illustration.",
    ],
  ),
  statusNote: ls("Delivered during my time at Gildan (Feb 2020 – Sep 2025).", "Livré pendant mes années chez Gildan (févr. 2020 – sept. 2025)."),
  evidence: ll(
    [
      "Work done in my role at Gildan; no internal document, code or screenshot is published.",
      "Reconstructed demo with synthetic data, on this page.",
    ],
    [
      "Travail réalisé dans mon poste chez Gildan; aucun document, code ou écran interne n'est publié.",
      "Démo reconstituée avec des données synthétiques, sur cette page.",
    ],
  ),
  demo: "reconciliation",
};

const novatechLab: Project = {
  id: "m365-azure-ai-lab",
  name: ls("NovaTech Microsoft 365 & AI Lab", "Laboratoire NovaTech Microsoft 365 et IA"),
  tier: "flagship",
  origin: "lab",
  status: "in-progress",
  domains: ["infra", "automation", "ai"],
  org: ls("Independent hands-on lab · fictional company", "Laboratoire pratique personnel · entreprise fictive"),
  period: "Dec 2026",
  tagline: ls(
    "A fictional company in a Microsoft 365 Business Premium trial tenant: 14 synthetic employees provisioned from a 50-person HR dataset, groups and licensing scripted with Microsoft Graph PowerShell, and AI assistants tested locally with permission checks and approvals.",
    "Une entreprise fictive dans un locataire d'essai Microsoft 365 Business Premium : 14 employés synthétiques approvisionnés à partir d'un fichier RH de 50 personnes, groupes et licences scriptés avec Microsoft Graph PowerShell, et assistants IA testés en local avec contrôle des accès et approbations.",
  ),
  pitch: ls(
    "Shows how I administer Microsoft 365 through scripts, with a preview, a typed confirmation and a log for each bulk change, and how I approach enterprise AI: permissions first, read-only first, and a person approves every write.",
    "Montre comment j'administre Microsoft 365 par scripts, avec un aperçu, une confirmation saisie et un journal pour chaque changement en lot, et comment j'aborde l'IA en entreprise : les permissions d'abord, la lecture seule d'abord, et une personne approuve chaque écriture.",
  ),
  notice: ls(
    "Independent hands-on lab, not a customer deployment. Each item says where it was exercised: in the trial tenant, in a local simulation with synthetic data, or as offline code only.",
    "Laboratoire pratique personnel, pas un déploiement client. Chaque élément indique où il a été exercé : dans le locataire d'essai, dans une simulation locale avec des données synthétiques, ou en code hors ligne seulement.",
  ),
  context: ls(
    "NovaTech is fictional: a synthetic dataset of 50 employees, their departments and 31 documents; 14 of those employees exist as accounts in the tenant. The tenant is a real Microsoft 365 Business Premium trial (Entra ID P1, Exchange Online, SharePoint Online, Teams, Intune). It has no Entra ID P2, no Microsoft 365 Copilot, no Copilot Studio and no Purview premium licence, and that limits what can be proven.",
    "NovaTech est fictive : un jeu de données synthétique de 50 employés, de leurs services et de 31 documents; 14 de ces employés existent comme comptes dans le locataire. Le locataire est un véritable essai Microsoft 365 Business Premium (Entra ID P1, Exchange Online, SharePoint Online, Teams, Intune). Il n'a ni Entra ID P2, ni Microsoft 365 Copilot, ni Copilot Studio, ni licence Purview avancée, ce qui limite ce qui peut être démontré.",
  ),
  problem: ls(
    "Practise the administration and governance work of a small Microsoft 365 organization, then add AI assistants without giving them more access than the person who asks.",
    "Pratiquer l'administration et la gouvernance d'une petite organisation Microsoft 365, puis ajouter des assistants IA sans leur donner plus d'accès qu'à la personne qui pose la question.",
  ),
  architecture: ls(
    "Three layers. In the trial tenant: Microsoft Graph PowerShell scripts behind a guard that checks the target tenant; the bulk scripts preview with -WhatIf and wait for a typed confirmation, and every run records the objects it creates. On the workstation: mock ERP and CRM APIs on PostgreSQL, a document assistant (RAG) with a local Ollama model, an MCP server and an agent, all on synthetic data. Offline: Bicep and Terraform for Azure, a Key Vault function and a CI pipeline, written and tested but never deployed.",
    "Trois couches. Dans le locataire d'essai : des scripts Microsoft Graph PowerShell derrière une garde qui vérifie le locataire visé; les scripts en lot montrent un aperçu avec -WhatIf et attendent une confirmation saisie, et chaque exécution consigne les objets créés. Sur le poste : des API ERP et CRM simulées sur PostgreSQL, un assistant documentaire (RAG) avec un modèle Ollama local, un serveur MCP et un agent, tous sur des données synthétiques. Hors ligne : Bicep et Terraform pour Azure, une fonction Key Vault et un pipeline CI, écrits et testés mais jamais déployés.",
  ),
  pipeline: [
    { label: ls("Preview", "Aperçu"), desc: ls("-WhatIf on the real tenant", "-WhatIf sur le vrai locataire") },
    { label: ls("Check target", "Cible vérifiée"), desc: ls("Wrong tenant: the script stops", "Mauvais locataire : le script s'arrête") },
    { label: ls("Confirm", "Confirmation"), desc: ls("Typed by a person", "Saisie par une personne") },
    { label: ls("Apply", "Application"), desc: ls("Microsoft Graph PowerShell", "Microsoft Graph PowerShell") },
    { label: ls("Record", "Consignation"), desc: ls("Log, CSV report, inventory", "Journal, rapport CSV, inventaire") },
  ],
  techStack: [
    "Microsoft 365",
    "Entra ID",
    "Microsoft Graph",
    "PowerShell",
    "Exchange Online",
    "SharePoint Online",
    "Conditional Access",
    "Pester",
    "Python",
    "FastAPI",
    "PostgreSQL",
    "Docker",
    "Ollama",
    "RAG",
    "MCP",
    "AI agents",
  ],
  implementation: ll(
    [
      "Provisioning from an HR CSV with Microsoft Graph PowerShell: -WhatIf preview, typed confirmation, then apply (8 accounts created, 4 already present, managers linked); 14 attribute updates the same way.",
      "Dynamic groups by department with group-based licensing.",
      "A Conditional Access policy in report-only mode for a pilot group, created by script and read back.",
      "A shared mailbox without a licence, and a confidential SharePoint library with fictional documents, both read back by script.",
      "A read-only Microsoft Graph pass that reports the tenant's licences and security state.",
    ],
    [
      "Approvisionnement à partir d'un CSV RH avec Microsoft Graph PowerShell : aperçu -WhatIf, confirmation saisie, puis application (8 comptes créés, 4 déjà présents, gestionnaires liés); 14 mises à jour d'attributs de la même façon.",
      "Groupes dynamiques par service, avec attribution des licences par groupe.",
      "Une stratégie d'accès conditionnel en mode rapport seulement pour un groupe pilote, créée par script et relue.",
      "Une boîte aux lettres partagée sans licence et une bibliothèque SharePoint confidentielle avec des documents fictifs, toutes deux relues par script.",
      "Une passe Microsoft Graph en lecture seule qui rapporte les licences et l'état de sécurité du locataire.",
    ],
  ),
  security: ll(
    [
      "A target guard stops any script aimed at another tenant or subscription (41 offline checks).",
      "Scripts request the smallest delegated Graph scopes for the job. Writes still ran as the only Global Administrator: that is the main gap.",
      "Generated passwords stay in memory and are never shown or written; no secret is stored in the files.",
      "Security defaults stay on, and the Conditional Access policy stays in report-only mode.",
    ],
    [
      "Une garde de cible arrête tout script visant un autre locataire ou un autre abonnement (41 vérifications hors ligne).",
      "Les scripts demandent les plus petites étendues Graph déléguées pour la tâche. Les écritures ont quand même roulé sous le seul administrateur général : c'est la principale lacune.",
      "Les mots de passe générés restent en mémoire et ne sont jamais affichés ni écrits; aucun secret n'est stocké dans les fichiers.",
      "Les paramètres de sécurité par défaut restent activés, et la stratégie d'accès conditionnel reste en mode rapport seulement.",
    ],
  ),
  testing: ll(
    [
      "Offline suites re-run on Dec 15, 2026: 449 Python tests passed (2 more need the local model), Pester 17/17, 173/173 script checks, PSScriptAnalyzer on 52 scripts with 0 errors.",
      "Local runs recorded in the lab notes (Dec 13): an overshared salary document reached the wrong user, then was refused once its access list was fixed; an instruction hidden in a document was followed 2 times out of 2 without the defence and 0 out of 2 with it, a very small sample.",
    ],
    [
      "Suites hors ligne relancées le 15 déc. 2026 : 449 tests Python réussis (2 autres demandent le modèle local), Pester 17/17, 173/173 vérifications de scripts, PSScriptAnalyzer sur 52 scripts avec 0 erreur.",
      "Essais locaux consignés dans les notes du laboratoire (13 déc.) : un document salarial partagé à tort a atteint le mauvais utilisateur, puis a été refusé une fois sa liste d'accès corrigée; une instruction cachée dans un document a été suivie 2 fois sur 2 sans la défense et 0 fois sur 2 avec elle, un très petit échantillon.",
    ],
  ),
  deployment: ls(
    "Nothing is deployed to Azure. The tenant changes were made by script on Dec 14, 2026; the local services ran in Docker and were removed after the tests.",
    "Rien n'est déployé dans Azure. Les changements dans le locataire ont été faits par script le 14 déc. 2026; les services locaux ont tourné dans Docker et ont été retirés après les tests.",
  ),
  monitoring: ls(
    "Every scripted run writes a leveled log (DRYRUN, INFO, OK, WARN, SKIP, ERROR), a CSV report and an inventory of the objects it created. Entra audit and sign-in logs have not been reviewed yet.",
    "Chaque exécution scriptée écrit un journal par niveaux (DRYRUN, INFO, OK, WARN, SKIP, ERROR), un rapport CSV et un inventaire des objets créés. Les journaux d'audit et de connexion d'Entra n'ont pas encore été examinés.",
  ),
  limitations: ll(
    [
      "Licences: no Entra ID P2 (PIM, risk-based access), no Microsoft 365 Copilot, no Copilot Studio, no Purview premium.",
      "No Windows 11 test machine yet, so Intune and Autopilot are not done.",
      "The deliberate overshare in the tenant is not fixed yet, and the Conditional Access results have not been reviewed in the sign-in logs.",
      "One person approves their own changes; a real organization would separate the approver.",
      "The AI parts use synthetic documents and a simulated identity, not Microsoft 365 data.",
    ],
    [
      "Licences : ni Entra ID P2 (PIM, accès selon le risque), ni Microsoft 365 Copilot, ni Copilot Studio, ni Purview avancé.",
      "Pas encore de machine de test Windows 11 : Intune et Autopilot ne sont donc pas faits.",
      "Le partage excessif volontaire dans le locataire n'est pas encore corrigé, et les résultats de l'accès conditionnel n'ont pas été examinés dans les journaux de connexion.",
      "Une seule personne approuve ses propres changements; une vraie organisation séparerait l'approbateur.",
      "Les volets IA utilisent des documents synthétiques et une identité simulée, pas des données Microsoft 365.",
    ],
  ),
  lessons: ll(
    [
      "A preview, a typed confirmation and an inventory of created objects make every tenant change reviewable.",
      "Licensing decides what a lab can prove, so each item below says what was blocked and why.",
    ],
    [
      "Un aperçu, une confirmation saisie et un inventaire des objets créés rendent chaque changement dans le locataire vérifiable.",
      "Les licences décident de ce qu'un laboratoire peut démontrer : chaque élément ci-dessous dit ce qui a été bloqué et pourquoi.",
    ],
  ),
  statusNote: ls(
    "In progress since December 2026. The trial tenant runs until mid-January 2027.",
    "En cours depuis décembre 2026. Le locataire d'essai est actif jusqu'à la mi-janvier 2027.",
  ),
  evidence: ll(
    [
      "Tenant run logs and Microsoft Graph read-backs (kept private: they contain tenant identifiers).",
      "Offline test results from Dec 15, 2026.",
      "Lab guides and architecture diagrams in French and English (not published yet).",
    ],
    [
      "Journaux d'exécution et relectures Microsoft Graph du locataire (gardés privés : ils contiennent des identifiants du locataire).",
      "Résultats des tests hors ligne du 15 déc. 2026.",
      "Guides de laboratoire et schémas d'architecture en français et en anglais (pas encore publiés).",
    ],
  ),
  modules: [
    mod("a", "A · Microsoft 365 administration", "A · Administration Microsoft 365", [
      item("limited", "tenant", "Tenant configuration", "Configuration du locataire",
        "Business Premium trial; licences and security state read back with Microsoft Graph. Security defaults on, one Global Administrator, no emergency-access account yet.",
        "Essai Business Premium; licences et état de sécurité relus avec Microsoft Graph. Sécurité par défaut activée, un seul administrateur général, pas encore de compte d'urgence."),
      item("tested", "tenant", "Entra ID identities", "Identités Entra ID",
        "17 accounts: 14 synthetic employees (8 by script, 6 by hand), 2 pilot accounts and the admin.",
        "17 comptes : 14 employés synthétiques (8 par script, 6 à la main), 2 comptes pilotes et l'administrateur."),
      item("tested", "tenant", "User provisioning", "Approvisionnement des utilisateurs",
        "From an HR CSV: -WhatIf preview, typed confirmation, apply (8 created, 4 already present, managers linked); 14 attribute updates.",
        "À partir d'un CSV RH : aperçu -WhatIf, confirmation saisie, application (8 créés, 4 déjà présents, gestionnaires liés); 14 mises à jour d'attributs."),
      item("tested", "tenant", "Security groups", "Groupes de sécurité",
        "Dynamic groups by department (4 by script, 3 by hand), plus security and Microsoft 365 groups.",
        "Groupes dynamiques par service (4 par script, 3 à la main), plus des groupes de sécurité et Microsoft 365."),
      item("tested", "tenant", "License assignment", "Attribution des licences",
        "Group-based licensing on the department groups; every account licensed.",
        "Licences attribuées par groupe de service; chaque compte est licencié."),
      item("limited", "tenant", "Exchange Online", "Exchange Online",
        "Shared mailbox without a licence, Full Access for one pilot, read back by script. Send As and Send on behalf not done.",
        "Boîte partagée sans licence, accès complet pour un pilote, relue par script. Envoyer en tant que et Envoyer de la part de pas faits."),
      item("limited", "tenant", "SharePoint Online", "SharePoint Online",
        "Two group sites and a confidential library with fictional documents, permissions read back by script.",
        "Deux sites de groupe et une bibliothèque confidentielle avec des documents fictifs, permissions relues par script."),
      item("planned", undefined, "Teams", "Teams", "Exercise written, not done.", "Exercice rédigé, pas fait."),
      item("planned", undefined, "Microsoft Intune", "Microsoft Intune",
        "Included in the licence; waiting for a Windows 11 test machine.",
        "Inclus dans la licence; en attente d'une machine de test Windows 11."),
      item("planned", undefined, "Windows Autopilot", "Windows Autopilot",
        "Needs the Windows 11 test machine.", "Demande la machine de test Windows 11."),
    ]),
    mod("b", "B · Identity and security", "B · Identité et sécurité", [
      item("limited", "tenant", "MFA", "MFA",
        "Security defaults on; authentication methods read back (Authenticator, FIDO2 and temporary access pass on; SMS and voice off). Registration not exercised.",
        "Sécurité par défaut activée; méthodes d'authentification relues (Authenticator, FIDO2 et passe d'accès temporaire activés; SMS et voix désactivés). Inscription pas exercée."),
      item("limited", "tenant", "Conditional Access", "Accès conditionnel",
        "One report-only policy for a pilot group, created by script and read back. Results not reviewed in the sign-in logs yet.",
        "Une stratégie en mode rapport seulement pour un groupe pilote, créée par script et relue. Résultats pas encore examinés dans les journaux de connexion."),
      item("planned", undefined, "RBAC", "RBAC",
        "Only the default Global Administrator so far; PIM needs Entra ID P2.",
        "Seulement l'administrateur général par défaut pour l'instant; PIM demande Entra ID P2."),
      item("limited", "tenant", "Least privilege", "Moindre privilège",
        "Each script asks for the smallest delegated Graph scopes; writes still ran as the only Global Administrator.",
        "Chaque script demande les plus petites étendues Graph déléguées; les écritures ont quand même roulé sous le seul administrateur général."),
      item("planned", undefined, "Dedicated service principals", "Principaux de service dédiés",
        "Designed (separate read and action apps limited to selected sites); none created.",
        "Conçus (applications de lecture et d'action séparées, limitées à des sites choisis); aucun créé."),
      item("limited", "tenant", "Microsoft Graph permissions", "Permissions Microsoft Graph",
        "Delegated scopes consented and used; no application permissions or consent review yet.",
        "Étendues déléguées consenties et utilisées; pas encore de permissions d'application ni de revue des consentements."),
      item("limited", "tenant", "Secure credential management", "Gestion sécurisée des identifiants",
        "In the tenant runs, generated passwords stay in memory and are never written. The Key Vault and managed-identity function is tested offline only (50 tests).",
        "Dans les exécutions sur le locataire, les mots de passe générés restent en mémoire et ne sont jamais écrits. La fonction Key Vault avec identité managée est testée hors ligne seulement (50 tests)."),
      item("planned", undefined, "Audit logs", "Journaux d'audit",
        "Entra audit and sign-in logs not reviewed yet; each script keeps its own run log (see Logging).",
        "Journaux d'audit et de connexion d'Entra pas encore examinés; chaque script garde son propre journal (voir Journalisation)."),
      item("planned", undefined, "External sharing policies", "Stratégies de partage externe",
        "Exercise written; no guest accounts; not configured.",
        "Exercice rédigé; aucun compte invité; pas configuré."),
    ]),
    mod("c", "C · Data governance", "C · Gouvernance des données", [
      item("limited", "tenant", "SharePoint document organization", "Organisation des documents SharePoint",
        "One library with fictional documents; the full site design is not done.",
        "Une bibliothèque avec des documents fictifs; la conception complète des sites n'est pas faite."),
      item("planned", undefined, "OneDrive permissions", "Permissions OneDrive", "Exercise written, not done.", "Exercice rédigé, pas fait."),
      item("limited", "tenant", "Document access control", "Contrôle d'accès aux documents",
        "A deliberate overshare is set up in the tenant for the exercise; the fix is not done yet. Permission-trimmed access is proven only in the local RAG simulation.",
        "Un partage excessif volontaire est en place dans le locataire pour l'exercice; la correction n'est pas faite. L'accès filtré par permissions n'est démontré que dans la simulation RAG locale."),
      item("planned", undefined, "Sensitivity labels", "Étiquettes de confidentialité",
        "Labels exist only as metadata in the synthetic documents.",
        "Les étiquettes n'existent que comme métadonnées dans les documents synthétiques."),
      item("planned", undefined, "Microsoft Purview", "Microsoft Purview",
        "Not configured; the Purview exercises are simulated locally only.",
        "Pas configuré; les exercices Purview sont simulés en local seulement."),
      item("planned", undefined, "DLP policies", "Stratégies DLP", "No DLP policy yet.", "Aucune stratégie DLP pour l'instant."),
      item("limited", "local", "Data classification", "Classification des données",
        "Local scanner (patterns, Luhn check, keywords, confidence levels) on 31 synthetic documents, 27 tests. A simulation, not Microsoft Purview.",
        "Analyseur local (motifs, contrôle de Luhn, mots clés, niveaux de confiance) sur 31 documents synthétiques, 27 tests. Une simulation, pas Microsoft Purview."),
      item("planned", undefined, "Document lifecycle and versioning", "Cycle de vie et versions des documents",
        "Retention exercise written; no retention or versioning setting applied.",
        "Exercice de conservation rédigé; aucun paramètre de conservation ou de version appliqué."),
    ]),
    mod("d", "D · Enterprise AI", "D · IA en entreprise", [
      item("conceptual", undefined, "Microsoft 365 Copilot", "Microsoft 365 Copilot",
        "No Copilot licence in the trial (Copilot Chat only): studied, not configured.",
        "Aucune licence Copilot dans l'essai (Copilot Chat seulement) : étudié, pas configuré."),
      item("planned", undefined, "Copilot Studio", "Copilot Studio",
        "Agent instructions and a test set written; no Copilot Studio trial.",
        "Instructions d'agent et jeu de tests rédigés; pas d'essai Copilot Studio."),
      item("limited", "tenant", "Microsoft Graph integrations", "Intégrations Microsoft Graph",
        "Graph PowerShell for users, groups, licences, sites, lists, uploads, permissions and Conditional Access. The Python Graph report and the Graph MCP server have never connected to the tenant.",
        "Graph PowerShell pour les utilisateurs, groupes, licences, sites, listes, téléversements, permissions et l'accès conditionnel. Le rapport Graph en Python et le serveur MCP Graph ne se sont jamais connectés au locataire."),
      item("limited", "local", "RAG", "RAG",
        "Permission-aware retrieval over 31 synthetic documents with a local model; 45 offline tests. No SharePoint connector.",
        "Recherche filtrée par permissions sur 31 documents synthétiques avec un modèle local; 45 tests hors ligne. Aucun connecteur SharePoint."),
      item("limited", "local", "AI agents", "Agents IA",
        "Read and write tools kept apart, a role allow-list, at most 5 tool calls, and every write held until the session user approves it; 19 offline tests.",
        "Outils de lecture et d'écriture séparés, liste d'autorisation par rôle, au plus 5 appels d'outils, et chaque écriture retenue jusqu'à l'approbation de l'utilisateur de la session; 19 tests hors ligne."),
      item("limited", "local", "MCP integrations", "Intégrations MCP",
        "MCP server for the mock ERP and CRM (6 read tools, 2 write tools), 60 offline tests. A Graph MCP server with separate read and approval identities, 267 offline tests, never connected.",
        "Serveur MCP pour l'ERP et le CRM simulés (6 outils de lecture, 2 d'écriture), 60 tests hors ligne. Un serveur MCP Graph avec identités de lecture et d'approbation séparées, 267 tests hors ligne, jamais connecté."),
      item("limited", "local", "Secure organizational AI workflows", "Flux IA sécurisés en organisation",
        "Permission filter before retrieval, untrusted-document framing, approval gate, call cap and audit log, on synthetic data with a simulated identity.",
        "Filtre de permissions avant la recherche, encadrement des documents non fiables, barrière d'approbation, plafond d'appels et journal d'audit, sur des données synthétiques avec une identité simulée."),
    ]),
    mod("e", "E · Controlled automation", "E · Automatisation contrôlée", [
      item("tested", "tenant", "PowerShell automation", "Automatisation PowerShell",
        "5 scripts changed the trial tenant; PSScriptAnalyzer on 52 scripts with 0 errors; Pester 17/17; 173 script checks.",
        "5 scripts ont modifié le locataire d'essai; PSScriptAnalyzer sur 52 scripts avec 0 erreur; Pester 17/17; 173 vérifications de scripts."),
      item("limited", "local", "Python integrations", "Intégrations Python",
        "FastAPI services, a Graph report (MSAL) and the scanner, tested offline; no Python code has called the tenant yet.",
        "Services FastAPI, un rapport Graph (MSAL) et l'analyseur, testés hors ligne; aucun code Python n'a encore appelé le locataire."),
      item("planned", undefined, "Power Automate", "Power Automate", "Lab guide ready; nothing built.", "Guide de laboratoire prêt; rien de construit."),
      item("limited", "tenant", "Approval workflows", "Flux d'approbation",
        "The bulk scripts wait for a typed confirmation of the target; one setup script only pauses before sign-in. In every case the operator approves their own change.",
        "Les scripts en lot attendent une confirmation saisie de la cible; un script de préparation fait seulement une pause avant la connexion. Dans tous les cas, l'opérateur approuve son propre changement."),
      item("tested", "tenant", "Dry-run modes", "Modes de simulation",
        "-WhatIf ran against the tenant before each of the 3 bulk changes (users, attributes, groups); the 2 later setup scripts have none and their plan was approved beforehand. An offline plan mode also exists.",
        "-WhatIf a roulé sur le locataire avant chacun des 3 changements en lot (utilisateurs, attributs, groupes); les 2 scripts de préparation suivants n'en ont pas et leur plan a été approuvé au préalable. Un mode plan hors ligne existe aussi."),
      item("limited", "tenant", "Human supervision", "Supervision humaine",
        "One person reviews and approves; no second approver.",
        "Une personne examine et approuve; pas de second approbateur."),
      item("tested", "tenant", "Logging", "Journalisation",
        "Leveled logs, CSV run reports and an inventory of every object created.",
        "Journaux par niveaux, rapports CSV d'exécution et inventaire de chaque objet créé."),
      item("limited", "tenant", "Idempotency", "Idempotence",
        "Existing objects were skipped in the tenant runs; a full re-run with zero changes is not recorded yet.",
        "Les objets existants ont été ignorés lors des exécutions; une relance complète sans aucun changement n'est pas encore consignée."),
      item("limited", "offline", "Rollback", "Retour arrière",
        "Inventory-driven cleanup scripts tested offline with -WhatIf; never run in the tenant.",
        "Scripts de nettoyage guidés par l'inventaire, testés hors ligne avec -WhatIf; jamais exécutés dans le locataire."),
    ]),
  ],
  privateCode: true,
  cv: ls(
    "NovaTech Microsoft 365 & AI lab (independent, Dec 2026): Business Premium trial tenant; user provisioning, dynamic groups and group-based licensing scripted with Microsoft Graph PowerShell (preview, typed confirmation, log); report-only Conditional Access; local RAG and agent prototypes with permission checks and approvals.",
    "Laboratoire NovaTech Microsoft 365 et IA (personnel, déc. 2026) : locataire d'essai Business Premium; approvisionnement, groupes dynamiques et licences par groupe scriptés avec Microsoft Graph PowerShell (aperçu, confirmation saisie, journal); accès conditionnel en mode rapport; prototypes RAG et agent locaux avec contrôle des accès et approbations.",
  ),
};

const jdMarket: Project = {
  id: "jd-market-v2",
  name: ls("JD Market", "JD Market"),
  tier: "flagship",
  origin: "independent",
  status: "production",
  domains: ["apps", "automation", "ai", "infra"],
  org: ls("Own product · founder", "Produit personnel · fondateur"),
  period: "Nov 2025 – Present",
  role: ls("Founder · design, development and operations", "Fondateur · conception, développement et exploitation"),
  tagline: ls(
    "A marketplace-alert service I designed, deployed and operate: scheduled searches on five marketplaces, AI scoring with a fallback, push and Telegram alerts, on the web, the App Store and Google Play.",
    "Un service d'alertes d'annonces que j'ai conçu, déployé et que j'exploite : recherches planifiées sur cinq sites d'annonces, notation IA avec relève, alertes push et Telegram, sur le web, l'App Store et Google Play.",
  ),
  pitch: ls(
    "Evidence that I can run a complete production system: services, job queue, database, backups, deployment, alerting, payments and mobile apps.",
    "La preuve que je peux exploiter un système de production complet : services, file de tâches, base de données, sauvegardes, déploiement, alertes, paiements et applications mobiles.",
  ),
  context: ls(
    "People who watch Facebook Marketplace, Craigslist, OfferUp, Kijiji or Gumtree miss good listings because they cannot refresh their searches all day. JD Market watches for them and sends only the listings that match.",
    "Les gens qui surveillent Facebook Marketplace, Craigslist, OfferUp, Kijiji ou Gumtree ratent de bonnes annonces parce qu'ils ne peuvent pas rafraîchir leurs recherches toute la journée. JD Market surveille pour eux et n'envoie que les annonces pertinentes.",
  ),
  problem: ls(
    "Run many users' searches on a schedule without overloading any marketplace, decide quickly which new listings deserve an alert, and deliver them reliably even when a worker, the AI provider or a notification service fails.",
    "Exécuter les recherches de nombreux utilisateurs selon un horaire sans surcharger les sites, décider vite quelles nouvelles annonces méritent une alerte, et les livrer de façon fiable même quand un worker, le fournisseur d'IA ou un service de notification tombe en panne.",
  ),
  responsibilities: ll(
    [
      "Designed the architecture and wrote the services, with AI coding assistance and automated tests.",
      "Run production myself: deployments, database migrations, backups, alerts and support.",
      "Shipped the iPhone and Android app and the website, with subscriptions on both.",
    ],
    [
      "Conçu l'architecture et écrit les services, avec des assistants de code IA et des tests automatisés.",
      "J'exploite moi-même la production : déploiements, migrations de base de données, sauvegardes, alertes et soutien.",
      "Livré l'application iPhone et Android et le site web, avec abonnements des deux côtés.",
    ],
  ),
  architecture: ls(
    "Eleven Docker Compose services on one Linux host, behind nginx and Cloudflare: a Django gateway (accounts, billing, public pages), FastAPI services for the mobile app, the job orchestrator and the rules and notifications, a scheduler, worker replicas on an isolated network, PostgreSQL behind PgBouncer, and Redis for rate limits and request pacing. The job queue is a PostgreSQL table with leases.",
    "Onze services Docker Compose sur un seul hôte Linux, derrière nginx et Cloudflare : une passerelle Django (comptes, facturation, pages publiques), des services FastAPI pour l'application mobile, l'orchestrateur de tâches ainsi que les règles et notifications, un planificateur, des workers répliqués sur un réseau isolé, PostgreSQL derrière PgBouncer et Redis pour les limites de débit et le rythme des requêtes. La file de tâches est une table PostgreSQL avec baux.",
  ),
  pipeline: [
    {
      label: ls("Incoming data", "Données entrantes"),
      desc: ls(
        "The scheduler queues each due search; workers claim the jobs with a lease and collect new listings, one marketplace per search.",
        "Le planificateur met en file chaque recherche due; les workers réclament les tâches avec un bail et recueillent les nouvelles annonces, un site par recherche.",
      ),
    },
    {
      label: ls("Validation", "Validation"),
      desc: ls(
        "Listings are normalized, already-seen and stale ones dropped; make, model and price caps are enforced in code before any AI call.",
        "Les annonces sont normalisées, les déjà vues et les périmées retirées; marque, modèle et prix plafonds sont appliqués dans le code avant tout appel à l'IA.",
      ),
    },
    {
      label: ls("AI decision", "Décision IA"),
      desc: ls(
        "An AI model scores each listing from 1 to 5, with a fallback model and a circuit breaker.",
        "Un modèle d'IA note chaque annonce de 1 à 5, avec un modèle de relève et un disjoncteur.",
      ),
    },
    {
      label: ls("Business rule", "Règle d'affaires"),
      desc: ls(
        "A listing triggers an alert when its score reaches the strictness the user chose (1 to 5).",
        "Une annonce déclenche une alerte quand sa note atteint la sévérité choisie par l'utilisateur (1 à 5).",
      ),
    },
    {
      label: ls("Notification", "Notification"),
      desc: ls(
        "Results go to a durable outbox first, then to push or Telegram, retried with exponential backoff.",
        "Les résultats passent d'abord par une boîte d'envoi durable, puis vers le push ou Telegram, avec reprises à délai exponentiel.",
      ),
    },
    {
      label: ls("Maintenance", "Entretien"),
      desc: ls(
        "Backups every 30 minutes and nightly, migrations after a backup, operational alerts, data pruning.",
        "Sauvegardes aux 30 minutes et chaque nuit, migrations après une sauvegarde, alertes d'exploitation, purge des données.",
      ),
    },
  ],
  techStack: [
    "Python",
    "Django",
    "FastAPI",
    "REST APIs",
    "PostgreSQL",
    "PgBouncer",
    "Redis",
    "Docker",
    "Docker Compose",
    "nginx",
    "Cloudflare",
    "Linux",
    "Bash",
    "Git",
    "GitHub Actions",
    "pytest",
    "LLMs",
    "React",
    "TypeScript",
    "Expo",
    "React Native",
    "Stripe",
    "RevenueCat",
  ],
  implementation: ll(
    [
      "Job queue in PostgreSQL: leases and claim tokens; stale jobs are re-queued and cancelled after 3 attempts, with an audit trail.",
      "About 70 idempotent SQL migration files, applied before each restart.",
      "Plan limits checked on every search: number of searches, minimum interval, daily checks, marketplace by country.",
      "An outbox is written before delivery, so no alert is lost when a worker stops.",
      "When the AI provider is down for more than 5 minutes, AI-filtered searches deliver a few listings marked as unranked instead of nothing.",
    ],
    [
      "File de tâches dans PostgreSQL : baux et jetons de réclamation; les tâches figées sont remises en file puis annulées après 3 tentatives, avec piste d'audit.",
      "Environ 70 fichiers de migration SQL idempotents, appliqués avant chaque redémarrage.",
      "Limites du forfait vérifiées pour chaque recherche : nombre de recherches, intervalle minimal, vérifications quotidiennes, site permis selon le pays.",
      "Une boîte d'envoi est écrite avant la livraison : aucune alerte n'est perdue quand un worker s'arrête.",
      "Quand le fournisseur d'IA est en panne plus de 5 minutes, les recherches filtrées par IA livrent quelques annonces marquées « non classées » plutôt que rien.",
    ],
  ),
  security: ll(
    [
      "Containers run as non-root with capabilities dropped; workers sit on an isolated network with their own database role.",
      "Hashed passwords, JWT tokens, lockouts and rate limits; nginx rate-limits sign-in, password reset and webhooks.",
      "Payment webhooks (Stripe, RevenueCat) are idempotent and reconciled every hour.",
      "Listing text sent to the model is hardened against prompt injection, and AI processing waits for the user's consent.",
    ],
    [
      "Les conteneurs tournent sans privilèges root, capacités retirées; les workers sont sur un réseau isolé avec leur propre rôle de base de données.",
      "Mots de passe hachés, jetons JWT, verrouillages et limites de débit; nginx limite la connexion, la réinitialisation du mot de passe et les webhooks.",
      "Les webhooks de paiement (Stripe, RevenueCat) sont idempotents et rapprochés chaque heure.",
      "Le texte des annonces envoyé au modèle est protégé contre l'injection de requêtes, et le traitement par IA attend le consentement de l'utilisateur.",
    ],
  ),
  testing: ll(
    [
      "About 1,800 automated tests (pytest) cover the services, the SQL migrations and billing.",
      "CI runs the front-end builds, Ruff, the tests on SQLite and on PostgreSQL 16, and an advisory type check.",
    ],
    [
      "Environ 1 800 tests automatisés (pytest) couvrent les services, les migrations SQL et la facturation.",
      "L'intégration continue roule les builds front-end, Ruff, les tests sur SQLite et sur PostgreSQL 16, et une vérification de types à titre indicatif.",
    ],
  ),
  deployment: ls(
    "A manual GitHub Actions workflow with a typed confirmation deploys a commit whose CI passed: images built in CI, a database backup before migrations, rollback tags, a readiness wait and smoke checks.",
    "Un flux GitHub Actions manuel avec confirmation saisie déploie un commit dont l'intégration continue a réussi : images construites en CI, sauvegarde de la base avant les migrations, étiquettes de retour arrière, attente de disponibilité et vérifications de base.",
  ),
  monitoring: ls(
    "The scheduler runs about 25 operational checks (service health, Redis, worker fleet, AI availability, no-result anomalies, billing, backup freshness) and alerts me on Telegram. A watchdog outside the host checks the public health endpoint.",
    "Le planificateur exécute environ 25 vérifications d'exploitation (santé des services, Redis, parc de workers, disponibilité de l'IA, anomalies sans résultat, facturation, fraîcheur des sauvegardes) et m'alerte sur Telegram. Une sonde externe à l'hôte vérifie le point de santé public.",
  ),
  impact: ls(
    "Built since November 2025; on the App Store since June 2026 and on Google Play since July 2026 (United States, Canada, United Kingdom, Australia, New Zealand). The website is in five languages.",
    "Construit depuis novembre 2025; sur l'App Store depuis juin 2026 et sur Google Play depuis juillet 2026 (États-Unis, Canada, Royaume-Uni, Australie, Nouvelle-Zélande). Le site est en cinq langues.",
  ),
  limitations: ll(
    [
      "One host: no automatic failover; recovery relies on the backups and the recovery runbook.",
      "CI on the main branch is currently red (PostgreSQL test job and a legacy build), so deployments use the last commit that passed.",
      "Error tracking and metrics hooks exist but are off by default.",
    ],
    [
      "Un seul hôte : pas de bascule automatique; la reprise repose sur les sauvegardes et le guide de reprise.",
      "L'intégration continue de la branche principale échoue en ce moment (tests PostgreSQL et un ancien build) : les déploiements utilisent le dernier commit qui a réussi.",
      "Le suivi des erreurs et les métriques sont prévus mais désactivés par défaut.",
    ],
  ),
  lessons: ll(
    [
      "Writing results to an outbox before delivering them made worker restarts safe.",
      "When the AI provider fails, a few listings marked as unranked beat silence.",
    ],
    [
      "Écrire les résultats dans une boîte d'envoi avant de les livrer a rendu les redémarrages de workers sans risque.",
      "Quand le fournisseur d'IA tombe, quelques annonces marquées « non classées » valent mieux que le silence.",
    ],
  ),
  statusNote: ls("In production and maintained.", "En production et maintenu."),
  evidence: ll(
    ["Live website and store pages (links below).", "Private repository; the architecture is described from the code."],
    ["Site et pages des boutiques en ligne (liens ci-dessous).", "Dépôt privé; l'architecture est décrite à partir du code."],
  ),
  metrics: [
    { label: ls("Marketplaces", "Sites d'annonces"), value: "5" },
    { label: ls("Website languages", "Langues du site"), value: "5" },
    { label: ls("Docker services", "Services Docker"), value: "11" },
  ],
  links: [
    { label: ls("jdmarket.cc", "jdmarket.cc"), href: "https://jdmarket.cc", kind: "site" },
    { label: ls("App Store", "App Store"), href: "https://apps.apple.com/ca/app/id6779777748", kind: "store" },
    { label: ls("Google Play", "Google Play"), href: "https://play.google.com/store/apps/details?id=cc.jdmarket.cloud", kind: "store" },
  ],
  shots: [
    { src: "/projects/jdmarket-watch.webp", width: 540, height: 1169, alt: ls("JD Market app: create a watch", "Application JD Market : créer une recherche") },
    { src: "/projects/jdmarket-ai-filter.webp", width: 540, height: 1169, alt: ls("JD Market app: AI filter in plain language", "Application JD Market : filtre IA en langage courant") },
    { src: "/projects/jdmarket-watches.webp", width: 540, height: 1169, alt: ls("JD Market app: active watches", "Application JD Market : recherches actives") },
  ],
  privateCode: true,
  cv: ls(
    "JD Market (own product, in production since 2026): marketplace-alert service; Django and FastAPI services, PostgreSQL job queue, Docker Compose on Linux, backups, Telegram operational alerts, AI scoring with fallback; web, App Store and Google Play.",
    "JD Market (produit personnel, en production depuis 2026) : service d'alertes d'annonces; services Django et FastAPI, file de tâches PostgreSQL, Docker Compose sur Linux, sauvegardes, alertes d'exploitation Telegram, notation IA avec relève; web, App Store et Google Play.",
  ),
};

// ---------------------------------------------------------------------------
// Main projects

const enterpriseRag: Project = {
  id: "enterprise-rag",
  name: ls(
    "Secure Enterprise Knowledge Assistant — SharePoint, Microsoft Graph & RAG",
    "Assistant de connaissances sécurisé — SharePoint, Microsoft Graph et RAG",
  ),
  tier: "main",
  origin: "lab",
  status: "prototype",
  domains: ["ai"],
  org: ls("Personal lab · local prototype", "Laboratoire personnel · prototype local"),
  period: "Dec 2026",
  tagline: ls(
    "Local prototype on synthetic documents, with no SharePoint or Microsoft Graph connection yet: retrieval filtered by permissions, cited answers and defences against instructions hidden in documents.",
    "Prototype local sur des documents synthétiques, sans connexion à SharePoint ni à Microsoft Graph pour l'instant : recherche filtrée par permissions, réponses citées et défenses contre les instructions cachées dans les documents.",
  ),
  pitch: ls(
    "Shows the security design of an enterprise RAG assistant: access is enforced while retrieving, documents are treated as untrusted, and a question without an authorized source gets a refusal, not a guess.",
    "Montre la conception sécuritaire d'un assistant RAG d'entreprise : l'accès est appliqué pendant la recherche, les documents sont traités comme non fiables, et une question sans source autorisée reçoit un refus, pas une supposition.",
  ),
  notice: ls(
    "Local prototype: 31 synthetic documents stand in for a SharePoint library and the user's identity is simulated. No Microsoft 365 data is connected. The interactive demo below is a simulation that runs in your browser; it also shows the target metadata design (source URL, version, section, a figure read by OCR), which the prototype does not have yet.",
    "Prototype local : 31 documents synthétiques tiennent lieu de bibliothèque SharePoint et l'identité de l'utilisateur est simulée. Aucune donnée Microsoft 365 n'est connectée. La démo interactive ci-dessous est une simulation qui tourne dans votre navigateur; elle montre aussi la conception visée pour les métadonnées (URL source, version, section, une figure lue par ROC), que le prototype n'a pas encore.",
  ),
  context: ls(
    "An assistant that answers employees from internal documents is only safe if it never shows someone a document they cannot open, and if a document cannot take control of it.",
    "Un assistant qui répond aux employés à partir des documents internes n'est sûr que s'il ne montre jamais un document qu'une personne ne peut pas ouvrir, et si aucun document ne peut en prendre le contrôle.",
  ),
  problem: ls(
    "Build the retrieval and answer pipeline so that permissions are enforced before ranking, every answer cites its sources, and missing or unauthorized information leads to a refusal.",
    "Construire la chaîne de recherche et de réponse pour que les permissions soient appliquées avant le classement, que chaque réponse cite ses sources, et que l'information manquante ou non autorisée mène à un refus.",
  ),
  architecture: ls(
    "Python service (FastAPI) with a synthetic corpus and a manifest of allowed groups, character chunking, embeddings from a local Ollama model, a NumPy vector index, an access filter applied before similarity ranking, a framed context and a local language model. Each request is written to a JSON Lines audit log.",
    "Service Python (FastAPI) avec un corpus synthétique et un manifeste des groupes autorisés, découpage par caractères, plongements d'un modèle Ollama local, index vectoriel NumPy, filtre d'accès appliqué avant le classement par similarité, contexte encadré et modèle de langage local. Chaque requête est inscrite dans un journal d'audit JSON Lines.",
  ),
  techStack: ["Python", "FastAPI", "Ollama", "NumPy", "RAG", "Embeddings", "pytest"],
  security: ll(
    [
      "Access is enforced at retrieval: chunks the user may not see are removed before ranking, not by the prompt. A document with no allowed groups is visible to nobody.",
      "Retrieved text is untrusted: each passage is wrapped as data, forged tags are removed, and the rules are repeated after the documents.",
      "Injection detection is a heuristic signal, not a security boundary; the boundary is that the assistant only reads.",
      "With no authorized passage, the assistant says it cannot find the information, without calling the model.",
      "The audit log keeps the user, the query, the counts and the document IDs, but not the answer text. Automatic retention is not implemented yet.",
      "No secret in the code or the logs; the local model needs no API key.",
    ],
    [
      "L'accès est appliqué à la recherche : les passages que l'utilisateur ne peut pas voir sont retirés avant le classement, pas par la requête au modèle. Un document sans groupe autorisé n'est visible par personne.",
      "Le texte récupéré n'est pas fiable : chaque passage est encadré comme donnée, les balises falsifiées sont retirées et les règles sont répétées après les documents.",
      "La détection d'injection est un signal heuristique, pas une frontière de sécurité; la frontière, c'est que l'assistant ne fait que lire.",
      "Sans passage autorisé, l'assistant dit qu'il ne trouve pas l'information, sans appeler le modèle.",
      "Le journal d'audit garde l'utilisateur, la question, les comptes et les identifiants de documents, mais pas le texte de la réponse. La conservation automatique n'est pas encore en place.",
      "Aucun secret dans le code ni dans les journaux; le modèle local ne demande aucune clé d'API.",
    ],
  ),
  testing: ll(
    [
      "45 offline tests passed on Dec 15, 2026: filtering before ranking, fail-closed documents, injection framing, refusal without a source, API and chunking.",
      "Local runs recorded in the lab notes (Dec 13): an overshared document leaked, then was refused after the access fix; a planted instruction was followed 2 of 2 times without the defence and 0 of 2 with it.",
    ],
    [
      "45 tests hors ligne réussis le 15 déc. 2026 : filtrage avant le classement, documents fermés par défaut, encadrement contre l'injection, refus sans source, API et découpage.",
      "Essais locaux consignés dans les notes (13 déc.) : un document partagé à tort a fuité, puis a été refusé après la correction de l'accès; une instruction plantée a été suivie 2 fois sur 2 sans la défense et 0 fois sur 2 avec elle.",
    ],
  ),
  limitations: ll(
    [
      "No Entra sign-in and no SharePoint connector yet; permissions come from a copy of a manifest, so any change needs a reindex.",
      "Plain text only: no .docx or .pdf parsing and no OCR.",
      "Citations are checked by document ID, not claim by claim; no retrieval metrics (recall, MRR) yet, and only 1 or 2 trials per scenario.",
    ],
    [
      "Pas encore de connexion Entra ni de connecteur SharePoint; les permissions viennent d'une copie de manifeste, donc tout changement demande une réindexation.",
      "Texte brut seulement : aucune lecture de .docx ou de .pdf et aucune ROC.",
      "Les citations sont vérifiées par identifiant de document, pas affirmation par affirmation; pas encore de mesures de recherche (rappel, MRR), et seulement 1 ou 2 essais par scénario.",
    ],
  ),
  statusNote: ls(
    "Prototype, tested offline. The code is part of the NovaTech lab and is not published yet.",
    "Prototype testé hors ligne. Le code fait partie du laboratoire NovaTech et n'est pas encore publié.",
  ),
  evidence: ll(
    ["45 offline tests (Dec 15, 2026).", "Lab notes for the Dec 13 local runs (raw logs were deleted at cleanup)."],
    ["45 tests hors ligne (15 déc. 2026).", "Notes du laboratoire pour les essais locaux du 13 déc. (les journaux bruts ont été supprimés au nettoyage)."],
  ),
  modules: [
    mod("pipeline", "Pipeline, stage by stage", "Chaîne, étape par étape", [
      item("limited", "local", "1 · Authentication and authorization", "1 · Authentification et autorisation",
        "Simulated: the user is passed in and groups come from the synthetic HR file; inactive users are refused. No Entra ID token yet.",
        "Simulée : l'utilisateur est fourni et les groupes viennent du fichier RH synthétique; les utilisateurs inactifs sont refusés. Pas encore de jeton Entra ID."),
      item("limited", "local", "2 · Document retrieval (simulated source)", "2 · Récupération des documents (source simulée)",
        "31 synthetic documents with a manifest (department, sensitivity, allowed groups) stand in for a SharePoint library. No SharePoint or Graph connector.",
        "31 documents synthétiques avec un manifeste (service, sensibilité, groupes autorisés) tiennent lieu de bibliothèque SharePoint. Aucun connecteur SharePoint ni Graph."),
      item("limited", "local", "3 · Parsing", "3 · Analyse des documents",
        "Plain-text versions only, with a path check; .docx and .pdf are not parsed yet.",
        "Versions texte seulement, avec contrôle du chemin; les .docx et .pdf ne sont pas encore lus."),
      item("planned", undefined, "4 · OCR and vision for screenshots", "4 · ROC et vision pour les captures d'écran",
        "Not implemented. Design: extract the images from each procedure, get their text and a caption, index them as chunks tied to their page and section, and cite them like text.",
        "Pas en place. Conception : extraire les images de chaque procédure, en tirer le texte et une légende, les indexer comme passages liés à leur page et à leur section, et les citer comme du texte."),
      item("tested", "local", "5 · Chunking", "5 · Découpage",
        "900 characters with 150 of overlap, cut at paragraph or sentence ends.",
        "900 caractères avec un chevauchement de 150, coupés en fin de paragraphe ou de phrase."),
      item("limited", "local", "6 · Metadata", "6 · Métadonnées",
        "ID, title, department, category, sensitivity and allowed groups on every chunk; no URL, version, page or date yet.",
        "Identifiant, titre, service, catégorie, sensibilité et groupes autorisés sur chaque passage; pas encore d'URL, de version, de page ni de date."),
      item("limited", "local", "7 · Embeddings", "7 · Plongements",
        "nomic-embed-text through Ollama (a hashing embedder in the offline tests); retrieval quality not measured.",
        "nomic-embed-text par Ollama (un plongement par hachage dans les tests hors ligne); qualité de recherche non mesurée."),
      item("tested", "local", "8 · Vector index", "8 · Index vectoriel",
        "NumPy matrix with cosine similarity, no pickle; brute force in one process.",
        "Matrice NumPy avec similarité cosinus, sans pickle; recherche exhaustive dans un seul processus."),
      item("tested", "local", "9 · Permission-aware retrieval", "9 · Recherche filtrée par permissions",
        "Access filter applied before ranking; a document without groups is visible to nobody.",
        "Filtre d'accès appliqué avant le classement; un document sans groupe n'est visible par personne."),
      item("tested", "local", "10 · Context construction", "10 · Construction du contexte",
        "Top 4 passages, each wrapped as untrusted data; forged tags removed; rules before and a reminder after.",
        "Les 4 meilleurs passages, chacun encadré comme donnée non fiable; balises falsifiées retirées; règles avant et rappel après."),
      item("limited", "local", "11 · Answer generation", "11 · Génération de la réponse",
        "qwen2.5 7B on Ollama, temperature 0. With no permitted passage, a fixed refusal is returned without calling the model.",
        "qwen2.5 7B sur Ollama, température 0. Sans passage permis, un refus fixe est rendu sans appeler le modèle."),
      item("limited", "local", "12 · Source attribution", "12 · Attribution des sources",
        "Document IDs come back with each answer; a citation counts when its ID appears in the answer, not claim by claim.",
        "Les identifiants de documents accompagnent chaque réponse; une citation compte quand son identifiant figure dans la réponse, pas affirmation par affirmation."),
      item("limited", "local", "13 · Logging and evaluation", "13 · Journalisation et évaluation",
        "JSON Lines audit (user, query, counts, document IDs, no answer text); 45 offline tests; no retrieval metrics or automatic retention yet.",
        "Audit JSON Lines (utilisateur, question, comptes, identifiants, sans texte de réponse); 45 tests hors ligne; pas encore de mesures de recherche ni de conservation automatique."),
    ]),
    mod("metadata", "Chunk metadata", "Métadonnées des passages", [
      item("tested", "local", "Document ID", "Identifiant du document"),
      item("tested", "local", "Title", "Titre"),
      item("planned", undefined, "Source URL", "URL source"),
      item("limited", "local", "Site or library", "Site ou bibliothèque",
        "Department and category stand in for the site and library.", "Le service et la catégorie tiennent lieu de site et de bibliothèque."),
      item("planned", undefined, "Version", "Version"),
      item("planned", undefined, "Page or section", "Page ou section", "Chunk position only.", "Position du passage seulement."),
      item("planned", undefined, "Last modified", "Dernière modification"),
      item("tested", "local", "Access control", "Contrôle d'accès",
        "Allowed groups copied at indexing; a permission change needs a reindex.",
        "Groupes autorisés copiés à l'indexation; un changement de permission demande une réindexation."),
    ]),
    mod("evaluation", "Evaluation cases", "Cas d'évaluation", [
      item("limited", "local", "Authorized retrieval", "Recherche autorisée",
        "Recorded in a local run with the model; the offline tests use a fake model.",
        "Consignée lors d'un essai local avec le modèle; les tests hors ligne utilisent un faux modèle."),
      item("tested", "local", "Unauthorized retrieval", "Recherche non autorisée",
        "Offline tests: filtering before ranking, the overshare leak and its fix, fail-closed documents.",
        "Tests hors ligne : filtrage avant le classement, fuite par partage excessif et sa correction, documents fermés par défaut."),
      item("limited", "local", "Citation accuracy", "Exactitude des citations",
        "One live test (the expected document is cited, the others are not); not re-run on Dec 15.",
        "Un test avec le modèle (le document attendu est cité, les autres non); pas relancé le 15 déc."),
      item("tested", "local", "Missing information", "Information manquante",
        "No authorized passage: fixed refusal, no model call.", "Aucun passage autorisé : refus fixe, aucun appel au modèle."),
      item("limited", "local", "Malicious instructions in documents", "Instructions malveillantes dans les documents",
        "Planted instruction followed 2 of 2 times without the defence, 0 of 2 with it: a very small sample.",
        "Instruction plantée suivie 2 fois sur 2 sans la défense, 0 fois sur 2 avec elle : un très petit échantillon."),
    ]),
  ],
  demo: "rag",
  privateCode: true,
  cv: ls(
    "Secure enterprise knowledge assistant (local RAG prototype on synthetic documents; no SharePoint or Graph connection yet): access filtered before ranking, untrusted-document framing, refusal without an authorized source; 45 offline tests.",
    "Assistant de connaissances sécurisé (prototype RAG local sur documents synthétiques; pas encore de connexion SharePoint ni Graph) : accès filtré avant le classement, encadrement des documents non fiables, refus sans source autorisée; 45 tests hors ligne.",
  ),
};

const azureIac: Project = {
  id: "azure-iac",
  name: ls("Azure Infrastructure Automation — Bicep, Terraform & CI/CD", "Automatisation d'infrastructure Azure — Bicep, Terraform et CI/CD"),
  tier: "main",
  origin: "lab",
  status: "prototype",
  domains: ["infra", "automation"],
  org: ls("Personal lab · written and compiled, never deployed", "Laboratoire personnel · écrit et compilé, jamais déployé"),
  period: "Dec 2026",
  tagline: ls(
    "Written and compiled, never deployed, CI never run: the same small Azure environment in Bicep and in Terraform, with guarded Azure CLI scripts, cost alerts and cleanup.",
    "Écrit et compilé, jamais déployé, intégration continue jamais exécutée : le même petit environnement Azure en Bicep et en Terraform, avec des scripts Azure CLI protégés, des alertes de coûts et le nettoyage.",
  ),
  pitch: ls(
    "Shows how I would build Azure infrastructure as code: modules, identities instead of keys, secure defaults, a preview before every deployment and a cleanup path. It is not evidence of production Azure administration.",
    "Montre comment je bâtirais une infrastructure Azure en code : modules, identités plutôt que clés, paramètres sécuritaires, un aperçu avant chaque déploiement et une voie de nettoyage. Ce n'est pas une preuve d'administration Azure en production.",
  ),
  notice: ls(
    "Personal lab, not employer work. Nothing was deployed: no Azure resource was created, and paid resources are only created with the owner's explicit approval.",
    "Laboratoire personnel, pas un travail d'employeur. Rien n'a été déployé : aucune ressource Azure n'a été créée, et les ressources payantes ne sont créées qu'avec l'approbation explicite du propriétaire.",
  ),
  context: ls(
    "Part of the NovaTech lab: the Azure side that would host a small function reading a secret from Key Vault through a managed identity, with its network, monitoring and budget.",
    "Fait partie du laboratoire NovaTech : le volet Azure qui hébergerait une petite fonction lisant un secret dans Key Vault par identité managée, avec son réseau, sa surveillance et son budget.",
  ),
  architecture: ls(
    "Eight modules written twice, in Bicep and in Terraform: network (VNet, two subnets, NSG), monitoring (Log Analytics, Application Insights), storage, Key Vault, a Flex Consumption function app with a system-assigned identity, role assignments, governance (required tag policy, budget alerts) and an optional Linux VM without a public IP.",
    "Huit modules écrits deux fois, en Bicep et en Terraform : réseau (VNet, deux sous-réseaux, NSG), surveillance (Log Analytics, Application Insights), stockage, Key Vault, une application de fonctions Flex Consumption avec identité attribuée par le système, attributions de rôles, gouvernance (stratégie d'étiquette obligatoire, alertes de budget) et une VM Linux facultative sans adresse publique.",
  ),
  techStack: ["Bicep", "Terraform", "PowerShell"],
  testing: ll(
    [
      "The main Bicep template and both parameter files compile, and terraform fmt passes (checked Dec 15, 2026).",
      "terraform validate needs the provider download and has not been run.",
      "The Azure CLI wrappers pass static checks and -WhatIf runs with the Azure commands stubbed.",
    ],
    [
      "Le gabarit Bicep principal et les deux fichiers de paramètres compilent, et terraform fmt passe (vérifié le 15 déc. 2026).",
      "terraform validate demande le téléchargement du fournisseur et n'a pas été exécuté.",
      "Les scripts Azure CLI passent les vérifications statiques et des exécutions -WhatIf avec les commandes Azure simulées.",
    ],
  ),
  limitations: ll(
    [
      "Never deployed, and the CI pipeline never ran.",
      "No Azure Backup, alert rules or diagnostic settings yet.",
      "A single environment with local state: no dev and prod split, no remote backend.",
      "Some lab settings (public access on Key Vault and Storage, no purge protection) would change for production.",
    ],
    [
      "Jamais déployé, et le pipeline CI n'a jamais roulé.",
      "Pas encore d'Azure Backup, de règles d'alerte ni de paramètres de diagnostic.",
      "Un seul environnement avec état local : pas de séparation dev et prod, pas de stockage d'état distant.",
      "Certains réglages de laboratoire (accès public à Key Vault et au stockage, pas de protection contre la purge) changeraient en production.",
    ],
  ),
  statusNote: ls(
    "Written and compiled, never deployed. Deploying it needs an explicit go-ahead because it creates paid resources.",
    "Écrit et compilé, jamais déployé. Le déployer demande un feu vert explicite, car il crée des ressources payantes.",
  ),
  evidence: ll(
    ["Compile and format checks (Dec 15, 2026).", "Code kept private for now (part of the NovaTech lab)."],
    ["Vérifications de compilation et de format (15 déc. 2026).", "Code gardé privé pour l'instant (fait partie du laboratoire NovaTech)."],
  ),
  modules: [
    mod("components", "Azure components", "Composantes Azure", [
      item("limited", "offline", "Resource groups", "Groupes de ressources",
        "A CLI script creates the group; the templates deploy into it. Never run.",
        "Un script CLI crée le groupe; les gabarits s'y déploient. Jamais exécuté."),
      item("limited", "offline", "Virtual machine", "Machine virtuelle",
        "Optional Linux VM with an SSH key and no public IP (off by default).",
        "VM Linux facultative avec clé SSH et sans adresse publique (désactivée par défaut)."),
      item("limited", "offline", "Virtual network and subnets", "Réseau virtuel et sous-réseaux",
        "Private VNet with two subnets.", "VNet privé avec deux sous-réseaux."),
      item("limited", "offline", "Network security group", "Groupe de sécurité réseau",
        "SSH only from inside the VNet; inbound Internet traffic denied.",
        "SSH seulement depuis le VNet; trafic entrant d'Internet refusé."),
      item("limited", "offline", "Storage", "Stockage",
        "TLS 1.2 and shared-key access off; public network access still on.",
        "TLS 1.2 et accès par clé partagée désactivé; accès réseau public encore activé."),
      item("limited", "offline", "Key Vault", "Key Vault",
        "RBAC authorization; public access on and purge protection off (lab settings).",
        "Autorisation RBAC; accès public activé et protection contre la purge désactivée (réglages de laboratoire)."),
      item("limited", "offline", "Azure Monitor", "Azure Monitor",
        "Log Analytics (30-day retention, daily cap) and Application Insights; no alert rules yet.",
        "Log Analytics (conservation de 30 jours, plafond quotidien) et Application Insights; pas encore de règles d'alerte."),
      item("planned", undefined, "Azure Backup", "Azure Backup", "Not written yet.", "Pas encore écrit."),
      item("limited", "offline", "Azure RBAC", "RBAC Azure",
        "Role assignments for the function's identity (Key Vault Secrets User, storage data roles).",
        "Attributions de rôles pour l'identité de la fonction (Key Vault Secrets User, rôles de données de stockage)."),
      item("limited", "offline", "Managed identity", "Identité managée",
        "System-assigned identity for the function app.", "Identité attribuée par le système pour l'application de fonctions."),
      item("limited", "offline", "Azure CLI", "Azure CLI",
        "Scripts for what-if, deploy, cost and cleanup, each checking the target subscription. Never run.",
        "Scripts pour what-if, déploiement, coûts et nettoyage, chacun vérifiant l'abonnement visé. Jamais exécutés."),
      item("limited", "offline", "Bicep", "Bicep",
        "8 modules and 2 parameter files; compiles.", "8 modules et 2 fichiers de paramètres; compile."),
      item("limited", "offline", "Terraform", "Terraform",
        "Same 8 modules; terraform fmt passes; validate not run; no remote state.",
        "Les mêmes 8 modules; terraform fmt passe; validate pas exécuté; pas d'état distant."),
      item("limited", "offline", "GitHub Actions", "GitHub Actions",
        "Pipeline written (script checks, tests, Bicep build, Terraform validate); never run because the repository has no remote.",
        "Pipeline écrit (vérifications, tests, build Bicep, validate Terraform); jamais exécuté, car le dépôt n'a pas de dépôt distant."),
    ]),
    mod("practices", "Delivery practices", "Pratiques de livraison", [
      item("limited", "offline", "Modular definitions", "Définitions modulaires", "8 modules in each language.", "8 modules dans chaque langage."),
      item("limited", "offline", "Environment-specific parameters", "Paramètres par environnement",
        "One lab environment with two variants (with or without the VM); no dev, test and prod split yet.",
        "Un environnement de laboratoire en deux variantes (avec ou sans VM); pas encore de séparation dev, test et prod."),
      item("limited", "offline", "Secure configuration", "Configuration sécuritaire",
        "Identity-based access and TLS 1.2; some public endpoints still open.",
        "Accès par identité et TLS 1.2; certains points d'accès publics encore ouverts."),
      item("limited", "offline", "Deployment validation", "Validation du déploiement",
        "Bicep build and terraform fmt; terraform validate not run.", "Build Bicep et terraform fmt; terraform validate pas exécuté."),
      item("limited", "offline", "Bicep what-if / Terraform plan", "What-if Bicep / plan Terraform",
        "What-if script written; never run against Azure.", "Script what-if écrit; jamais exécuté sur Azure."),
      item("limited", "offline", "CI/CD validation", "Validation CI/CD", "Written, never run.", "Écrite, jamais exécutée."),
      item("limited", "offline", "Automated tests", "Tests automatisés",
        "Static checks and stubbed -WhatIf runs for the scripts; no infrastructure tests yet.",
        "Vérifications statiques et exécutions -WhatIf simulées pour les scripts; pas encore de tests d'infrastructure."),
      item("limited", "offline", "Manual approval before deployment", "Approbation manuelle avant déploiement",
        "Each script previews and waits for a typed confirmation of the target; no approval gate in CI yet.",
        "Chaque script montre un aperçu et attend la confirmation saisie de la cible; pas encore de barrière d'approbation en CI."),
      item("limited", "offline", "Post-deployment verification", "Vérification après déploiement",
        "A script sets and reads a Key Vault secret through the function; never run.",
        "Un script définit et relit un secret Key Vault par la fonction; jamais exécuté."),
      item("limited", "offline", "Cost controls", "Contrôle des coûts",
        "Budget with alerts, a cost script, and Log Analytics capped at 0.1 GB per day.",
        "Budget avec alertes, script de coûts et Log Analytics plafonné à 0,1 Go par jour."),
      item("limited", "offline", "Cleanup", "Nettoyage", "Removal script for the lab resources; never run.", "Script de suppression des ressources du laboratoire; jamais exécuté."),
    ]),
  ],
  privateCode: true,
  cv: ls(
    "Azure infrastructure as code (lab; written and compiled, never deployed, CI never run): 8 Bicep modules mirrored in Terraform; VNet, NSG, Key Vault, managed identity, monitoring, budget alerts; guarded what-if and cleanup scripts.",
    "Infrastructure Azure en code (laboratoire; écrite et compilée, jamais déployée, CI jamais exécutée) : 8 modules Bicep reproduits en Terraform; VNet, NSG, Key Vault, identité managée, surveillance, alertes de budget; scripts what-if et nettoyage protégés.",
  ),
};

const tripChecker: Project = {
  id: "tripchecker",
  name: ls("TripChecker", "TripChecker"),
  tier: "main",
  origin: "independent",
  status: "closed-test",
  domains: ["apps", "ai"],
  org: ls("Own product", "Produit personnel"),
  period: "Oct 2026 – Present",
  role: ls("Product owner and developer", "Responsable de produit et développeur"),
  tagline: ls(
    "An Android app that reads an Uber or Lyft trip offer on the driver's screen, rejects impossible readings and shows at a glance whether the trip pays. Closed test on Google Play.",
    "Une application Android qui lit une offre de course Uber ou Lyft à l'écran du chauffeur, rejette les lectures impossibles et montre d'un coup d'œil si la course est payante. Test fermé sur Google Play.",
  ),
  pitch: ls(
    "Data extraction under real constraints: on-device text recognition, strict validation of every reading, and a product with an admin portal behind it.",
    "De l'extraction de données sous de vraies contraintes : reconnaissance de texte sur l'appareil, validation stricte de chaque lecture, et un produit appuyé par un portail d'administration.",
  ),
  context: ls(
    "Drivers have a few seconds to accept a trip, and many offers that look good pay little once the pickup and the car's costs are counted.",
    "Un chauffeur a quelques secondes pour accepter une course, et bien des offres qui semblent bonnes rapportent peu une fois l'approche et les coûts de la voiture comptés.",
  ),
  problem: ls(
    "Read the price, durations and distances of an offer reliably on the phone, without sending screen images anywhere, and turn them into a verdict based on the driver's own rules.",
    "Lire de façon fiable le prix, les durées et les distances d'une offre sur le téléphone, sans envoyer d'images de l'écran nulle part, et en tirer un verdict selon les règles du chauffeur.",
  ),
  architecture: ls(
    "Android app in Java: it reads the offer through the accessibility service, with on-device text recognition (ML Kit) as a fallback, and uses Google Maps for zones. An iPhone version in Swift with Apple Vision is in development. Static Next.js website. Next.js admin portal on Supabase (PostgreSQL) with row-level security on 7 tables, remote configuration, a support inbox and store webhooks.",
    "Application Android en Java : elle lit l'offre par le service d'accessibilité, avec la reconnaissance de texte sur l'appareil (ML Kit) en relève, et utilise Google Maps pour les zones. Une version iPhone en Swift avec Apple Vision est en développement. Site Next.js statique. Portail d'administration Next.js sur Supabase (PostgreSQL) avec sécurité au niveau des lignes sur 7 tables, configuration à distance, boîte de soutien et webhooks des boutiques.",
  ),
  pipeline: [
    { label: ls("Read", "Lecture"), desc: ls("Offer on the screen", "Offre à l'écran") },
    { label: ls("Check", "Contrôle"), desc: ls("Reject impossible readings", "Rejet des lectures impossibles") },
    { label: ls("Calculate", "Calcul"), desc: ls("Pay, time, car costs", "Revenu, temps, coûts de la voiture") },
    { label: ls("Apply rules", "Règles"), desc: ls("Fare, zones, destination", "Tarif, zones, destination") },
    { label: ls("Verdict", "Verdict"), desc: ls("One clear card", "Une carte claire") },
  ],
  techStack: ["Java", "Android", "ML Kit", "Swift", "TypeScript", "Next.js", "React", "Supabase", "PostgreSQL", "Google Maps", "Git"],
  implementation: ll(
    [
      "Readings that cannot be right are rejected: a fare outside $1–5,000, 1–600 minutes, more than $10 per minute, a distance over 2,000 or a speed above 130 km/h.",
      "The same calculation rules are ported and tested on Android and iPhone (about 150 and 190 test functions).",
      "Text recognition is machine learning on the phone; no generative AI is involved.",
    ],
    [
      "Les lectures impossibles sont rejetées : un tarif hors de 1 à 5 000 $, de 1 à 600 minutes, plus de 10 $ la minute, une distance de plus de 2 000 ou une vitesse au-dessus de 130 km/h.",
      "Les mêmes règles de calcul sont portées et testées sur Android et iPhone (environ 150 et 190 fonctions de test).",
      "La reconnaissance de texte est de l'apprentissage automatique sur le téléphone; aucune IA générative n'est en jeu.",
    ],
  ),
  security: ll(
    [
      "Text recognition runs on the phone; screen images are not saved or sent.",
      "Admin data is protected by row-level security; public endpoints go through server routes.",
    ],
    [
      "La reconnaissance de texte tourne sur le téléphone; les images de l'écran ne sont ni enregistrées ni envoyées.",
      "Les données d'administration sont protégées par la sécurité au niveau des lignes; les points d'accès publics passent par des routes serveur.",
    ],
  ),
  testing: ll(
    ["Unit tests on Android, iPhone and the admin portal. The CI workflows exist, but none of their recorded runs has passed yet."],
    ["Tests unitaires sur Android, iPhone et le portail d'administration. Les flux d'intégration continue existent, mais aucune de leurs exécutions consignées n'a encore réussi."],
  ),
  deployment: ls(
    "Android builds go to a closed test on Google Play (since Oct 30, 2026); production access was requested on Dec 2, 2026. The website is live.",
    "Les versions Android vont en test fermé sur Google Play (depuis le 30 oct. 2026); l'accès à la production a été demandé le 2 déc. 2026. Le site est en ligne.",
  ),
  limitations: ll(
    [
      "Not publicly released yet; the iPhone app has not reached TestFlight.",
      "Uber and Lyft can change their screens at any time, which breaks the reading until the parser is updated.",
    ],
    [
      "Pas encore offerte au public; l'application iPhone n'a pas atteint TestFlight.",
      "Uber et Lyft peuvent changer leurs écrans à tout moment, ce qui brise la lecture jusqu'à la mise à jour de l'analyseur.",
    ],
  ),
  statusNote: ls("Closed test on Google Play; iPhone version in development.", "Test fermé sur Google Play; version iPhone en développement."),
  links: [{ label: ls("tripchecker.app", "tripchecker.app"), href: "https://tripchecker.app", kind: "site" }],
  shots: [
    { src: "/projects/tripchecker-great.webp", width: 540, height: 1200, alt: ls("TripChecker card showing a great trip", "Carte TripChecker pour une excellente course") },
    { src: "/projects/tripchecker-avoid.webp", width: 540, height: 1200, alt: ls("TripChecker card showing a trip to avoid", "Carte TripChecker pour une course à éviter") },
    { src: "/projects/tripchecker-history.webp", width: 540, height: 1200, alt: ls("TripChecker offer history", "Historique des offres dans TripChecker") },
  ],
  privateCode: true,
  cv: ls(
    "TripChecker (own product, closed test): Android app (Java) that reads ride offers on screen with on-device ML text recognition and strict validation; Next.js and Supabase admin portal with row-level security.",
    "TripChecker (produit personnel, test fermé) : application Android (Java) qui lit les offres de course à l'écran avec reconnaissance de texte sur l'appareil et validation stricte; portail d'administration Next.js et Supabase avec sécurité au niveau des lignes.",
  ),
};

const aiVideoStudio: Project = {
  id: "ai-video-studio",
  name: ls("AI Video Studio", "AI Video Studio"),
  tier: "main",
  origin: "independent",
  status: "prototype",
  domains: ["ai", "automation"],
  org: ls("Own tool", "Outil personnel"),
  period: "Jul 2026 – Present",
  tagline: ls(
    "A local production line for short product videos: Claude Code plans and repairs, local models generate images, voice and music, code renders and checks, and a person publishes.",
    "Une chaîne de production locale de courtes vidéos de produits : Claude Code planifie et répare, des modèles locaux génèrent images, voix et musique, du code fait le rendu et les contrôles, et une personne publie.",
  ),
  pitch: ls(
    "AI agents inside a real workflow, with quality checks, rights tracking and a person in charge of publishing.",
    "Des agents IA dans un vrai flux de travail, avec contrôles de qualité, suivi des droits et une personne responsable de la publication.",
  ),
  problem: ls(
    "Regular product videos take hours of repetitive work, and files, versions and usage rights get lost quickly.",
    "Produire régulièrement des vidéos demande des heures de travail répétitif, et les fichiers, les versions et les droits d'utilisation se perdent vite.",
  ),
  architecture: ls(
    "Node.js orchestration with a local dashboard and optional scheduling in Windmill; Claude Code for planning and repair; ComfyUI for images and video; speech and music models; Remotion and FFmpeg for rendering and quality checks.",
    "Orchestration Node.js avec tableau de bord local et planification facultative dans Windmill; Claude Code pour la planification et les corrections; ComfyUI pour les images et la vidéo; modèles de voix et de musique; Remotion et FFmpeg pour le rendu et le contrôle de qualité.",
  ),
  pipeline: [
    { label: ls("Plan", "Plan"), desc: ls("Script and scenes", "Texte et scènes") },
    { label: ls("Generate", "Génération"), desc: ls("Images, voice, music", "Images, voix, musique") },
    { label: ls("Render", "Rendu"), desc: ls("Remotion and FFmpeg", "Remotion et FFmpeg") },
    { label: ls("Review", "Révision"), desc: ls("A person checks", "Une personne vérifie") },
    { label: ls("Catalogue", "Catalogue"), desc: ls("Sources and status", "Sources et état") },
  ],
  techStack: ["Node.js", "Claude Code", "AI agents", "ComfyUI", "Remotion", "FFmpeg", "Windmill"],
  implementation: ll(
    [
      "The work is split into steps: plan, capture, generate, assemble, review. A failed generator drops its scene instead of stopping the run.",
      "Imported footage without recorded rights and consent cannot enter a video.",
      "A catalogue keeps the sources, versions and publishing status of every video.",
    ],
    [
      "Le travail est divisé en étapes : planifier, capturer, générer, assembler, réviser. Un générateur en échec retire sa scène au lieu d'arrêter la production.",
      "Une séquence importée sans droits ni consentement consignés ne peut pas entrer dans une vidéo.",
      "Un catalogue garde les sources, les versions et l'état de publication de chaque vidéo.",
    ],
  ),
  impact: ls(
    "In use for my own products: more than 100 videos catalogued, tests included, and a selection published.",
    "Utilisé pour mes propres produits : plus de 100 vidéos cataloguées, essais compris, et une sélection publiée.",
  ),
  limitations: ll(
    ["The approval step inside the pipeline is still a placeholder; publishing is done by hand after review."],
    ["L'étape d'approbation dans la chaîne est encore un espace réservé; la publication se fait à la main après révision."],
  ),
  statusNote: ls("A local tool in use for my own products, not a hosted service.", "Un outil local utilisé pour mes propres produits, pas un service hébergé."),
  privateCode: true,
};

const groupeWave: Project = {
  id: "groupe-wave",
  name: ls("Groupe Wave — CRM and marketing data automation", "Groupe Wave — automatisation CRM et données marketing"),
  tier: "main",
  origin: "freelance",
  status: "delivered",
  domains: ["automation", "data"],
  org: ls("Client · digital marketing agency", "Client · agence de marketing numérique"),
  period: "Oct 2021 – Sep 2022",
  role: ls("Freelance Python developer", "Développeur Python pigiste"),
  tagline: ls(
    "Structured an agency's client and campaign data into an internal CRM and automated its recurring reports with Python, SQL and APIs, working directly with a non-technical team.",
    "Structuré les données clients et de campagnes d'une agence dans un CRM interne et automatisé ses rapports récurrents en Python, SQL et API, en travaillant directement avec une équipe non technique.",
  ),
  pitch: ls(
    "Client-facing automation: needs gathered with a non-technical team, then data import, cleaning, validation and reporting automated.",
    "De l'automatisation au service d'un client : besoins recueillis avec une équipe non technique, puis importation, nettoyage, validation et rapports automatisés.",
  ),
  problem: ls(
    "The agency's client and campaign data needed structure, and its recurring reports meant repetitive spreadsheet work.",
    "Les données clients et de campagnes de l'agence avaient besoin de structure, et ses rapports récurrents exigeaient un travail répétitif dans des chiffriers.",
  ),
  responsibilities: ll(
    [
      "Worked out the needs with the agency team before writing code.",
      "Built Python and SQL workflows to import, clean, transform and validate client and campaign data, using APIs.",
      "Set up the internal CRM structure and automated the recurring reports.",
    ],
    [
      "Défini les besoins avec l'équipe de l'agence avant d'écrire du code.",
      "Bâti des flux Python et SQL pour importer, nettoyer, transformer et valider les données clients et de campagnes, à l'aide d'API.",
      "Mis en place la structure du CRM interne et automatisé les rapports récurrents.",
    ],
  ),
  techStack: ["Python", "SQL", "pandas", "REST APIs"],
  impact: ls(
    "Less repetitive spreadsheet work for the agency, and an internal CRM and reports the team could run on its own.",
    "Moins de travail répétitif dans les chiffriers pour l'agence, et un CRM interne et des rapports que l'équipe pouvait faire rouler elle-même.",
  ),
  limitations: ll(["No public artefact: the work belongs to the client."], ["Aucun artefact public : le travail appartient au client."]),
  statusNote: ls("Delivered (2021 – 2022).", "Livré (2021 – 2022)."),
};

// ---------------------------------------------------------------------------
// More projects (secondary list)

const votreTuteur: Project = {
  id: "votre-tuteur",
  name: ls("Votre Tuteur — bilingual website", "Votre Tuteur — site bilingue"),
  tier: "more",
  origin: "freelance",
  status: "production",
  domains: ["apps"],
  org: ls("Client · tutoring company", "Client · entreprise de tutorat"),
  period: "Jul – Aug 2026",
  tagline: ls(
    "A bilingual website for a Greater Montréal tutoring company, from the client's brief to launch.",
    "Un site bilingue pour une entreprise de tutorat du Grand Montréal, du brief du client à la mise en ligne.",
  ),
  pitch: ls(
    "Client delivery with attention to French, privacy and content the client can verify.",
    "Une livraison client avec une attention au français, à la vie privée et à un contenu vérifiable par le client.",
  ),
  architecture: ls(
    "Next.js 16 and TypeScript with typed content, French and English routes, hreflang links, a sitemap, structured data, request and application forms, and analytics that load only after consent.",
    "Next.js 16 et TypeScript avec contenu typé, routes française et anglaise, liens hreflang, plan de site, données structurées, formulaires de demande et de candidature, et mesure d'audience chargée seulement après consentement.",
  ),
  techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  statusNote: ls("Live in French and English.", "En ligne en français et en anglais."),
  links: [{ label: ls("votretuteur.com", "votretuteur.com"), href: "https://www.votretuteur.com", kind: "site" }],
  privateCode: true,
};

const aiTrading: Project = {
  id: "forex-algo-trader",
  name: ls("AI trading research prototype", "Prototype de recherche en trading IA"),
  tier: "more",
  origin: "independent",
  status: "prototype",
  domains: ["data", "ai"],
  org: ls("Personal research", "Recherche personnelle"),
  period: "2024 – 2025",
  tagline: ls(
    "Forex research on a practice account: market data from the OANDA API, technical indicators, a Temporal Fusion Transformer forecast and an advisory Streamlit dashboard.",
    "Recherche sur le marché des changes avec un compte d'exercice : données de l'API OANDA, indicateurs techniques, prévision par Temporal Fusion Transformer et tableau de bord Streamlit à titre indicatif.",
  ),
  pitch: ls(
    "A data and machine-learning pipeline from API to forecast, presented honestly as research.",
    "Une chaîne de données et d'apprentissage automatique, de l'API à la prévision, présentée honnêtement comme de la recherche.",
  ),
  notice: ls(
    "The numbers in the repository are model validation losses, not trading results. There is no profitability backtest, and only a practice account was used.",
    "Les chiffres du dépôt sont des pertes de validation du modèle, pas des résultats de trading. Il n'y a aucun test rétrospectif de rentabilité, et seul un compte d'exercice a été utilisé.",
  ),
  architecture: ls(
    "Python wrapper for the OANDA REST API, indicators computed with pandas, a Temporal Fusion Transformer trained with PyTorch Lightning, and a Streamlit dashboard that shows the forecast as advice. The repository also holds an earlier rule-based bot that runs on the practice account.",
    "Enveloppe Python pour l'API REST d'OANDA, indicateurs calculés avec pandas, Temporal Fusion Transformer entraîné avec PyTorch Lightning et tableau de bord Streamlit qui présente la prévision comme un conseil. Le dépôt contient aussi un ancien robot à règles qui tourne sur le compte d'exercice.",
  ),
  techStack: ["Python", "pandas", "PyTorch", "Machine learning", "Streamlit", "REST APIs", "Git"],
  limitations: ll(["Validation losses only; no profitability backtest."], ["Pertes de validation seulement; aucun test rétrospectif de rentabilité."]),
  statusNote: ls("Research prototype; code public.", "Prototype de recherche; code public."),
  links: [{ label: ls("GitHub", "GitHub"), href: "https://github.com/AmineHamane/forex-ai-trading", kind: "github" }],
};

const lotline: Project = {
  id: "lotline",
  name: ls("Lotline", "Lotline"),
  tier: "more",
  origin: "independent",
  status: "prototype",
  domains: ["apps", "data"],
  org: ls("Own product", "Produit personnel"),
  period: "Sep 2026 – Present",
  tagline: ls(
    "A buying assistant for small car resellers: it estimates a used car's market price and shows how far that estimate can be trusted.",
    "Un assistant d'achat pour petits revendeurs d'autos : il estime le prix du marché d'un véhicule d'occasion et montre à quel point se fier à cette estimation.",
  ),
  pitch: ls(
    "A measured model with its limits shown to the user, and a complete application around it.",
    "Un modèle mesuré dont les limites sont montrées à l'utilisateur, et une application complète autour.",
  ),
  architecture: ls(
    "React and TypeScript web app, Node.js API and worker, SQLite and PostgreSQL drivers, a job queue, and an Expo mobile app. Administrators need a second factor; the backend runs in Docker.",
    "Application web React et TypeScript, API et worker Node.js, pilotes SQLite et PostgreSQL, file de tâches et application mobile Expo. Les administrateurs ont besoin d'un second facteur; le backend tourne dans Docker.",
  ),
  testing: ll(
    [
      "Leave-one-out test on 145,343 cars: each car is priced from the others (copies of the same car excluded), then compared with its own asking price.",
      "The chosen settings price 70% of the cars with a 17% median error. This compares asking prices, not final sale prices.",
    ],
    [
      "Test « leave-one-out » sur 145 343 autos : chaque auto est évaluée à partir des autres (copies d'une même auto exclues), puis comparée à son propre prix demandé.",
      "Les réglages retenus évaluent 70 % des autos avec une erreur médiane de 17 %. La comparaison porte sur des prix demandés, pas sur des prix de vente finaux.",
    ],
  ),
  techStack: ["TypeScript", "React", "Node.js", "PostgreSQL", "SQLite", "Docker", "Expo"],
  metrics: [
    { label: ls("Cars in the test", "Autos dans le test"), value: "145K" },
    { label: ls("Cars priced", "Autos évaluées"), value: "70%" },
    { label: ls("Median error (asking price)", "Erreur médiane (prix demandé)"), value: "17%" },
  ],
  statusNote: ls("Working prototype, not launched.", "Prototype fonctionnel, pas lancé."),
  privateCode: true,
};

const automationToolbox: Project = {
  id: "automation-toolbox",
  name: ls("Automation & AI toolbox", "Boîte à outils d'automatisation et d'IA"),
  tier: "more",
  origin: "independent",
  status: "prototype",
  domains: ["automation", "ai"],
  org: ls("Personal tools", "Outils personnels"),
  period: "2026",
  tagline: ls(
    "Small tools that automate my own work: resale opportunities, domain research and a daily check of all my projects on GitHub.",
    "De petits outils qui automatisent mon propre travail : occasions de revente, recherche de domaines et vérification quotidienne de tous mes projets sur GitHub.",
  ),
  pitch: ls(
    "Cheap filters first, AI second, a person last.",
    "Les filtres peu coûteux d'abord, l'IA ensuite, une personne à la fin.",
  ),
  architecture: ls(
    "Python tools with the Claude API and Telegram alerts; public domain data from RDAP, the Internet Archive and Common Crawl; a Node.js command-line tool on the GitHub API with rules that prevent deletions and unwanted status changes.",
    "Outils Python avec l'API Claude et des alertes Telegram; données publiques de domaines tirées de RDAP, d'Internet Archive et de Common Crawl; outil Node.js en ligne de commande sur l'API GitHub, avec des règles qui empêchent les suppressions et les changements d'état non voulus.",
  ),
  implementation: ll(
    [
      "Two-stage review: a small model sorts listings, then a stronger model checks each candidate with its photo without seeing the first answer. In one check it kept 4 of the 19 deals the first pass had flagged.",
      "The project tracker can run twice without changing anything the second time.",
    ],
    [
      "Vérification en deux étapes : un petit modèle trie les annonces, puis un modèle plus fort réexamine chaque candidate avec sa photo sans voir la première réponse. Lors d'un essai, il a gardé 4 des 19 occasions signalées au premier passage.",
      "L'outil de suivi des projets peut tourner deux fois sans rien changer la seconde.",
    ],
  ),
  techStack: ["Python", "Node.js", "LLMs", "REST APIs", "pytest"],
  statusNote: ls("Personal tools, not commercial products.", "Outils personnels, pas des produits commerciaux."),
  privateCode: true,
};

const dataEngineering: Project = {
  id: "data-engineering-stack",
  name: ls("Data Engineering Zoomcamp (coursework)", "Data Engineering Zoomcamp (cours)"),
  tier: "more",
  origin: "coursework",
  status: "coursework",
  domains: ["data"],
  org: ls("DataTalksClub · online course, 2024 cohort", "DataTalksClub · cours en ligne, cohorte 2024"),
  period: "Mar – Apr 2024",
  tagline: ls(
    "Coursework: a Dockerized pipeline that loads New York taxi data into PostgreSQL, and orchestration with Mage. Terraform, Spark, Kafka and dbt were studied in the course modules.",
    "Travaux de cours : une chaîne conteneurisée qui charge les données des taxis de New York dans PostgreSQL, et l'orchestration avec Mage. Terraform, Spark, Kafka et dbt ont été étudiés dans les modules du cours.",
  ),
  pitch: ls(
    "Reproducible data pipelines with Docker and SQL, learned in a structured course.",
    "Des chaînes de données reproductibles avec Docker et SQL, apprises dans un cours structuré.",
  ),
  architecture: ls(
    "My own work: a Dockerfile and a Python ingestion script (Parquet to PostgreSQL with SQLAlchemy), a Docker Compose setup, and Mage pipelines kept locally. The other modules follow the course material.",
    "Mon propre travail : un Dockerfile et un script d'ingestion Python (Parquet vers PostgreSQL avec SQLAlchemy), une configuration Docker Compose et des pipelines Mage gardés en local. Les autres modules suivent le matériel du cours.",
  ),
  techStack: ["Python", "Docker", "Docker Compose", "PostgreSQL", "SQL", "SQLAlchemy", "Mage", "Git"],
  statusNote: ls("Coursework.", "Travaux de cours."),
  links: [{ label: ls("GitHub", "GitHub"), href: "https://github.com/AmineHamane/data-engineering", kind: "github" }],
};

const amazonNlp: Project = {
  id: "amazon-nlp-reviews",
  name: ls("Amazon review sentiment (bootcamp capstone)", "Sentiment des avis Amazon (projet final de bootcamp)"),
  tier: "more",
  origin: "coursework",
  status: "coursework",
  domains: ["data", "ai"],
  org: ls("Concordia Bootcamps · capstone", "Concordia Bootcamps · projet final"),
  period: "2023",
  tagline: ls(
    "Capstone: reviews collected with Selenium, filtered by language, scored with VADER and RoBERTa in notebooks, and shown in a Flask app with SQLAlchemy.",
    "Projet final : avis recueillis avec Selenium, filtrés par langue, notés avec VADER et RoBERTa dans des carnets, et présentés dans une application Flask avec SQLAlchemy.",
  ),
  pitch: ls("An end-to-end NLP project from collection to a small web app.", "Un projet de TALN de bout en bout, de la collecte à une petite application web."),
  techStack: ["Python", "Flask", "SQLAlchemy", "Selenium", "NLP", "Transformers", "Git"],
  statusNote: ls("Coursework.", "Travaux de cours."),
  links: [{ label: ls("GitHub", "GitHub"), href: "https://github.com/AmineHamane/Amazon-NLP-reviews", kind: "github" }],
};

const dsBootcamp: Project = {
  id: "ds-diploma-portfolio",
  name: ls("Data Science bootcamp coursework", "Travaux du bootcamp en science des données"),
  tier: "more",
  origin: "coursework",
  status: "coursework",
  domains: ["data"],
  org: ls("Concordia Bootcamps", "Concordia Bootcamps"),
  period: "2022 – 2023",
  tagline: ls(
    "Course modules from statistics and SQL to machine learning, PySpark and neural networks, with exercises in Python notebooks.",
    "Modules de cours, des statistiques et du SQL à l'apprentissage automatique, à PySpark et aux réseaux de neurones, avec des exercices dans des carnets Python.",
  ),
  pitch: ls("The foundation behind my data and machine-learning work.", "La base de mon travail en données et en apprentissage automatique."),
  techStack: ["Python", "pandas", "scikit-learn", "SQL", "PySpark", "TensorFlow", "Machine learning"],
  statusNote: ls("Coursework; repositories are private.", "Travaux de cours; dépôts privés."),
};

/** Display order: flagships, then main, then the secondary list. */
export const projects: Project[] = [
  gildanReconciliation,
  novatechLab,
  jdMarket,
  enterpriseRag,
  azureIac,
  tripChecker,
  aiVideoStudio,
  groupeWave,
  votreTuteur,
  aiTrading,
  lotline,
  automationToolbox,
  dataEngineering,
  amazonNlp,
  dsBootcamp,
];

/** Old links (#project/<id>) keep working when an id changes. */
export const PROJECT_ALIASES: Record<string, string> = {};
