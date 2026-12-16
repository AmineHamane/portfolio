import type { LS, Skill, SkillGroup } from "./types";

/**
 * Skills, in order of importance for the roles I apply to. A skill is listed
 * only when a job or a project backs it (through its tech list, or through
 * `evidence` for practices no tech list names), or when it is marked as being
 * learned. The context shown for each skill (professional, production, lab or
 * learning) is computed from that evidence in lib/skillIndex.ts.
 */

const ls = (en: string, fr: string): LS => ({ en, fr });
const learning = (name: string, noteEn: string, noteFr: string, fr?: string, aliases?: string[]): Skill => ({
  name,
  ...(fr ? { fr } : {}),
  ...(aliases ? { aliases } : {}),
  learning: true,
  note: ls(noteEn, noteFr),
});

export const skillGroups: SkillGroup[] = [
  {
    name: ls("Microsoft 365, Azure & Infrastructure", "Microsoft 365, Azure et infrastructure"),
    icon: "server",
    blurb: ls(
      "What I administered at Gildan, and what I practise in my Microsoft 365 lab. Azure is still being learned: no production Azure administration.",
      "Ce que j'ai administré chez Gildan, et ce que je pratique dans mon laboratoire Microsoft 365. Azure est encore en apprentissage : aucune administration Azure en production.",
    ),
    skills: [
      { name: "Microsoft 365" },
      { name: "Windows Server" },
      { name: "Active Directory" },
      { name: "VMware" },
      { name: "DNS / DHCP", aliases: ["DNS/DHCP"] },
      { name: "VPN", fr: "RPV (VPN)" },
      { name: "Windows (workstations)", fr: "Windows (postes de travail)", aliases: ["Windows"], evidence: ["gildan"] },
      { name: "Incident diagnosis (L2/L3)", fr: "Diagnostic d'incidents (N2/N3)", evidence: ["gildan"] },
      {
        name: "Entra ID",
        note: ls(
          "Practised in the trial tenant of my lab: accounts, dynamic groups, group-based licensing.",
          "Pratiqué dans le locataire d'essai de mon laboratoire : comptes, groupes dynamiques, licences par groupe.",
        ),
      },
      { name: "Exchange Online" },
      { name: "SharePoint Online" },
      { name: "Linux" },
      { name: "nginx" },
      learning(
        "Azure",
        "AZ-104 in progress. The Azure templates in my lab compile but have never been deployed.",
        "AZ-104 en cours. Les gabarits Azure de mon laboratoire compilent mais n'ont jamais été déployés.",
      ),
      learning("Teams", "Lab exercise written, not done yet.", "Exercice de laboratoire rédigé, pas encore fait.", undefined, ["Microsoft Teams"]),
      learning(
        "Intune",
        "Included in the lab licence; waiting for a Windows 11 test machine.",
        "Inclus dans la licence du laboratoire; en attente d'une machine de test Windows 11.",
        undefined,
        ["Microsoft Intune"],
      ),
      learning(
        "Autopilot",
        "Needs the Windows 11 test machine.",
        "Demande la machine de test Windows 11.",
        undefined,
        ["Windows Autopilot"],
      ),
    ],
  },
  {
    name: ls("Automation & DevOps", "Automatisation et DevOps"),
    icon: "workflow",
    blurb: ls(
      "Scripts and pipelines that remove manual steps, with a preview, tests and a way back.",
      "Des scripts et des pipelines qui éliminent les étapes manuelles, avec un aperçu, des tests et un retour arrière.",
    ),
    skills: [
      { name: "Python" },
      { name: "PowerShell" },
      { name: "Monitoring & alerting", fr: "Surveillance et alertes", evidence: ["gildan", "jd-market-v2"] },
      { name: "Bash" },
      { name: "Git" },
      { name: "CI/CD · GitHub Actions", aliases: ["GitHub Actions", "CI/CD"] },
      { name: "Docker", aliases: ["Docker Compose"] },
      { name: "REST APIs", fr: "API REST" },
      { name: "Automated testing", fr: "Tests automatisés", aliases: ["pytest", "Pester"] },
      { name: "Microsoft Graph", aliases: ["Microsoft Graph PowerShell"] },
      {
        name: "Bicep",
        note: ls("Written and compiled in my lab, never deployed.", "Écrit et compilé dans mon laboratoire, jamais déployé."),
      },
      {
        name: "Terraform",
        note: ls("Written in my lab, never applied.", "Écrit dans mon laboratoire, jamais appliqué."),
      },
      learning(
        "Azure CLI",
        "Lab scripts written and checked offline, never run against Azure.",
        "Scripts de laboratoire écrits et vérifiés hors ligne, jamais exécutés sur Azure.",
      ),
    ],
  },
  {
    name: ls("Enterprise AI & Agentic Systems", "IA d'entreprise et systèmes agentiques"),
    icon: "brain",
    blurb: ls(
      "AI that respects permissions, cites its sources and waits for a person before it acts.",
      "Une IA qui respecte les permissions, cite ses sources et attend une personne avant d'agir.",
    ),
    skills: [
      { name: "LLMs", fr: "Grands modèles de langage (LLM)", aliases: ["Ollama"] },
      {
        name: "AI coding assistants",
        fr: "Assistants de code IA",
        aliases: ["Claude Code", "Codex", "ChatGPT", "GitHub Copilot"],
        evidence: ["jd-market-v2"],
        note: ls(
          "Claude Code, ChatGPT and GitHub Copilot, with review and tests before anything ships.",
          "Claude Code, ChatGPT et GitHub Copilot, avec révision et tests avant toute livraison.",
        ),
      },
      { name: "Workflow orchestration", fr: "Orchestration de flux", evidence: ["jd-market-v2", "ai-video-studio"] },
      { name: "AI agents", fr: "Agents IA" },
      { name: "Human-in-the-loop", fr: "Humain dans la boucle", evidence: ["m365-azure-ai-lab", "ai-video-studio"] },
      {
        name: "Prompt-injection defences",
        fr: "Défenses contre l'injection de requêtes",
        evidence: ["jd-market-v2", "enterprise-rag", "m365-azure-ai-lab"],
      },
      { name: "RAG" },
      { name: "Embeddings", fr: "Plongements (embeddings)" },
      {
        name: "Vector search",
        fr: "Recherche vectorielle",
        evidence: ["enterprise-rag"],
        note: ls(
          "A NumPy index with cosine similarity, not a vector database.",
          "Un index NumPy avec similarité cosinus, pas une base de données vectorielle.",
        ),
      },
      { name: "MCP" },
      { name: "Tool calling", fr: "Appel d'outils", evidence: ["m365-azure-ai-lab"] },
      learning(
        "Copilot Studio",
        "Agent instructions and tests written; no Copilot Studio licence in the lab.",
        "Instructions d'agent et tests rédigés; aucune licence Copilot Studio dans le laboratoire.",
      ),
      learning("Azure AI Foundry", "Not used yet.", "Pas encore utilisé."),
    ],
  },
  {
    name: ls("Security, Identity & Governance", "Sécurité, identité et gouvernance"),
    icon: "shield",
    blurb: ls(
      "Access control and safeguards. Most of this is practised in my lab; the licensed Purview features are still being learned.",
      "Contrôle des accès et garde-fous. La plupart sont pratiqués dans mon laboratoire; les fonctions Purview sous licence sont encore en apprentissage.",
    ),
    skills: [
      { name: "Access management", fr: "Gestion des accès", evidence: ["gildan", "m365-azure-ai-lab"] },
      { name: "Least privilege", fr: "Moindre privilège", evidence: ["jd-market-v2", "m365-azure-ai-lab"] },
      { name: "Secure API authentication", fr: "Authentification sécurisée des API", evidence: ["jd-market-v2"] },
      {
        name: "MFA",
        evidence: ["m365-azure-ai-lab"],
        note: ls(
          "Security defaults and authentication methods read back in the lab tenant; registration not exercised.",
          "Sécurité par défaut et méthodes d'authentification relues dans le locataire du laboratoire; inscription pas exercée.",
        ),
      },
      {
        name: "Conditional Access",
        fr: "Accès conditionnel",
        note: ls(
          "One report-only policy in the lab tenant; results not reviewed yet.",
          "Une stratégie en mode rapport seulement dans le locataire du laboratoire; résultats pas encore examinés.",
        ),
      },
      {
        name: "Secret management",
        fr: "Gestion des secrets",
        evidence: ["m365-azure-ai-lab"],
        note: ls(
          "Generated passwords kept in memory only; Key Vault with a managed identity tested offline.",
          "Mots de passe générés gardés en mémoire seulement; Key Vault avec identité managée testé hors ligne.",
        ),
      },
      { name: "Audit logging", fr: "Journalisation d'audit", evidence: ["enterprise-rag", "m365-azure-ai-lab"] },
      { name: "Governance", fr: "Gouvernance", evidence: ["m365-azure-ai-lab", "azure-iac"] },
      learning(
        "RBAC",
        "Azure role assignments written in the lab templates, never deployed; PIM needs a licence the lab does not have.",
        "Attributions de rôles Azure écrites dans les gabarits du laboratoire, jamais déployées; PIM demande une licence que le laboratoire n'a pas.",
      ),
      learning(
        "Microsoft Purview",
        "Not available in the lab licence; simulated locally only.",
        "Absent de la licence du laboratoire; simulé en local seulement.",
      ),
      learning("DLP", "No DLP policy yet.", "Aucune stratégie DLP pour l'instant."),
      learning(
        "Sensitivity labels",
        "Labels exist only as metadata in synthetic documents.",
        "Les étiquettes n'existent que comme métadonnées de documents synthétiques.",
        "Étiquettes de confidentialité",
      ),
      learning(
        "Security monitoring",
        "Review of Entra sign-in and audit logs is planned in the lab.",
        "L'examen des journaux de connexion et d'audit d'Entra est prévu dans le laboratoire.",
        "Surveillance de la sécurité",
      ),
    ],
  },
  {
    name: ls("Data Engineering & Software Development", "Ingénierie des données et développement logiciel"),
    icon: "database",
    blurb: ls(
      "The development side that lets me build the tools, services and apps I operate.",
      "Le volet développement qui me permet de bâtir les outils, services et applications que j'exploite.",
    ),
    skills: [
      { name: "SQL" },
      { name: "PostgreSQL" },
      {
        name: "Data pipelines",
        fr: "Pipelines de données",
        evidence: ["gildan-data-reconciliation", "groupe-wave", "jd-market-v2", "data-engineering-stack"],
      },
      { name: "pandas" },
      { name: "FastAPI" },
      { name: "Django" },
      { name: "Flask" },
      { name: "Node.js" },
      { name: "React", aliases: ["Next.js"] },
      { name: "TypeScript" },
      { name: "Mobile development", fr: "Développement mobile", aliases: ["Android", "Expo", "React Native", "Swift"] },
      { name: "Machine learning", fr: "Apprentissage automatique" },
      { name: "PyTorch" },
      { name: "scikit-learn" },
      { name: "PySpark" },
    ],
  },
];
