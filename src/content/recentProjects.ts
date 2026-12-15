import type { LL, LS, Project } from "./types";

const ls = (en: string, fr: string): LS => ({ en, fr });
const ll = (en: string[], fr: string[]): LL => ({ en, fr });

/**
 * Projects from 2026. Their code is private: never put a repository name, a link to
 * a private repository, a tenant domain or an internal address in this public file.
 */

export const m365Lab: Project = {
  id: "m365-azure-ai-lab",
  name: "NovaTech — Microsoft 365 & AI Lab",
  category: "cloud",
  status: "in-progress",
  featured: true,
  accent: "cyan",
  period: "Dec 2026",
  role: ls("Systems Administrator · Practice lab", "Administrateur de systèmes · Labo pratique"),
  tagline: ls(
    "A hands-on lab built around a fictional 50-person company: Entra ID, Microsoft 365 and PowerShell in a real trial tenant, plus AI agents with guardrails running locally.",
    "Un labo pratique autour d'une entreprise fictive de 50 personnes : Entra ID, Microsoft 365 et PowerShell dans un vrai tenant d'essai, plus des agents IA avec garde-fous en local.",
  ),
  summary: ls(
    "NovaTech is my own training environment for Microsoft 365 and AI administration, with synthetic data only. In a dedicated trial tenant, I provision users with Microsoft Graph PowerShell, manage dynamic groups and group-based licensing, test Conditional Access in report-only mode, and set SharePoint and shared-mailbox permissions. On my workstation, a document assistant (RAG), an MCP server and an AI agent work against mock ERP and CRM APIs.",
    "NovaTech est mon environnement de formation en administration Microsoft 365 et en IA, avec des données entièrement synthétiques. Dans un tenant d'essai dédié, je crée les utilisateurs avec Microsoft Graph PowerShell, je gère des groupes dynamiques et des licences par groupe, je teste l'accès conditionnel en mode rapport seul et je règle les permissions SharePoint et de boîte partagée. Sur mon poste, un assistant documentaire (RAG), un serveur MCP et un agent IA travaillent avec des API ERP et CRM fictives.",
  ),
  problem: ls(
    "An AI assistant is only as safe as the identities and permissions behind it. I wanted one environment to practise both sides: administering access properly, then seeing what an AI agent can reach with it.",
    "Un assistant IA n'est sûr que si les identités et les permissions derrière lui le sont. Je voulais un seul environnement pour pratiquer les deux côtés : bien administrer les accès, puis voir ce qu'un agent IA peut atteindre avec.",
  ),
  approach: ls(
    "Every script shows a preview (-WhatIf) first, checks that it targets the lab tenant, waits for approval and records what it creates so cleanup stays limited to the lab. Conditional Access stays in report-only mode. I build with AI coding assistance, and automated checks run before anything touches the tenant.",
    "Chaque script affiche d'abord un aperçu (-WhatIf), vérifie qu'il vise le tenant du labo, attend une approbation et inscrit ce qu'il crée pour que le nettoyage se limite au labo. L'accès conditionnel reste en mode rapport seul. Je développe avec l'aide d'assistants de code IA, et des contrôles automatisés passent avant toute action dans le tenant.",
  ),
  architecture: ls(
    "Three separate environments. Trial tenant: Entra ID P1, Exchange Online and SharePoint Online, driven by PowerShell 7 and Microsoft Graph. Workstation: FastAPI mock ERP and CRM on PostgreSQL, a RAG service with Ollama, an MCP server and an agent. Azure: Bicep and Terraform templates and a Key Vault function are written, but not deployed yet.",
    "Trois environnements séparés. Tenant d'essai : Entra ID P1, Exchange Online et SharePoint Online, pilotés par PowerShell 7 et Microsoft Graph. Poste de travail : ERP et CRM fictifs en FastAPI sur PostgreSQL, service RAG avec Ollama, serveur MCP et agent. Azure : les modèles Bicep et Terraform et une fonction Key Vault sont écrits, mais pas encore déployés.",
  ),
  outcome: ls(
    "Identity, licensing, Exchange and SharePoint exercises were run in the trial tenant, and the AI part was tested locally. The oversharing demo shows an assistant leaking a salary from a badly secured document, then refusing once access is fixed. Next: Azure deployments and Intune.",
    "Les exercices d'identité, de licences, d'Exchange et de SharePoint ont été exécutés dans le tenant d'essai, et la partie IA a été testée en local. La démonstration de surpartage montre un assistant qui divulgue un salaire tiré d'un document mal protégé, puis qui refuse une fois l'accès corrigé. À venir : les déploiements Azure et Intune.",
  ),
  recruiterPitch: ls(
    "Connects enterprise administration with AI: identity, permissions and automation first, then agents that can only do what they are allowed to, with human approval for sensitive actions.",
    "Relie l'administration d'entreprise et l'IA : d'abord l'identité, les permissions et l'automatisation, puis des agents limités à ce qui leur est permis, avec une approbation humaine pour les actions sensibles.",
  ),
  techStack: [
    "Microsoft 365", "Entra ID", "PowerShell", "Microsoft Graph", "Exchange Online", "SharePoint Online",
    "Python", "FastAPI", "MCP", "Ollama", "PostgreSQL", "Docker", "Bicep", "Terraform", "Pester", "pytest",
  ],
  skillsShown: ll(
    [
      "Identity and group management (Entra ID)", "Group-based licensing", "Conditional Access (report-only)",
      "Exchange Online and SharePoint permissions", "Automation with PowerShell and Microsoft Graph",
      "AI agents, MCP and RAG", "AI governance and oversharing", "Safe change management",
    ],
    [
      "Gestion des identités et des groupes (Entra ID)", "Licences par groupe", "Accès conditionnel (rapport seul)",
      "Permissions Exchange Online et SharePoint", "Automatisation avec PowerShell et Microsoft Graph",
      "Agents IA, MCP et RAG", "Gouvernance de l'IA et surpartage", "Gestion prudente des changements",
    ],
  ),
  features: ll(
    [
      "User provisioning from an HR file, with preview, approval and report",
      "Dynamic groups by department, each assigning its licence",
      "Conditional Access policy limited to a pilot group, in report-only mode",
      "Shared mailbox and confidential SharePoint library with checked permissions",
      "Document assistant that filters its sources by the user's access rights",
      "AI agent that reads ERP data through MCP and asks for approval before writing",
    ],
    [
      "Création d'utilisateurs à partir d'un fichier RH, avec aperçu, approbation et rapport",
      "Groupes dynamiques par service, qui attribuent chacun leur licence",
      "Stratégie d'accès conditionnel limitée à un groupe pilote, en mode rapport seul",
      "Boîte partagée et bibliothèque SharePoint confidentielle aux permissions vérifiées",
      "Assistant documentaire qui filtre ses sources selon les droits de l'utilisateur",
      "Agent IA qui lit l'ERP par MCP et demande une approbation avant d'écrire",
    ],
  ),
  highlights: ll(
    [
      "A target guard stops any script aimed at another tenant or subscription",
      "The agent proposed a purchase order, then created nothing because no one approved it",
      "A prompt injection hidden in a document is followed without the defence and ignored with it",
      "What is real, simulated and not yet deployed is tracked separately",
    ],
    [
      "Un garde-fou arrête tout script qui vise un autre tenant ou un autre abonnement",
      "L'agent a proposé un bon de commande, puis n'a rien créé faute d'approbation",
      "Une injection cachée dans un document est suivie sans la défense, et ignorée avec elle",
      "Le réel, le simulé et le non-déployé sont suivis séparément",
    ],
  ),
  metrics: [
    { label: ls("Offline Python tests passing", "Tests Python hors ligne réussis"), value: "451" },
    { label: ls("Pester tests passing", "Tests Pester réussis"), value: "17" },
    { label: ls("PowerShell scripts analysed, 0 errors", "Scripts PowerShell analysés, 0 erreur"), value: "52" },
  ],
  pipeline: [
    { label: ls("Identities", "Identités"), desc: ls("HR file to Entra ID users", "Du fichier RH aux comptes Entra ID") },
    { label: ls("Access", "Accès"), desc: ls("Dynamic groups and licences", "Groupes dynamiques et licences") },
    { label: ls("Protection", "Protection"), desc: ls("Conditional Access, permissions", "Accès conditionnel, permissions") },
    { label: ls("AI tools", "Outils IA"), desc: ls("RAG and MCP, read-only first", "RAG et MCP, lecture seule d'abord") },
    { label: ls("Approval", "Approbation"), desc: ls("A person approves each write", "Une personne approuve chaque écriture") },
  ],
  privateCode: true,
};

