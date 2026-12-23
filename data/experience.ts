import { TODO_VALUE } from "@/lib/utils";
import { experiencesSchema, parseDataOrThrow, type ExperienceItem } from "./types";

const rawExperiences: ExperienceItem[] = [
  {
    id: "freminatos-charity-organization",
    // Confirm spelling: GitHub repositories are named "fremnatos" (see docs/TODO-CONTENT.md).
    org: "Freminatos Charity Organization",
    role: "Full-Stack Developer (backend focus), intern, continuing as volunteer",
    location: "Mekelle, Ethiopia",
    start: TODO_VALUE,
    end: "Present",
    bullets: [
      "I work with a team on the organization's website, contributing to both the React frontend and the backend, with most of my time on the backend.",
      "I build backend services in NestJS using a microservices architecture, with PostgreSQL as the database.",
      "I started the project during my internship and continue on it as an unpaid volunteer.",
      TODO_VALUE,
    ],
    stack: ["React", "NestJS (microservices)", "PostgreSQL"],
    links: [
      {
        label: "Backend repository",
        url: "https://github.com/hlufgebremeskel/fremnatos-backend",
      },
      {
        label: "Frontend repository",
        url: "https://github.com/hlufgebremeskel/fremnatos-frontend",
      },
    ],
  },
];

export const experiences = parseDataOrThrow(
  experiencesSchema,
  rawExperiences,
  "data/experience.ts",
);
