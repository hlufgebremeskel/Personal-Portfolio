import { TODO_VALUE } from "@/lib/utils";
import { parseDataOrThrow, profileSchema, type Profile } from "./types";

const rawProfile: Profile = {
  name: "Hluf Gebremeskel",
  // Use fullName only on /resume and in metadata.
  fullName: "Hluf Gebremeskel Gebrekirstos",
  monogram: "HG",
  role: "Software Engineer | Full-Stack Developer",
  location: "Mekelle, Ethiopia",
  status: "Open to master's opportunities",
  email: "hlufgebremeskel24@gmail.com",
  telegram: {
    url: "https://t.me/hlufg",
    handle: "@hlufg",
  },
  github: "https://github.com/hlufgebremeskel",
  linkedin: TODO_VALUE,
  // Optional photo at /public/images/hluf.jpg; while TODO, show monogram.
  avatarUrl: TODO_VALUE,
  // Path to CV PDF once added under /public/cv/; while TODO, hide CV link.
  cvUrl: TODO_VALUE,
  intro:
    "I build full-stack web applications, and I am moving toward machine learning and AI.",
  bio: "I am a final-year Software Engineering student at Mekelle University, graduating in June 2027 with a CGPA of 3.97/4.00. I build full-stack web applications with React, Next.js, NestJS and PostgreSQL, and I work with a team on a real website for a charity organization in Mekelle, mostly on the backend. My recent courses in machine learning, AI and big data analytics made me want to study these fields in depth, and I am preparing for a master's programme in AI or machine learning in Europe.",
  contactIntro:
    "Open to connect about work, projects, or anything related to software and my path.",
  footerNote: "Thank you for reading.",
  languages: [
    { name: "Tigrigna", level: TODO_VALUE },
    { name: "Amharic", level: TODO_VALUE },
    { name: "English", level: TODO_VALUE },
  ],
  atAGlance: [
    {
      id: "studying",
      label: "Studying",
      value: "BSc in Software Engineering, Mekelle University, graduating June 2027",
    },
    {
      id: "cgpa",
      label: "CGPA",
      value: "3.97/4.00 (current)",
    },
    {
      id: "focus",
      label: "Focus",
      value: "Full-stack web development, moving toward AI and machine learning",
    },
    {
      id: "looking-for",
      label: "Looking for",
      value: "Master's scholarships in AI/ML, internships and team projects",
    },
    {
      id: "languages",
      label: "Languages",
      value: "Tigrigna, Amharic, English",
    },
    {
      id: "cv",
      label: "CV",
      value: TODO_VALUE,
      href: TODO_VALUE,
    },
  ],
};

export const profile = parseDataOrThrow(profileSchema, rawProfile, "data/profile.ts");