export const tripChecker: Project = {
  id: "tripchecker",
  name: "TripChecker",
  category: "mobile",
  status: "in-progress",
  featured: true,
  accent: "lime",
  period: "Oct 2026 — Present",
  role: ls("Product Owner & Mobile / Full-Stack Developer", "Responsable de produit et développeur mobile / full-stack"),
  tagline: ls(
    "A mobile app that reads an Uber or Lyft trip offer on the driver's screen and says at a glance whether it pays.",
    "Une application mobile qui lit une offre de course Uber ou Lyft à l'écran du chauffeur et dit d'un coup d'œil si elle est payante.",
  ),
  summary: ls(
    "Drivers have a few seconds to accept a trip. TripChecker reads the offer, works out pay per minute, pay per distance and profit after fuel and wear, then shows a clear verdict based on the driver's own rules. The product includes a native Android app, an iPhone version in development, a public website and an admin portal.",
    "Un chauffeur a quelques secondes pour accepter une course. TripChecker lit l'offre, calcule le revenu à la minute et à la distance ainsi que le profit après essence et usure, puis affiche un verdict clair selon les règles du chauffeur. Le produit comprend une application Android native, une version iPhone en développement, un site public et un portail d'administration.",
  ),
  problem: ls(
    "An offer shows a price, two durations and two distances, all to weigh while driving. Many trips that look good pay little once the pickup and car costs are counted.",
    "Une offre affiche un prix, deux durées et deux distances, à évaluer en conduisant. Bien des courses qui semblent bonnes rapportent peu une fois l'approche et les coûts de la voiture comptés.",
  ),
  approach: ls(
    "The same calculation rules are carried across the Android app, the iPhone app and the website, so a given offer gets the same verdict everywhere. Readings that cannot be right are rejected rather than shown. I build with AI coding assistance and automated tests.",
    "Les mêmes règles de calcul servent à l'application Android, à l'application iPhone et au site, pour qu'une offre donnée reçoive partout le même verdict. Les lectures impossibles sont rejetées plutôt qu'affichées. Je développe avec l'aide d'assistants de code IA et des tests automatisés.",
  ),
  architecture: ls(
    "Native Android app in Java with on-device text recognition (ML Kit) and Google Maps; iPhone app in Swift, built and tested by GitHub Actions; static Next.js website; Next.js admin portal on Supabase/PostgreSQL with row-level security, remote configuration, support inbox and subscription tracking.",
    "Application Android native en Java avec reconnaissance de texte sur l'appareil (ML Kit) et Google Maps ; application iPhone en Swift, compilée et testée par GitHub Actions ; site Next.js statique ; portail d'administration Next.js sur Supabase/PostgreSQL avec sécurité au niveau des lignes, configuration à distance, boîte de soutien et suivi des abonnements.",
  ),
  outcome: ls(
    "The Android app is in a closed test on Google Play and the website is live. The iPhone version is in development. Neither app is publicly released yet.",
    "L'application Android est en test fermé sur Google Play et le site est en ligne. La version iPhone est en développement. Aucune des deux applications n'est encore offerte au public.",
  ),
  recruiterPitch: ls(
    "Shows a product carried end to end: user need, native mobile apps, backend, admin tools, privacy and store testing.",
    "Montre un produit mené de bout en bout : besoin des utilisateurs, applications mobiles natives, backend, outils d'administration, vie privée et tests en magasin d'applications.",
  ),
  techStack: ["Java", "Android", "Swift", "iOS", "TypeScript", "Next.js", "React", "Supabase", "PostgreSQL", "ML Kit", "Google Maps", "GitHub Actions"],
  skillsShown: ll(
    ["Native mobile development", "On-device text recognition", "Product design for quick decisions", "Admin portal and remote configuration", "Row-level security", "Cross-platform testing", "Store testing process"],
    ["Développement mobile natif", "Reconnaissance de texte sur l'appareil", "Conception pour des décisions rapides", "Portail d'administration et configuration à distance", "Sécurité au niveau des lignes", "Tests multiplateformes", "Processus de test en magasin d'applications"],
  ),
  features: ll(
    ["Four-level verdict: great, good, bad or avoid", "Minimum fare, pickup and destination rules", "Zones drawn on a map, with their own hours", "Offer history and daily summary", "Practice offers to try the app safely"],
    ["Verdict à quatre niveaux : excellente, bonne, mauvaise ou à éviter", "Règles de tarif minimum, d'approche et de destination", "Zones dessinées sur une carte, avec leurs heures", "Historique des offres et résumé quotidien", "Offres d'exercice pour essayer l'application sans risque"],
  ),
  highlights: ll(
    ["Offer history stays on the phone and holds no addresses", "One set of rules, ported and tested on each platform", "Subscriptions are tied to anonymous install identifiers"],
    ["L'historique des offres reste sur le téléphone et ne contient aucune adresse", "Un seul ensemble de règles, porté et testé sur chaque plateforme", "Les abonnements sont liés à des identifiants d'installation anonymes"],
  ),
  metrics: [],
  pipeline: [
    { label: ls("Read", "Lecture"), desc: ls("Offer on the screen", "Offre à l'écran") },
    { label: ls("Check", "Contrôle"), desc: ls("Reject impossible readings", "Rejet des lectures impossibles") },
    { label: ls("Calculate", "Calcul"), desc: ls("Pay, time, car costs", "Revenu, temps, coûts de la voiture") },
    { label: ls("Apply rules", "Règles"), desc: ls("Fare, zones, destination", "Tarif, zones, destination") },
    { label: ls("Verdict", "Verdict"), desc: ls("One clear card", "Une carte claire") },
  ],
  shots: [
    { src: "/projects/tripchecker-great.webp", width: 540, height: 1200, alt: ls("TripChecker card showing a great trip", "Carte TripChecker pour une excellente course") },
    { src: "/projects/tripchecker-avoid.webp", width: 540, height: 1200, alt: ls("TripChecker card showing a trip to avoid", "Carte TripChecker pour une course à éviter") },
    { src: "/projects/tripchecker-history.webp", width: 540, height: 1200, alt: ls("TripChecker offer history", "Historique des offres dans TripChecker") },
  ],
  links: [{ label: "tripchecker.app", href: "https://tripchecker.app", kind: "demo" }],
  privateCode: true,
};

