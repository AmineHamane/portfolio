/** Page sections, in order, with their navigation label keys. */
export const SECTIONS = [
  { id: "featured", key: "navFeatured" },
  { id: "experience", key: "navExperience" },
  { id: "skills", key: "navSkills" },
  { id: "projects", key: "navProjects" },
  { id: "about", key: "navAbout" },
  { id: "contact", key: "navContact" },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];
