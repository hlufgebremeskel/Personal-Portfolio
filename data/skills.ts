import { parseDataOrThrow, skillsDataSchema, type SkillsData } from "./types";

const rawSkills: SkillsData = {
  groups: [
    {
      id: "languages",
      name: "Languages",
      items: ["Python", "Java", "C++", "JavaScript", "TypeScript", "PHP", "SQL"],
    },
    {
      id: "frontend",
      name: "Frontend",
      items: ["HTML", "CSS", "Tailwind CSS", "React", "Next.js", "Vite"],
    },
    {
      id: "backend",
      name: "Backend",
      items: ["Node.js", "Express.js", "NestJS (microservices)"],
    },
    {
      id: "databases",
      name: "Databases",
      items: ["PostgreSQL", "MySQL"],
    },
    {
      id: "mobile",
      name: "Mobile",
      items: ["React Native"],
    },
    {
      id: "tools",
      name: "Tools",
      items: ["VS Code", "Git", "GitHub"],
    },
  ],
  currentlyLearning: [
    "Machine Learning",
    "Artificial Intelligence",
    "Big Data Analytics",
    "Microservices with NestJS",
    "Software Maintenance and Evolution",
    "Event-Driven Programming",
  ],
};

export const skills = parseDataOrThrow(skillsDataSchema, rawSkills, "data/skills.ts");