export const lotline: Project = {
  id: "lotline",
  name: "Lotline",
  category: "fullstack",
  status: "prototype",
  featured: false,
  accent: "cyan",
  period: "Sep 2026 — Present",
  role: ls("Full-Stack Developer · Data", "Développeur full-stack · Données"),
  tagline: ls(
    "A buying assistant for small car resellers: it estimates a used car's market price and shows how far that estimate can be trusted.",
    "Un assistant d'achat pour petits revendeurs d'autos : il estime le prix du marché d'un véhicule d'occasion et montre à quel point se fier à cette estimation.",
  ),
  summary: ls(
    "Lotline helps people who resell one or two cars at a time with limited cash. It compares a listing with similar cars, estimates a price range and possible margin, and tracks each vehicle from first contact to sale. It is a working prototype, not yet launched.",
    "Lotline aide les personnes qui revendent une ou deux autos à la fois avec peu de liquidités. Il compare une annonce à des véhicules semblables, estime une fourchette de prix et une marge possible, et suit chaque véhicule du premier contact à la vente. C'est un prototype fonctionnel, pas encore lancé.",
  ),
  problem: ls(
    "For a small reseller, one bad purchase ties up most of the available cash, and a price estimate means little without knowing how wrong it can be.",
    "Pour un petit revendeur, un seul mauvais achat immobilise presque tout l'argent disponible, et une estimation de prix vaut peu si l'on ignore à quel point elle peut se tromper.",
  ),
  approach: ls(
    "I measured the estimates with a leave-one-out test: each car is priced from the others, then compared with its own asking price. The results set the default parameters, and each estimate shows the measured error for its model.",
    "J'ai mesuré les estimations par validation croisée « leave-one-out » : chaque auto est évaluée à partir des autres, puis comparée à son propre prix demandé. Les résultats ont fixé les paramètres par défaut, et chaque estimation affiche l'erreur mesurée pour son modèle.",
  ),
  architecture: ls(
    "React/TypeScript web app, Node.js API, separate worker, SQLite and PostgreSQL drivers, a multi-worker job queue and an Expo/React Native mobile app. Sign-in supports Google and Apple, administrators need a second factor, and the backend runs in Docker.",
    "Application web React/TypeScript, API Node.js, worker séparé, pilotes SQLite et PostgreSQL, file de tâches multi-workers et application mobile Expo/React Native. La connexion accepte Google et Apple, les administrateurs ont besoin d'un second facteur, et le backend tourne dans Docker.",
  ),
  outcome: ls(
    "On 145,343 testable cars, the chosen settings price 70% of them with a 17% median error. This compares asking prices with asking prices, not with final sale prices.",
    "Sur 145 343 autos testables, les réglages retenus en évaluent 70 % avec une erreur médiane de 17 %. La mesure compare des prix demandés entre eux, pas des prix de vente finaux.",
  ),
  recruiterPitch: ls(
    "Combines data work and product work: a measured model, honest limits shown to the user, and a complete application around it.",
    "Combine données et produit : un modèle mesuré, des limites affichées honnêtement à l'utilisateur et une application complète autour.",
  ),
  techStack: ["TypeScript", "React", "Node.js", "Python", "PostgreSQL", "SQLite", "Docker", "Expo", "React Native", "Claude API", "GitHub Actions"],
  skillsShown: ll(
    ["Model evaluation and back-testing", "Market data analysis", "Full-stack development", "Job queues and workers", "Authentication and MFA", "LLM classification with validation"],
    ["Évaluation de modèles et tests rétrospectifs", "Analyse de données de marché", "Développement full-stack", "Files de tâches et workers", "Authentification et MFA", "Classification par LLM avec validation"],
  ),
  features: ll(
    ["Price range with the measured error for each model", "Budget, repair and holding costs in the margin", "Saved search criteria", "Vehicle tracking in seven stages", "Admin console with two-factor sign-in"],
    ["Fourchette de prix avec l'erreur mesurée par modèle", "Budget, réparations et frais de détention dans la marge", "Critères de recherche enregistrés", "Suivi des véhicules en sept étapes", "Console d'administration avec double authentification"],
  ),
  highlights: ll(
    ["Better settings raised coverage from 11% to 70% of cars for about two points of error", "Copies of the same car are excluded so they cannot leak the answer", "Warns when a price is far below similar cars"],
    ["De meilleurs réglages ont fait passer la couverture de 11 % à 70 % des autos pour environ deux points d'erreur", "Les copies d'une même auto sont exclues pour ne pas fausser le test", "Avertit quand un prix est très inférieur aux véhicules semblables"],
  ),
  metrics: [
    { label: ls("Cars in the test", "Autos dans le test"), value: "145K" },
    { label: ls("Cars priced", "Autos évaluées"), value: "70%" },
    { label: ls("Median error (asking price)", "Erreur médiane (prix demandé)"), value: "17%" },
  ],
  privateCode: true,
};

