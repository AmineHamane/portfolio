import type { LS, SiteContent } from "./types";
import { AS_OF, certifications, education, experience, figures, identity, languages } from "./profile";
import { projects } from "./projects";
import { skillGroups } from "./skills";

/**
 * Everything the site, the CV page and the PDF CVs show. Dates, durations,
 * titles and projects come from profile.ts, projects.ts and skills.ts; this
 * file adds the page text and the interface strings.
 */

const years = figures.salariedYears;

const ui = {
  // Page and navigation
  notFoundTitle: { en: "This page doesn't exist", fr: "Cette page n'existe pas" },
  notFoundBody: { en: "The link may be out of date. Everything is on the home page.", fr: "Le lien est peut-être périmé. Tout se trouve sur la page d'accueil." },
  notFoundHome: { en: "Back to the home page", fr: "Retour à l'accueil" },
  navFeatured: { en: "Featured", fr: "Vedette" },
  navExperience: { en: "Experience", fr: "Expérience" },
  navSkills: { en: "Skills", fr: "Compétences" },
  navProjects: { en: "Projects", fr: "Projets" },
  navAbout: { en: "About", fr: "Profil" },
  navContact: { en: "Contact", fr: "Contact" },
  navHome: { en: "Amine Hamane — home", fr: "Amine Hamane — accueil" },
  mainNav: { en: "Main", fr: "Navigation principale" },
  skipToContent: { en: "Skip to content", fr: "Aller au contenu" },
  menuToggle: { en: "Toggle menu", fr: "Ouvrir le menu" },
  backToTop: { en: "Back to top", fr: "Haut de page" },
  langGroup: { en: "Language", fr: "Langue" },
  langEnglish: { en: "English", fr: "Anglais" },
  langFrench: { en: "French", fr: "Français" },
  themeToLight: { en: "Switch to light theme", fr: "Passer au thème clair" },
  themeToDark: { en: "Switch to dark theme", fr: "Passer au thème sombre" },
  close: { en: "Close", fr: "Fermer" },
  builtWith: { en: "Built with Next.js, Tailwind CSS and Motion", fr: "Conçu avec Next.js, Tailwind CSS et Motion" },
  rights: { en: "All rights reserved.", fr: "Tous droits réservés." },

  // Calls to action
  downloadCv: { en: "Download CV", fr: "Télécharger le CV" },
  cvPdfEn: { en: "CV in English (PDF)", fr: "CV en anglais (PDF)" },
  cvPdfFr: { en: "CV in French (PDF)", fr: "CV en français (PDF)" },
  cvOnline: { en: "View the CV online", fr: "Voir le CV en ligne" },
  ctaFeatured: { en: "See featured work", fr: "Voir les réalisations" },
  ctaContact: { en: "Contact me", fr: "Me joindre" },
  openToWork: { en: "Open to systems administration roles", fr: "Ouvert aux postes en administration de systèmes" },
  emailMe: { en: "Email me", fr: "Écrivez-moi" },
  copyEmail: { en: "Copy email", fr: "Copier le courriel" },
  copied: { en: "Copied!", fr: "Copié!" },
  callMe: { en: "Call", fr: "Appeler" },
  viewGithub: { en: "GitHub", fr: "GitHub" },

  // Featured
  featuredEyebrow: { en: "01 — Featured work", fr: "01 — Réalisations phares" },
  featuredHeading: { en: "Infrastructure, automation and AI, in three projects", fr: "Infrastructure, automatisation et IA, en trois projets" },
  featuredSub: {
    en: "An automation I delivered at Gildan, a hands-on Microsoft 365 lab, and a product I run in production. Each card says where the work was done and how far it went.",
    fr: "Une automatisation livrée chez Gildan, un laboratoire Microsoft 365 pratique et un produit que j'exploite en production. Chaque carte dit où le travail a été fait et jusqu'où il est allé.",
  },

  // Experience
  experienceEyebrow: { en: "02 — Experience", fr: "02 — Expérience" },
  experienceHeading: { en: "Where I've worked", fr: "Mon parcours" },
  experienceSub: {
    en: "Salaried roles first. Self-employed work is listed by documented engagement, and months that overlap a salaried job are counted once.",
    fr: "Les postes salariés d'abord. Le travail autonome est présenté par mandat documenté, et les mois qui chevauchent un emploi salarié sont comptés une seule fois.",
  },
  totSalaried: { en: "Salaried IT experience", fr: "Expérience TI salariée" },
  totSelf: { en: "Self-employed, documented engagements", fr: "Travail autonome, mandats documentés" },
  totConcurrent: { en: "of which alongside a salaried job", fr: "dont en parallèle d'un emploi salarié" },
  totTotal: { en: "Total, each month counted once", fr: "Total, chaque mois compté une fois" },
  totAsOf: { en: "Counted to", fr: "Calculé jusqu'à" },
  totM365: { en: "Microsoft 365 administration", fr: "Administration Microsoft 365" },
  totM365Note: { en: "one of the systems I supported and administered at Gildan, with Windows Server, Active Directory and VMware", fr: "l'un des systèmes que je soutenais et administrais chez Gildan, avec Windows Server, Active Directory et VMware" },
  totAzure: { en: "Azure administration in production", fr: "Administration Azure en production" },
  totAzureValue: { en: "None yet", fr: "Aucune pour l'instant" },
  totAzureNote: { en: "lab work only; AZ-104 in progress", fr: "travail de laboratoire seulement; AZ-104 en cours" },
  expMine: { en: "What I did", fr: "Ce que j'ai fait" },
  expOthers: { en: "Handled with or by other teams", fr: "Réalisé avec ou par d'autres équipes" },
  expRelated: { en: "Related case study", fr: "Étude de cas liée" },
  expEngagements: { en: "Documented engagements", fr: "Mandats documentés" },
  expAlongside: { en: "alongside", fr: "en parallèle de" },
  expDuration: { en: "Duration", fr: "Durée" },
  educationHeading: { en: "Education", fr: "Formation" },
  certsHeading: { en: "Certifications", fr: "Certifications" },
  certInProgress: { en: "In progress", fr: "En cours" },
  certObtained: { en: "Obtained", fr: "Obtenue" },
  languagesHeading: { en: "Languages", fr: "Langues" },

  // Skills
  skillsEyebrow: { en: "03 — Skills", fr: "03 — Compétences" },
  skillsHeading: { en: "Skills, and where each one comes from", fr: "Compétences, et d'où vient chacune" },
  skillsSub: {
    en: "Pick a skill to see the jobs and projects behind it. The label says where it was used: in a salaried job, in production for a client or my own product, in a lab or a course, or still being learned.",
    fr: "Choisissez une compétence pour voir les postes et projets qui l'appuient. L'étiquette dit où elle a servi : dans un emploi salarié, en production pour un client ou un produit personnel, en laboratoire ou en cours, ou encore en apprentissage.",
  },
  ctxProfessional: { en: "Professional", fr: "Professionnel" },
  ctxProduction: { en: "In production", fr: "En production" },
  ctxLab: { en: "Lab or course", fr: "Laboratoire ou cours" },
  ctxLearning: { en: "Learning", fr: "En apprentissage" },
  ctxProfessionalLong: { en: "Used in a salaried job", fr: "Utilisée dans un emploi salarié" },
  ctxProductionLong: { en: "Used in production, for a client or my own product", fr: "Utilisée en production, pour un client ou mon propre produit" },
  ctxLabLong: { en: "Used in a lab, a prototype or a course", fr: "Utilisée en laboratoire, dans un prototype ou un cours" },
  ctxLearningLong: { en: "Being learned, no supporting work yet", fr: "En apprentissage, aucun travail à l'appui pour l'instant" },
  skillsPick: { en: "Pick a skill to see where I used it.", fr: "Choisissez une compétence pour voir où je l'ai utilisée." },
  skillsResults: { en: "Where it was used", fr: "Où elle a servi" },
  skillsNone: { en: "No supporting work yet: listed as being learned.", fr: "Aucun travail à l'appui pour l'instant : en apprentissage." },
  skillsCountNote: {
    en: "The number counts the jobs and projects that back the skill.",
    fr: "Le chiffre compte les postes et les projets qui appuient la compétence.",
  },
  skillsAll: { en: "All", fr: "Toutes" },
  roleOne: { en: "job", fr: "poste" },
  roleMany: { en: "jobs", fr: "postes" },
  projectOne: { en: "project", fr: "projet" },
  projectMany: { en: "projects", fr: "projets" },

  // Projects
  projectsEyebrow: { en: "04 — Projects", fr: "04 — Projets" },
  projectsHeading: { en: "All projects", fr: "Tous les projets" },
  projectsSub: {
    en: "Employer, client, own-product, lab and course work, each labelled. Some code is private: I can walk you through it on request.",
    fr: "Travail chez l'employeur, mandats clients, produits personnels, laboratoires et cours, chacun identifié. Une partie du code est privée : je peux vous la présenter sur demande.",
  },
  filtersLabel: { en: "Filter projects", fr: "Filtrer les projets" },
  filterAll: { en: "All", fr: "Tous" },
  domainInfra: { en: "Infrastructure", fr: "Infrastructure" },
  domainAutomation: { en: "Automation", fr: "Automatisation" },
  domainAi: { en: "AI", fr: "IA" },
  domainData: { en: "Data", fr: "Données" },
  domainApps: { en: "Apps", fr: "Applications" },
  emptyFilter: { en: "No project in this category.", fr: "Aucun projet dans cette catégorie." },
  moreProjects: { en: "More projects", fr: "Autres projets" },
  moreShow: { en: "Show more projects", fr: "Afficher d'autres projets" },
  moreHide: { en: "Hide the other projects", fr: "Masquer les autres projets" },
  moreSub: {
    en: "Smaller tools, earlier research and coursework.",
    fr: "Outils plus modestes, recherche antérieure et travaux de cours.",
  },
  privateCode: { en: "Private code", fr: "Code privé" },
  privateCodeNote: { en: "The code is private. I can walk you through it on request.", fr: "Le code est privé. Je peux vous le présenter sur demande." },

  // Origin and status badges
  originEmployment: { en: "Employer project", fr: "Projet chez l'employeur" },
  originFreelance: { en: "Client work", fr: "Mandat client" },
  originIndependent: { en: "Own product", fr: "Produit personnel" },
  originLab: { en: "Personal lab", fr: "Laboratoire personnel" },
  originCoursework: { en: "Coursework", fr: "Travaux de cours" },
  statusProduction: { en: "In production", fr: "En production" },
  statusDelivered: { en: "Delivered", fr: "Livré" },
  statusClosedTest: { en: "Closed test", fr: "Test fermé" },
  statusPrototype: { en: "Prototype", fr: "Prototype" },
  statusInProgress: { en: "In progress", fr: "En cours" },
  statusCoursework: { en: "Coursework", fr: "Travaux de cours" },

  // Lab item status and environment
  modTested: { en: "Implemented and tested", fr: "Mis en œuvre et testé" },
  modLimited: { en: "Implemented with limitations", fr: "Mis en œuvre avec limites" },
  modInProgress: { en: "In progress", fr: "En cours" },
  modPlanned: { en: "Planned", fr: "Prévu" },
  modConceptual: { en: "Conceptual knowledge", fr: "Connaissance conceptuelle" },
  envTenant: { en: "Trial tenant", fr: "Locataire d'essai" },
  envLocal: { en: "Local simulation", fr: "Simulation locale" },
  envOffline: { en: "Offline code", fr: "Code hors ligne" },
  modItems: { en: "items", fr: "éléments" },
  modLegend: { en: "Status of each item", fr: "État de chaque élément" },

  // Case study
  caseStudy: { en: "Case study", fr: "Étude de cas" },
  explore: { en: "Read the case study", fr: "Lire l'étude de cas" },
  csPitch: { en: "What it shows", fr: "Ce que ça démontre" },
  csContext: { en: "Business context", fr: "Contexte d'affaires" },
  csProblem: { en: "Problem", fr: "Problème" },
  csResponsibilities: { en: "What I did", fr: "Ce que j'ai fait" },
  csOthersDid: { en: "Handled by others", fr: "Réalisé par d'autres" },
  csArchitecture: { en: "Architecture", fr: "Architecture" },
  csPipeline: { en: "How it flows", fr: "Déroulement" },
  csStack: { en: "Technology", fr: "Technologies" },
  csImplementation: { en: "Implementation", fr: "Mise en œuvre" },
  csSecurity: { en: "Security", fr: "Sécurité" },
  csTesting: { en: "Testing", fr: "Tests" },
  csDeployment: { en: "Deployment", fr: "Déploiement" },
  csMonitoring: { en: "Monitoring", fr: "Surveillance" },
  csImpact: { en: "Business impact", fr: "Impact" },
  csLimitations: { en: "Limitations", fr: "Limites" },
  csLessons: { en: "Lessons learned", fr: "Leçons apprises" },
  csStatus: { en: "Status", fr: "État" },
  csEvidence: { en: "Evidence", fr: "Preuves" },
  csModules: { en: "Implementation status", fr: "État de mise en œuvre" },
  csDemo: { en: "Interactive demo", fr: "Démo interactive" },
  csMetrics: { en: "Verified figures", fr: "Chiffres vérifiés" },
  csShots: { en: "Screenshots", fr: "Captures d'écran" },
  csLinks: { en: "Links", fr: "Liens" },
  roleLabel: { en: "Role", fr: "Rôle" },
  periodLabel: { en: "Period", fr: "Période" },
  copyLink: { en: "Copy link", fr: "Copier le lien" },
  linkCopied: { en: "Link copied", fr: "Lien copié" },
  stepWord: { en: "Step", fr: "Étape" },
  prevProject: { en: "Previous project", fr: "Projet précédent" },
  nextProject: { en: "Next project", fr: "Projet suivant" },
  viewCode: { en: "View code", fr: "Voir le code" },

  // About
  aboutEyebrow: { en: "05 — About", fr: "05 — Profil" },

  // Contact
  contactEyebrow: { en: "06 — Contact", fr: "06 — Contact" },
  contactHeading: { en: "Let's talk", fr: "Parlons-en" },
  contactSub: {
    en: "Open to systems administration, IT operations and Microsoft 365 roles where automation matters. Email is the fastest way to reach me.",
    fr: "Ouvert aux postes en administration de systèmes, en exploitation TI et en Microsoft 365 où l'automatisation compte. Le courriel est le moyen le plus rapide de me joindre.",
  },

  // Search palette
  searchOpen: { en: "Search", fr: "Rechercher" },
  paletteTitle: { en: "Search the site", fr: "Rechercher dans le site" },
  palettePlaceholder: { en: "Search a project, a skill, a section…", fr: "Rechercher un projet, une compétence, une section…" },
  paletteEmpty: { en: "No results. Try another word.", fr: "Aucun résultat. Essayez un autre mot." },
  paletteHint: { en: "↑ ↓ to move · Enter to open · Esc to close", fr: "↑ ↓ pour naviguer · Entrée pour ouvrir · Échap pour fermer" },
  paletteTip: { en: "to search projects, skills and sections", fr: "pour chercher un projet, une compétence, une section" },
  palSections: { en: "Sections", fr: "Sections" },
  palActions: { en: "Actions", fr: "Actions" },
  actLangSwitch: { en: "Switch to French", fr: "Passer en anglais" },
  actGithub: { en: "Open GitHub", fr: "Ouvrir GitHub" },

  // Hero console (illustrative)
  consoleTitle: { en: "console · illustrative demo", fr: "console · démo illustrative" },
  consoleTabs: { en: "Demo scenarios", fr: "Scénarios de démonstration" },
  consoleRunning: { en: "running…", fr: "exécution…" },
  consoleDone: { en: "done", fr: "terminé" },
  consoleReplay: { en: "Replay", fr: "Rejouer" },
  consoleNote: {
    en: "Illustrative output with sample data, not a recording of a real run.",
    fr: "Sortie illustrative avec des données fictives, pas l'enregistrement d'une vraie exécution.",
  },
  consoleCase: { en: "See the case study", fr: "Voir l'étude de cas" },

  // CV page
  cvPrint: { en: "Print / Save as PDF", fr: "Imprimer / Enregistrer en PDF" },
  cvBack: { en: "Back to site", fr: "Retour au site" },
  cvProfile: { en: "Profile", fr: "Profil" },
  cvSkills: { en: "Core competencies", fr: "Compétences clés" },
  cvExperience: { en: "Professional experience", fr: "Expérience professionnelle" },
  cvProjects: { en: "Selected projects", fr: "Projets sélectionnés" },
  cvEducation: { en: "Education", fr: "Formation" },
  cvCerts: { en: "Certifications", fr: "Certifications" },
  cvLanguages: { en: "Languages", fr: "Langues" },
} as const satisfies Record<string, LS>;

