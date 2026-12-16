export type { Locale } from "@/lib/locales";

/** A string with both language variants. */
export type LS = { en: string; fr: string };
/** A list of strings with both language variants. */
export type LL = { en: string[]; fr: string[] };

/** Calendar month, "2020-02". */
export type YearMonth = string;

/**
 * Where a piece of work was done. Shown on every project, and used to grade
 * skills: a salaried job outranks client or own-product work, which outranks
 * a lab, a prototype or a course.
 */
export type Origin =
  | "employment" // salaried job
  | "freelance" // client work while self-employed
  | "independent" // own product
  | "lab" // personal hands-on lab or demonstration
  | "coursework"; // course or bootcamp

export type ProjectStatus =
  | "production" // live and used today
  | "delivered" // finished work handed over (employer or client)
  | "closed-test" // released to testers only
  | "prototype" // works, not in production use
  | "in-progress" // being built
  | "coursework";

/** Implementation status of one item of a lab module. */
export type ModuleStatus =
  | "tested" // implemented and tested
  | "limited" // implemented with limitations
  | "in-progress"
  | "planned"
  | "conceptual"; // conceptual knowledge only

/** What kind of work a project shows (project filters). */
export type Domain = "infra" | "automation" | "ai" | "data" | "apps";

/** flagship: featured at the top; main: project grid; more: secondary, collapsed list. */
export type Tier = "flagship" | "main" | "more";

export type Metric = { label: LS; value: string; note?: LS };

export type PipelineStep = { label: LS; desc: LS };

export type ProjectLink = { label: LS; href: string; kind: "github" | "site" | "store" | "doc" };

export type ProjectShot = { src: string; width: number; height: number; alt: LS };

/** Where a lab item was exercised: the real trial tenant, a local simulation, or offline code only. */
export type ModuleEnv = "tenant" | "local" | "offline";

export type ModuleItem = { label: LS; status: ModuleStatus; env?: ModuleEnv; note?: LS };
export type LabModule = { id: string; name: LS; items: ModuleItem[] };

export type Project = {
  id: string;
  name: LS;
  tier: Tier;
  origin: Origin;
  status: ProjectStatus;
  domains: Domain[];
  /** Organisation or setting, e.g. "Gildan", "Own product", "Personal lab". */
  org: LS;
  /** Display period, e.g. "2021 – 2022" (months as Jan, Feb… are translated). */
  period?: string;
  role?: LS;
  /** One line for cards and the CV. */
  tagline: LS;
  /** What this shows, for a recruiter in a hurry (top of the case study). */
  pitch: LS;
  /** Shown above everything else when set (e.g. "reconstructed demonstration"). */
  notice?: LS;

  // Case study, rendered in this order; empty sections are left out.
  context?: LS;
  problem?: LS;
  /** What I did myself. */
  responsibilities?: LL;
  /** What other teams or people handled (kept apart from my own work). */
  othersDid?: LL;
  architecture?: LS;
  pipeline?: PipelineStep[];
  /** Tech names are language-neutral; they are also the skill evidence. */
  techStack: string[];
  implementation?: LL;
  security?: LL;
  testing?: LL;
  deployment?: LS;
  monitoring?: LS;
  impact?: LS;
  limitations?: LL;
  lessons?: LL;
  statusNote?: LS;
  /** What backs the claims (documents, repositories, live pages, demos). */
  evidence?: LL;

  /** Lab modules with an implementation status per item. */
  modules?: LabModule[];
  /** Interactive demonstration embedded in the case study. */
  demo?: "reconciliation" | "rag";
  /** Verified numbers only. */
  metrics?: Metric[];
  links?: ProjectLink[];
  shots?: ProjectShot[];
  /** The code is not public: the UI says so instead of linking to it. */
  privateCode?: boolean;
  /** Line used on the CV; the project is on the CV only when set. */
  cv?: LS;
};

export type Skill = {
  /** Display name (English), also the key that tech stacks and job tech lists are matched against. */
  name: string;
  /** French display name, when it differs. */
  fr?: string;
  /** Other spellings used in tech stacks and job tech lists. */
  aliases?: string[];
  /** Project or job ids that show a practice no tech stack names (e.g. least privilege). */
  evidence?: string[];
  /** Listed while being learned; it has no supporting work yet. */
  learning?: boolean;
  /** One line on the extent of the evidence, shown with the skill. */
  note?: LS;
};

export type SkillGroup = {
  name: LS;
  icon: "server" | "workflow" | "brain" | "shield" | "database";
  blurb: LS;
  skills: Skill[];
};

export type ExperienceItem = {
  id: string;
  kind: "employment" | "self-employed";
  role: LS;
  company: LS;
  /** Short note on the organisation, e.g. "IT services and consulting firm". */
  companyNote?: LS;
  location: LS;
  start: YearMonth;
  /** null while it continues. */
  end: YearMonth | null;
  /**
   * Documented engagements inside the role (self-employment). When set, only
   * these months count toward the totals, so gaps are never counted.
   */
  periods?: { start: YearMonth; end: YearMonth | null; label: LS }[];
  summary: LS;
  /** What I did myself. */
  bullets: LL;
  /** Shorter list for the printed CV (defaults to bullets). */
  cvBullets?: LL;
  /** Activities handled by other teams, named so they are not mistaken for mine. */
  othersDid?: LL;
  /** Exact skill evidence for this job. */
  tech: string[];
  /** Related case studies. */
  projects?: string[];
};

export type EducationItem = {
  degree: LS;
  school: LS;
  year: string;
  detail?: LS;
};

export type Certification = {
  name: string;
  issuer: string;
  /** Year obtained; absent while in progress. */
  year?: string;
  status: "obtained" | "in-progress";
};

export type SiteContent = {
  /** Month the content was last checked (YYYY-MM); "present" periods run to it. */
  asOf: YearMonth;
  /** Page titles, descriptions and keywords (search engines, social previews). */
  seo: { title: LS; description: LS; ogDescription: LS; keywords: LL };
  identity: {
    name: string;
    title: LS;
    location: LS;
    phone: string;
    email: string;
    github: string;
    githubUrl: string;
    siteUrl: string;
  };
  hero: {
    eyebrow: LS;
    headline: LS;
    subhead: LS;
    /** Three facts a recruiter should see first. */
    facts: { value: LS; label: LS }[];
  };
  about: { heading: LS; body: LL };
  /** How AI coding assistants are used, with the safeguards around them. */
  aiPractice: { heading: LS; intro: LS; points: { title: LS; body: LS }[] };
  experience: ExperienceItem[];
  skillGroups: SkillGroup[];
  projects: Project[];
  education: EducationItem[];
  certifications: Certification[];
  languages: LS[];
  cv: { summary: LS; competencies: { label: LS; items: LS }[] };
  /** UI chrome strings (nav, buttons, section labels). */
  ui: Record<string, LS>;
};