export const aiVideoStudio: Project = {
  id: "ai-video-studio",
  name: "AI Video Studio",
  category: "automation",
  status: "production",
  featured: false,
  accent: "pink",
  period: "Jul 2026 — Present",
  role: ls("AI Automation Developer", "Développeur en automatisation IA"),
  tagline: ls(
    "A local production line that turns a brief into a finished short video, with AI agents doing the work and a person approving it.",
    "Une chaîne de production locale qui transforme un brief en courte vidéo terminée : des agents IA font le travail, une personne l'approuve.",
  ),
  summary: ls(
    "I built this to make the videos for my own products. Claude plans the script and scenes, local models generate images, voice and music, code assembles the video, and a catalogue keeps the sources, versions and publishing status of every video.",
    "Je l'ai bâtie pour produire les vidéos de mes propres produits. Claude planifie le texte et les scènes, des modèles locaux génèrent images, voix et musique, du code assemble la vidéo, et un catalogue garde les sources, les versions et l'état de publication de chaque vidéo.",
  ),
  problem: ls(
    "Regular product videos take hours of repetitive work, and files, versions and usage rights quickly get lost.",
    "Produire régulièrement des vidéos demande des heures de travail répétitif, et les fichiers, les versions et les droits d'utilisation se perdent vite.",
  ),
  approach: ls(
    "The work is split into separate steps: plan, capture, generate, assemble and review. A failed generator drops its scene instead of stopping the whole run. Imported footage without recorded rights and consent cannot enter a video.",
    "Le travail est divisé en étapes distinctes : planifier, capturer, générer, assembler et réviser. Un générateur en échec retire sa scène au lieu d'arrêter toute la production. Une séquence importée sans droits ni consentement consignés ne peut pas entrer dans une vidéo.",
  ),
  architecture: ls(
    "Node.js orchestration with a local dashboard and optional scheduling in Windmill; Claude Code for planning and repair; ComfyUI for images and video; speech and music models; Remotion and FFmpeg for rendering and quality checks.",
    "Orchestration Node.js avec tableau de bord local et planification facultative dans Windmill ; Claude Code pour la planification et les corrections ; ComfyUI pour les images et la vidéo ; modèles de voix et de musique ; Remotion et FFmpeg pour le rendu et le contrôle qualité.",
  ),
  outcome: ls(
    "The studio is in use: its catalogue holds 97 videos, tests included, and a selection has been published.",
    "Le studio est utilisé : son catalogue compte 97 vidéos, essais compris, et une sélection a été publiée.",
  ),
  recruiterPitch: ls(
    "A concrete example of AI agents in a real workflow, with quality gates, traceability and human approval.",
    "Un exemple concret d'agents IA dans un vrai flux de travail, avec contrôles qualité, traçabilité et approbation humaine.",
  ),
  techStack: ["Node.js", "Claude Code", "ComfyUI", "Remotion", "FFmpeg", "Windmill", "Text-to-speech"],
  skillsShown: ll(
    ["AI agent orchestration", "Workflow automation", "Local generative models", "Quality gates", "Rights and consent tracking", "Internal tool design"],
    ["Orchestration d'agents IA", "Automatisation de flux de travail", "Modèles génératifs locaux", "Contrôles qualité", "Suivi des droits et consentements", "Conception d'outils internes"],
  ),
  features: ll(
    ["One prompt to a planned, rendered video", "Automatic capture of real app screens", "Review step before publishing", "Searchable catalogue with history"],
    ["D'une seule demande à une vidéo planifiée et rendue", "Capture automatique des vrais écrans de l'application", "Étape de révision avant publication", "Catalogue interrogeable avec historique"],
  ),
  highlights: ll(
    ["Runs on one workstation, mostly with local models", "Rights decisions are logged before imported footage can be used", "A person approves before anything is published"],
    ["Fonctionne sur un seul poste, surtout avec des modèles locaux", "Les décisions sur les droits sont consignées avant d'utiliser une séquence importée", "Une personne approuve avant toute publication"],
  ),
  metrics: [{ label: ls("Videos in the catalogue", "Vidéos au catalogue"), value: "97" }],
  pipeline: [
    { label: ls("Plan", "Plan"), desc: ls("Claude writes script and scenes", "Claude écrit le texte et les scènes") },
    { label: ls("Generate", "Génération"), desc: ls("Images, voice, music", "Images, voix, musique") },
    { label: ls("Render", "Rendu"), desc: ls("Remotion and FFmpeg", "Remotion et FFmpeg") },
    { label: ls("Approve", "Approbation"), desc: ls("Human review", "Révision humaine") },
    { label: ls("Catalogue", "Catalogue"), desc: ls("Sources and status", "Sources et état") },
  ],
  privateCode: true,
};