export const site = {
  asOf: AS_OF,
  seo: {
    title: {
      en: `${identity.name} — ${identity.title.en}`,
      fr: `${identity.name} — ${identity.title.fr}`,
    },
    description: {
      en: `Systems administrator, ${years} years in enterprise IT: Windows Server, Active Directory, VMware and Microsoft 365, level 2/3 support, Python and PowerShell automation, and AI built with safeguards. Montréal area.`,
      fr: `Administrateur systèmes, ${years} ans en TI d'entreprise : Windows Server, Active Directory, VMware et Microsoft 365, soutien de niveau 2/3, automatisation Python et PowerShell, et IA conçue avec des garde-fous. Région de Montréal.`,
    },
    ogDescription: {
      en: "IT operations on Microsoft infrastructure, Python and PowerShell automation, and enterprise AI with permission checks and human approval.",
      fr: "Exploitation TI sur infrastructure Microsoft, automatisation Python et PowerShell, et IA d'entreprise avec contrôle des accès et approbation humaine.",
    },
    keywords: {
      en: ["Amine Hamane", "Systems Administrator", "IT Operations", "Microsoft 365", "Windows Server", "Active Directory", "VMware", "Entra ID", "PowerShell", "Python", "Automation", "DevOps", "Azure", "AI", "Montréal", "Québec"],
      fr: ["Amine Hamane", "Administrateur systèmes", "Exploitation TI", "Microsoft 365", "Windows Server", "Active Directory", "VMware", "Entra ID", "PowerShell", "Python", "Automatisation", "DevOps", "Azure", "IA", "Montréal", "Québec"],
    },
  },
  identity,
  hero: {
    eyebrow: { en: "IT infrastructure · Automation · Enterprise AI", fr: "Infrastructure TI · Automatisation · IA d'entreprise" },
    headline: {
      en: "Systems administrator who automates the repetitive work.",
      fr: "Administrateur systèmes qui automatise le travail répétitif.",
    },
    subhead: {
      en: "Level 2/3 support and administration of Windows Server, Active Directory, VMware and Microsoft 365 at Gildan, after IT support at CGI. I automate operational work with Python and PowerShell, run a product of my own in production, and practise Microsoft 365 administration and secure AI in a hands-on lab.",
      fr: "Soutien de niveau 2/3 et administration de Windows Server, Active Directory, VMware et Microsoft 365 chez Gildan, après le soutien informatique chez CGI. J'automatise le travail d'exploitation en Python et PowerShell, j'exploite en production un produit à moi, et je pratique l'administration Microsoft 365 et l'IA sécurisée dans un laboratoire.",
    },
    facts: [
      {
        value: { en: `${years} years`, fr: `${years} ans` },
        label: { en: "of salaried IT experience (Gildan, CGI)", fr: "d'expérience TI salariée (Gildan, CGI)" },
      },
      {
        value: { en: "L2/L3", fr: "N2/N3" },
        label: {
          en: "support and administration: Windows Server, Active Directory, VMware, Microsoft 365",
          fr: "soutien et administration : Windows Server, Active Directory, VMware, Microsoft 365",
        },
      },
      {
        value: { en: "AZ-104", fr: "AZ-104" },
        label: { en: "Azure Administrator certification, in progress", fr: "certification Azure Administrator, en cours" },
      },
    ],
  },
  about: {
    heading: { en: "Operations first, then automation", fr: "L'exploitation d'abord, puis l'automatisation" },
    body: {
      en: [
        "From February 2020 to September 2025 I worked in IT Operations at Gildan, giving level 2/3 support and administering Windows Server, Active Directory, VMware, DNS/DHCP, VPN and Microsoft 365. Much of the job was diagnosing incidents from the logs, coordinating fixes with the infrastructure, network, security and application teams, and keeping services running across shift handovers. Before that, I was an IT support technician at CGI.",
        "Automation is how I make that work lighter. At Gildan I turned a recurring manual data check into an hourly Python report, working with the Data department, and I scripted other repetitive tasks in Python and PowerShell. Alongside my job, I did freelance data automation for a marketing agency in 2021–2022. Since November 2025 I have run JD Market, a service I designed and operate in production.",
        "I am now deepening Microsoft 365 and Azure: a hands-on lab in a Microsoft 365 trial tenant and the AZ-104 certification, in progress. I have not administered Azure in production. The Azure work on this site is lab work, and it is labelled that way.",
      ],
      fr: [
        "De février 2020 à septembre 2025, j'ai travaillé aux Opérations TI de Gildan : soutien de niveau 2/3 et administration de Windows Server, Active Directory, VMware, DNS/DHCP, du RPV et de Microsoft 365. Une grande partie du travail consistait à diagnostiquer les incidents à partir des journaux, à coordonner les corrections avec les équipes infrastructure, réseau, sécurité et applications, et à assurer la continuité des services d'un quart à l'autre. Avant cela, j'étais technicien en soutien informatique chez CGI.",
        "L'automatisation est ma façon d'alléger ce travail. Chez Gildan, j'ai transformé une vérification manuelle récurrente de données en rapport Python horaire, avec le département Données, et j'ai scripté d'autres tâches répétitives en Python et PowerShell. En parallèle de mon emploi, j'ai réalisé en 2021–2022 des mandats d'automatisation de données pour une agence de marketing. Depuis novembre 2025, j'exploite JD Market, un service que j'ai conçu et que je fais tourner en production.",
        "J'approfondis maintenant Microsoft 365 et Azure : un laboratoire pratique dans un locataire d'essai Microsoft 365 et la certification AZ-104, en cours. Je n'ai pas administré Azure en production. Le travail Azure présenté sur ce site est du travail de laboratoire, et il est identifié comme tel.",
      ],
    },
  },
  aiPractice: {
    heading: { en: "How I use AI coding assistants", fr: "Comment j'utilise les assistants de code IA" },
    intro: {
      en: "I use Claude Code, ChatGPT and GitHub Copilot to work faster. What they produce is a draft: it is not ready for production until it has been reviewed, tested and deployed through the same controls as any other change.",
      fr: "J'utilise Claude Code, ChatGPT et GitHub Copilot pour travailler plus vite. Ce qu'ils produisent est une ébauche : ce n'est pas prêt pour la production tant que ça n'a pas été révisé, testé et déployé avec les mêmes contrôles que tout autre changement.",
    },
    points: [
      {
        title: { en: "Version control", fr: "Gestion des versions" },
        body: {
          en: "In JD Market every change goes through Git; a deployment names the exact commit and keeps rollback tags.",
          fr: "Dans JD Market, chaque changement passe par Git; un déploiement vise un commit précis et garde des étiquettes de retour arrière.",
        },
      },
      {
        title: { en: "Code review", fr: "Révision du code" },
        body: {
          en: "I read every generated change and decide the design, the data model and the security boundaries myself.",
          fr: "Je lis chaque changement généré et je décide moi-même de la conception, du modèle de données et des frontières de sécurité.",
        },
      },
      {
        title: { en: "Automated tests", fr: "Tests automatisés" },
        body: {
          en: "Generated code gets tests like any other code: JD Market has a suite of about 1,800 automated tests, and my lab has offline Python tests, Pester tests and script checks.",
          fr: "Le code généré reçoit des tests comme tout autre code : JD Market compte une suite d'environ 1 800 tests automatisés, et mon laboratoire a des tests Python hors ligne, des tests Pester et des vérifications de scripts.",
        },
      },
      {
        title: { en: "Security checks", fr: "Vérifications de sécurité" },
        body: {
          en: "Static analysis (Ruff, PSScriptAnalyzer), least-privilege containers and accounts, and defences against prompt injection.",
          fr: "Analyse statique (Ruff, PSScriptAnalyzer), conteneurs et comptes à moindre privilège, et défenses contre l'injection de requêtes.",
        },
      },
      {
        title: { en: "Documentation", fr: "Documentation" },
        body: {
          en: "A recovery runbook for JD Market, and 33 lab guides written in both French and English.",
          fr: "Un guide de reprise pour JD Market, et 33 guides de laboratoire rédigés en français et en anglais.",
        },
      },
      {
        title: { en: "Human supervision", fr: "Supervision humaine" },
        body: {
          en: "Bulk changes to a tenant show a preview and wait for a typed confirmation; AI agents hold every write until a person approves it.",
          fr: "Les changements en lot dans un locataire montrent un aperçu et attendent une confirmation saisie; les agents IA retiennent chaque écriture jusqu'à l'approbation d'une personne.",
        },
      },
      {
        title: { en: "Controlled deployments", fr: "Déploiements contrôlés" },
        body: {
          en: "Manual deployment with a typed confirmation, a database backup before migrations, a readiness wait and smoke checks.",
          fr: "Déploiement manuel avec confirmation saisie, sauvegarde de la base avant les migrations, attente de disponibilité et vérifications de base.",
        },
      },
    ],
  },
  experience,
  skillGroups,
  projects,
  education,
  certifications,
  languages,
  cv: {
    summary: {
      en: `Systems administrator with ${years} years of salaried IT experience. At Gildan, level 2/3 support and administration of Windows Server, Active Directory, VMware, DNS/DHCP, VPN and Microsoft 365, incident diagnosis from the logs, and coordination with the infrastructure, network, security and application teams. I automate operational work with Python and PowerShell, run a production service of my own (Docker, PostgreSQL, backups, alerting), and am deepening Microsoft 365 and Azure through a hands-on lab and the AZ-104 certification (in progress).`,
      fr: `Administrateur systèmes avec ${years} ans d'expérience TI salariée. Chez Gildan : soutien de niveau 2/3 et administration de Windows Server, Active Directory, VMware, DNS/DHCP, du RPV et de Microsoft 365, diagnostic d'incidents à partir des journaux, et coordination avec les équipes infrastructure, réseau, sécurité et applications. J'automatise le travail d'exploitation en Python et PowerShell, j'exploite en production un service à moi (Docker, PostgreSQL, sauvegardes, alertes) et j'approfondis Microsoft 365 et Azure avec un laboratoire pratique et la certification AZ-104 (en cours).`,
    },
    competencies: [
      {
        label: { en: "Infrastructure", fr: "Infrastructure" },
        items: {
          en: "Windows Server, Active Directory, VMware, DNS/DHCP, VPN, Microsoft 365, Windows workstations, Linux, nginx",
          fr: "Windows Server, Active Directory, VMware, DNS/DHCP, RPV, Microsoft 365, postes Windows, Linux, nginx",
        },
      },
      {
        label: { en: "IT operations", fr: "Exploitation TI" },
        items: {
          en: "Level 2/3 support, incident diagnosis and log analysis, monitoring and alerting, service continuity, procedures and documentation",
          fr: "Soutien de niveau 2/3, diagnostic d'incidents et analyse des journaux, surveillance et alertes, continuité des services, procédures et documentation",
        },
      },
      {
        label: { en: "Automation & DevOps", fr: "Automatisation et DevOps" },
        items: {
          en: "Python, PowerShell, Microsoft Graph PowerShell, Bash, Git, GitHub Actions, Docker, automated tests (pytest, Pester); Bicep and Terraform (lab)",
          fr: "Python, PowerShell, Microsoft Graph PowerShell, Bash, Git, GitHub Actions, Docker, tests automatisés (pytest, Pester); Bicep et Terraform (laboratoire)",
        },
      },
      {
        label: { en: "Microsoft 365 lab", fr: "Laboratoire Microsoft 365" },
        items: {
          en: "Entra ID, user provisioning, dynamic groups, group-based licensing, Exchange Online, SharePoint Online, Conditional Access (report-only)",
          fr: "Entra ID, approvisionnement des utilisateurs, groupes dynamiques, licences par groupe, Exchange Online, SharePoint Online, accès conditionnel (mode rapport)",
        },
      },
      {
        label: { en: "Enterprise AI", fr: "IA d'entreprise" },
        items: {
          en: "LLM integration with fallback and prompt-injection defences (production); permission-aware RAG, MCP and AI agents with human approval (lab prototypes)",
          fr: "Intégration de LLM avec relève et défenses contre l'injection de requêtes (production); RAG filtré par permissions, MCP et agents IA avec approbation humaine (prototypes de laboratoire)",
        },
      },
      {
        label: { en: "Data & development", fr: "Données et développement" },
        items: {
          en: "SQL, PostgreSQL, pandas, FastAPI, Django, React, TypeScript",
          fr: "SQL, PostgreSQL, pandas, FastAPI, Django, React, TypeScript",
        },
      },
      {
        label: { en: "Learning", fr: "En apprentissage" },
        items: {
          en: "Azure (AZ-104), Intune, Microsoft Purview",
          fr: "Azure (AZ-104), Intune, Microsoft Purview",
        },
      },
    ],
  },
  ui,
} satisfies SiteContent;
