import type { Certification, EducationItem, ExperienceItem, LS, YearMonth } from "./types";
import { experienceTotals, formatDuration, fullYears, monthsOf } from "@/lib/experience";

/**
 * Professional profile: the single source for dates, titles, education,
 * certifications and languages. The site, the CV page and the PDF CVs all
 * read from here. Durations are computed from the dates below, never typed.
 */

/** Month the content was last checked; ongoing work is counted up to it. */
export const AS_OF: YearMonth = "2026-12";

export const identity = {
  name: "Amine Hamane",
  title: {
    en: "Systems Administrator | Microsoft 365 & Azure | Automation, DevOps & AI",
    fr: "Administrateur systèmes | Microsoft 365 et Azure | Automatisation, DevOps et IA",
  },
  location: { en: "Brossard, QC · Canada", fr: "Brossard, QC · Canada" },
  phone: "514-464-8278",
  email: "aminemtlhm@gmail.com",
  github: "AmineHamane",
  githubUrl: "https://github.com/AmineHamane",
  siteUrl: "https://amine-hamane.vercel.app",
};

export const experience: ExperienceItem[] = [
  {
    id: "gildan",
    kind: "employment",
    role: { en: "Systems Administrator · IT Operations", fr: "Administrateur systèmes · Opérations TI" },
    company: { en: "Gildan", fr: "Gildan" },
    companyNote: {
      en: "Apparel manufacturer · IT Operations / Operations Center team",
      fr: "Fabricant de vêtements · équipe Opérations TI / Centre des opérations",
    },
    location: { en: "Montréal, QC", fr: "Montréal, QC" },
    start: "2020-02",
    end: "2025-09",
    summary: {
      en: "Level 2/3 support and administration of the Microsoft infrastructure behind critical internal services, and Python and PowerShell automation of recurring operational work.",
      fr: "Soutien de niveau 2/3 et administration de l'infrastructure Microsoft derrière des services internes critiques, et automatisation en Python et PowerShell du travail d'exploitation récurrent.",
    },
    bullets: {
      en: [
        "Provided level 2/3 support and administered Windows Server, Active Directory, VMware, DNS/DHCP, VPN, Microsoft 365 and critical internal applications.",
        "Diagnosed complex incidents through log analysis down to the root cause, and coordinated resolution with the infrastructure, network, security and application teams while keeping technical and business stakeholders informed.",
        "Caught VPN and Active Directory problems early, unlocked affected users and gave the help desk clear, structured updates.",
        "Automated recurring tasks with Python and PowerShell to remove manual steps, standardize follow-ups and shorten resolution times.",
        "Turned a recurring manual data check into a Python automation, working with the Data department: hourly snapshots, detection of missing synchronization between systems, and a report recommending an action for each type of discrepancy, with links to the resolution procedures.",
        "Handled operational monitoring, service continuity and shift handovers; documented procedures and tracked recurring incidents so the team could resolve similar ones faster.",
        "Took part in access management, workstation configuration and the application of IT security best practices.",
      ],
      fr: [
        "Offert du soutien de niveau 2/3 et administré Windows Server, Active Directory, VMware, DNS/DHCP, le RPV, Microsoft 365 et des applications internes critiques.",
        "Diagnostiqué des incidents complexes à partir des journaux jusqu'à la cause racine, et coordonné leur résolution avec les équipes infrastructure, réseau, sécurité et applications, en tenant informées les parties prenantes techniques et d'affaires.",
        "Repéré tôt des problèmes de RPV et d'Active Directory, déverrouillé les utilisateurs touchés et transmis au centre d'assistance des mises à jour claires et structurées.",
        "Automatisé des tâches récurrentes en Python et PowerShell pour éliminer des étapes manuelles, uniformiser les suivis et raccourcir les délais de résolution.",
        "Transformé une vérification manuelle récurrente de données en automatisation Python, avec le département Données : instantanés horaires, détection des absences de synchronisation entre systèmes et rapport recommandant une action selon le type d'écart, avec liens vers les procédures de résolution.",
        "Assuré la surveillance opérationnelle, la continuité des services et les passations de quart; documenté les procédures et suivi les incidents récurrents pour que l'équipe règle plus vite les cas semblables.",
        "Participé à la gestion des accès, à la configuration des postes de travail et à l'application des bonnes pratiques de sécurité TI.",
      ],
    },
    cvBullets: {
      en: [
        "Level 2/3 support and administration of Windows Server, Active Directory, VMware, DNS/DHCP, VPN, Microsoft 365 and critical internal applications.",
        "Diagnosed complex incidents from logs to root cause and coordinated resolution with the infrastructure, network, security and application teams, keeping stakeholders informed.",
        "Replaced a recurring manual data check with a Python automation built with the Data department: hourly snapshots, detection of missing synchronization, and a report recommending an action per discrepancy type, with links to the procedures.",
        "Automated recurring tasks with Python and PowerShell to cut manual steps, standardize follow-ups and shorten resolution times.",
        "Monitoring, service continuity and shift handovers; wrote procedures that helped the team resolve recurring incidents faster.",
      ],
      fr: [
        "Soutien de niveau 2/3 et administration de Windows Server, Active Directory, VMware, DNS/DHCP, RPV, Microsoft 365 et d'applications internes critiques.",
        "Diagnostic d'incidents complexes des journaux jusqu'à la cause racine et coordination de la résolution avec les équipes infrastructure, réseau, sécurité et applications, en tenant les parties prenantes informées.",
        "Remplacement d'une vérification manuelle récurrente de données par une automatisation Python réalisée avec le département Données : instantanés horaires, détection des absences de synchronisation, rapport recommandant une action par type d'écart, avec liens vers les procédures.",
        "Automatisation de tâches récurrentes en Python et PowerShell pour réduire les étapes manuelles, uniformiser les suivis et raccourcir les délais de résolution.",
        "Surveillance, continuité des services et passations de quart; rédaction de procédures qui ont aidé l'équipe à régler plus vite les incidents récurrents.",
      ],
    },
    othersDid: {
      en: [
        "When an incident needed the infrastructure, network, security or application teams, the fix was done with them: my part was the diagnosis, the log analysis, the coordination and keeping everyone informed.",
      ],
      fr: [
        "Quand un incident relevait des équipes infrastructure, réseau, sécurité ou applications, la correction se faisait avec elles : mon rôle était le diagnostic, l'analyse des journaux, la coordination et le suivi auprès de tous.",
      ],
    },
    tech: ["Windows Server", "Active Directory", "VMware", "DNS/DHCP", "VPN", "Microsoft 365", "Python", "PowerShell"],
    projects: ["gildan-data-reconciliation"],
  },
  {
    id: "cgi",
    kind: "employment",
    role: { en: "IT Support Technician", fr: "Technicien en soutien informatique" },
    company: { en: "CGI", fr: "CGI" },
    companyNote: { en: "IT services and consulting firm", fr: "Entreprise de services-conseils en TI" },
    location: { en: "Montréal, QC", fr: "Montréal, QC" },
    start: "2018-06",
    end: "2019-09",
    summary: {
      en: "Level 1/2 support for users in an IT services firm: incidents, access, Windows workstations, software and service requests.",
      fr: "Soutien de niveau 1/2 aux utilisateurs dans une entreprise de services TI : incidents, accès, postes Windows, logiciels et demandes de service.",
    },
    bullets: {
      en: [
        "Provided level 1/2 support: incidents, access requests, Windows workstations, software issues, office software and general service requests.",
        "Prioritized tickets and escalated problems to specialized support teams following the established procedures.",
        "Set up work equipment and supported users with a professional, customer-oriented approach, including in urgent situations.",
        "Documented interventions and solutions so the team could reuse them.",
      ],
      fr: [
        "Offert du soutien de niveau 1/2 : incidents, demandes d'accès, postes Windows, problèmes logiciels, outils bureautiques et demandes de service.",
        "Priorisé les billets et escaladé les problèmes aux équipes de soutien spécialisées selon les procédures établies.",
        "Configuré l'équipement de travail et accompagné les utilisateurs avec une approche professionnelle axée sur le client, y compris en situation d'urgence.",
        "Documenté les interventions et les solutions pour que l'équipe puisse les réutiliser.",
      ],
    },
    othersDid: {
      en: ["Escalated problems were resolved by specialized support teams."],
      fr: ["Les problèmes escaladés étaient résolus par des équipes de soutien spécialisées."],
    },
    tech: ["Windows"],
  },
  {
    id: "self-employed",
    kind: "self-employed",
    role: {
      en: "Data & Automation Consultant / Python Developer",
      fr: "Consultant données et automatisation / Développeur Python",
    },
    company: { en: "Self-employed", fr: "Travailleur autonome" },
    location: { en: "Montréal area, QC", fr: "Région de Montréal, QC" },
    start: "2021-10",
    end: null,
    periods: [
      { start: "2021-10", end: "2022-09", label: { en: "Groupe Wave (client)", fr: "Groupe Wave (client)" } },
      { start: "2025-11", end: null, label: { en: "JD Market (own product)", fr: "JD Market (produit personnel)" } },
    ],
    summary: {
      en: "Client work and my own products, alongside Gildan at first: business process automation, data pipelines, AI integrations, and an application I deploy and maintain in production.",
      fr: "Mandats clients et produits personnels, d'abord en parallèle de Gildan : automatisation de processus d'affaires, pipelines de données, intégrations d'IA et une application que je déploie et maintiens en production.",
    },
    bullets: {
      en: [
        "Groupe Wave, digital marketing agency (Oct 2021 – Sep 2022): set up an internal CRM and automated marketing data workflows with Python, SQL, pandas and APIs.",
        "JD Market (since Nov 2025): designed, deployed and operate a marketplace-alert service: Python services, PostgreSQL, Docker Compose, CI, backups, operational alerts and AI-assisted scoring, live on the web, the App Store and Google Play.",
        "Since 2026: an agent-driven video production pipeline, an Android app for rideshare drivers (closed test on Google Play, iPhone version in development) and a bilingual website for a tutoring business.",
      ],
      fr: [
        "Groupe Wave, agence de marketing numérique (oct. 2021 – sept. 2022) : mise en place d'un CRM interne et automatisation des flux de données marketing en Python, SQL, pandas et API.",
        "JD Market (depuis nov. 2025) : conception, déploiement et exploitation d'un service d'alertes d'annonces : services Python, PostgreSQL, Docker Compose, intégration continue, sauvegardes, alertes d'exploitation et notation assistée par IA, en ligne sur le web, l'App Store et Google Play.",
        "Depuis 2026 : une chaîne de production vidéo pilotée par des agents, une application Android pour chauffeurs (test fermé sur Google Play, version iPhone en développement) et un site bilingue pour une entreprise de tutorat.",
      ],
    },
    // On the CV, JD Market and TripChecker appear once, under "Selected projects".
    cvBullets: {
      en: [
        "Groupe Wave, digital marketing agency (Oct 2021 – Sep 2022): set up an internal CRM and automated marketing data workflows with Python, SQL, pandas and APIs.",
        "Since 2026: an agent-driven video production pipeline and a bilingual website for a tutoring business.",
      ],
      fr: [
        "Groupe Wave, agence de marketing numérique (oct. 2021 – sept. 2022) : mise en place d'un CRM interne et automatisation des flux de données marketing en Python, SQL, pandas et API.",
        "Depuis 2026 : une chaîne de production vidéo pilotée par des agents et un site bilingue pour une entreprise de tutorat.",
      ],
    },
    tech: [],
    projects: ["jd-market-v2", "groupe-wave", "ai-video-studio", "tripchecker", "votre-tuteur"],
  },
];