export const automationToolbox: Project = {
  id: "automation-toolbox",
  hideOnCv: true,
  name: "Automation & AI Toolbox",
  category: "automation",
  status: "prototype",
  featured: false,
  accent: "purple",
  period: "2026",
  role: ls("Python & Automation Developer", "Développeur Python et automatisation"),
  tagline: ls(
    "Small tools I built to automate my own work: resale opportunities, domain research and tracking all my projects.",
    "De petits outils que j'ai bâtis pour automatiser mon propre travail : occasions de revente, recherche de domaines et suivi de tous mes projets.",
  ),
  summary: ls(
    "Three tools share the same idea: let a program do the repetitive sorting and keep the decision for a person. Flip Finder looks for items worth reselling, a domain pipeline ranks available names, and a project tracker checks GitHub every day to keep my board up to date.",
    "Trois outils partagent la même idée : laisser un programme faire le tri répétitif et garder la décision pour une personne. Flip Finder cherche des articles à revendre, un pipeline classe des noms de domaine disponibles, et un outil de suivi vérifie GitHub chaque jour pour tenir mon tableau à jour.",
  ),
  problem: ls(
    "These jobs mean reading through long lists to find the few lines that matter, then doing it again the next day.",
    "Ces tâches demandent de parcourir de longues listes pour trouver les quelques lignes utiles, puis de recommencer le lendemain.",
  ),
  approach: ls(
    "Cheap filters run first, AI second, and a person last. In Flip Finder, a small model sorts listings, then a stronger model reviews each candidate with its photo without seeing the first answer.",
    "Les filtres peu coûteux passent en premier, l'IA ensuite, et une personne à la fin. Dans Flip Finder, un petit modèle trie les annonces, puis un modèle plus fort réexamine chaque candidate avec sa photo, sans voir la première réponse.",
  ),
  architecture: ls(
    "Python tools with the Claude API and Telegram alerts; public domain data from RDAP, the Internet Archive and Common Crawl; a Node.js command-line tool on the GitHub API, with rules that prevent deletions and unwanted status changes.",
    "Outils Python avec l'API Claude et des alertes Telegram ; données publiques de domaines tirées de RDAP, d'Internet Archive et de Common Crawl ; outil Node.js en ligne de commande sur l'API GitHub, avec des règles qui empêchent les suppressions et les changements d'état non voulus.",
  ),
  outcome: ls(
    "These are personal tools, not commercial products. In one check of Flip Finder's second review, it kept 4 of the 19 deals the first pass had flagged.",
    "Ce sont des outils personnels, pas des produits commerciaux. Lors d'un essai de la seconde vérification de Flip Finder, elle a gardé 4 des 19 occasions signalées au premier passage.",
  ),
  recruiterPitch: ls(
    "Shows how I approach automation: start from a real repetitive task, add AI only where it helps, and keep control with a person.",
    "Montre mon approche de l'automatisation : partir d'une vraie tâche répétitive, ajouter l'IA seulement où elle aide et laisser le contrôle à une personne.",
  ),
  techStack: ["Python", "Node.js", "Claude API", "Telegram", "GitHub API", "pytest"],
  skillsShown: ll(
    ["Process automation", "Two-stage LLM review", "API integration", "Data ranking and scoring", "Alerts and notifications", "Cost control for AI calls"],
    ["Automatisation de processus", "Vérification LLM en deux étapes", "Intégration d'API", "Classement et notation de données", "Alertes et notifications", "Contrôle du coût des appels IA"],
  ),
  features: ll(
    ["Telegram alerts with the links needed to decide", "Price book built from the user's own answers", "Domain ranking with reasons and red flags", "Daily project check with a written summary"],
    ["Alertes Telegram avec les liens utiles pour décider", "Carnet de prix bâti à partir des réponses de l'utilisateur", "Classement de domaines avec raisons et signaux d'alerte", "Vérification quotidienne des projets avec résumé écrit"],
  ),
  highlights: ll(
    ["The second model works without knowing the first one's opinion", "The project tracker can run twice without changing anything the second time"],
    ["Le second modèle travaille sans connaître l'avis du premier", "L'outil de suivi peut tourner deux fois sans rien changer la seconde"],
  ),
  metrics: [],
  privateCode: true,
};

