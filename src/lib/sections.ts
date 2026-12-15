/** Page sections, in order, with their navigation label keys. */
export const SECTIONS = [
  { id: "about", key: "navAbout" },
  { id: "skills", key: "navSkills" },
  { id: "projects", key: "navProjects" },
  { id: "experience", key: "navExperience" },
  { id: "contact", key: "navContact" },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];