export const education: EducationItem[] = [
  {
    degree: { en: "Data Science bootcamp", fr: "Bootcamp en science des données" },
    school: { en: "Concordia University (Concordia Bootcamps), Montréal", fr: "Université Concordia (Concordia Bootcamps), Montréal" },
    year: "2023",
    detail: {
      en: "Python, statistics, machine learning, SQL and PySpark, NLP and deep learning; capstone: a review-sentiment app.",
      fr: "Python, statistiques, apprentissage automatique, SQL et PySpark, TALN et apprentissage profond; projet final : une application d'analyse du sentiment des avis.",
    },
  },
  {
    degree: { en: "Diploma of College Studies (DEC)", fr: "Diplôme d'études collégiales (DEC)" },
    school: { en: "Québec", fr: "Québec" },
    year: "2010",
  },
];

/** Year obtained only: no claim that a certification is still active. */
export const certifications: Certification[] = [
  { name: "Microsoft Azure Administrator (AZ-104)", issuer: "Microsoft", status: "in-progress" },
  { name: "Cisco CCNA", issuer: "Cisco", year: "2019", status: "obtained" },
  { name: "CompTIA Security+", issuer: "CompTIA", year: "2018", status: "obtained" },
  { name: "CompTIA A+", issuer: "CompTIA", year: "2018", status: "obtained" },
];

export const languages: LS[] = [
  { en: "French — native", fr: "Français — langue maternelle" },
  { en: "English — professional (spoken and written)", fr: "Anglais — professionnel (oral et écrit)" },
];

// ---------------------------------------------------------------------------
// Figures derived from the dates above (never typed by hand).

export const totals = experienceTotals(experience, AS_OF);
const byId = (id: string) => experience.find((e) => e.id === id)!;
export const gildanMonths = monthsOf(byId("gildan"), AS_OF);
export const cgiMonths = monthsOf(byId("cgi"), AS_OF);

const both = (months: number): LS => ({ en: formatDuration(months, "en"), fr: formatDuration(months, "fr") });

export const figures = {
  /** Whole years of salaried IT work, rounded down (the headline figure). */
  salariedYears: fullYears(totals.salaried),
  salaried: both(totals.salaried),
  gildan: both(gildanMonths),
  cgi: both(cgiMonths),
  selfEmployed: both(totals.selfEmployed),
  concurrent: both(totals.concurrent),
  total: both(totals.total),
};
