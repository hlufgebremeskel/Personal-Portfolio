import { navSectionsSchema, parseDataOrThrow, type NavSection } from "./types";

const rawNavSections: NavSection[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

export const navSections = parseDataOrThrow(
  navSectionsSchema,
  rawNavSections,
  "data/navigation.ts",
);

export const siteNavLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
] as const;