export const votreTuteur: Project = {
  id: "votre-tuteur",
  hideOnCv: true,
  name: "Votre Tuteur",
  category: "fullstack",
  status: "production",
  featured: false,
  accent: "purple",
  period: "Jul — Aug 2026",
  role: ls("Web Developer · Client project", "Développeur web · Projet client"),
  tagline: ls(
    "A bilingual website for a Greater Montréal tutoring company, built from the client's brief.",
    "Un site bilingue pour une entreprise de tutorat du Grand Montréal, bâti à partir du brief du client.",
  ),
  summary: ls(
    "The site presents the services, helps families request a tutor and lets tutors apply. French and English pages are linked together for search engines, and all content is kept separate from the layout so it is easy to change.",
    "Le site présente les services, aide les familles à demander un tuteur et permet aux tuteurs de postuler. Les pages françaises et anglaises sont reliées pour les moteurs de recherche, et tout le contenu est séparé de la mise en page pour se modifier facilement.",
  ),
  problem: ls(
    "The company needed a clear bilingual site that answers parents' questions and receives requests from families and tutors.",
    "L'entreprise avait besoin d'un site bilingue clair qui répond aux questions des parents et reçoit les demandes des familles et des tuteurs.",
  ),
  approach: ls(
    "I turned the brief into typed content blocks, then wrote an audit command that lists what the client still had to confirm or replace before publication.",
    "J'ai transformé le brief en blocs de contenu typés, puis écrit une commande d'audit qui liste ce que le client devait encore confirmer ou remplacer avant la publication.",
  ),
  architecture: ls(
    "Next.js 16 and TypeScript with typed content, French and English routes, hreflang links, a sitemap, structured data, request and application forms, and analytics that load only after consent.",
    "Next.js 16 et TypeScript avec contenu typé, routes française et anglaise, liens hreflang, plan de site, données structurées, formulaires de demande et de candidature, et mesure d'audience activée seulement après consentement.",
  ),
  outcome: ls("The site is live at votretuteur.com in French and English.", "Le site est en ligne à votretuteur.com, en français et en anglais."),
  recruiterPitch: ls(
    "Shows client delivery from brief to launch, with attention to French, privacy and content the client can verify.",
    "Montre une livraison client, du brief à la mise en ligne, avec une attention au français, à la vie privée et à un contenu vérifiable par le client.",
  ),
  techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Google Analytics"],
  skillsShown: ll(
    ["Client brief to delivery", "Bilingual web development", "Technical SEO", "Consent and privacy", "Structured content"],
    ["Du brief client à la livraison", "Développement web bilingue", "SEO technique", "Consentement et vie privée", "Contenu structuré"],
  ),
  features: ll(
    ["Tutor request form", "Tutor application with résumé upload", "School resources and articles", "Cookie banner where refusing is as easy as accepting"],
    ["Formulaire de demande de tuteur", "Candidature de tuteur avec téléversement du CV", "Ressources scolaires et articles", "Bandeau de témoins où refuser est aussi simple qu'accepter"],
  ),
  highlights: ll(
    ["Content can change without touching the templates", "Fonts are hosted with the site, so no visitor data goes to a font service"],
    ["Le contenu se modifie sans toucher aux gabarits", "Les polices sont hébergées avec le site : aucune donnée de visiteur ne va à un service de polices"],
  ),
  metrics: [],
  links: [{ label: "votretuteur.com", href: "https://www.votretuteur.com", kind: "demo" }],
  privateCode: true,
};
