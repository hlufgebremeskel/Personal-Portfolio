import { navSectionsSchema, parseDataOrThrow, type NavSection } from "./types";

const rawNavSections: NavSection[] = [
  { id: "at-a-glance", label: "At a glance" },
  { id: "about", label: "About" },
  { id: "education-experience", label: "Education and experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const navSections = parseDataOrThrow(
  navSectionsSchema,
  rawNavSections,
  "data/navigation.ts",
);
