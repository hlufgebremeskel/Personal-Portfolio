import { TODO_VALUE } from "@/lib/utils";
import {
  educationListSchema,
  parseDataOrThrow,
  plannedMilestoneSchema,
  type EducationItem,
  type PlannedMilestone,
} from "./types";

const rawEducation: EducationItem[] = [
  {
    id: "enticho-preparatory-school",
    institution: "Enticho Preparatory School",
    program: "Preparatory School",
    location: "Enticho, Ethiopia",
    start: "09/2017",
    end: "06/2019",
    highlights: ["Ranked 2nd of 54 students"],
    entranceExam: {
      label: "Ethiopian University Entrance Examination",
      score: 384,
      maxScore: TODO_VALUE,
    },
  },
  {
    id: "mekelle-university",
    institution: "Mekelle University",
    program: "BSc in Software Engineering",
    location: "Mekelle, Ethiopia",
    start: "10/2019",
    end: "06/2027 (expected)",
    cgpa: "3.97/4.00 (current)",
    recentCourses: [
      "Fundamentals of Machine Learning",
      "Fundamentals of Artificial Intelligence",
      "Big Data Analytics",
      "Software Metrics",
      "Software Maintenance and Evolution",
      "Event-Driven Programming",
    ],
    earlierCourses: [
      "Object-Oriented Programming",
      "Advanced Java Programming",
      "Software Testing and Quality Assurance",
      "Compiler Design",
      "Cloud Computing",
      "Mobile App Development",
    ],
    highlights: [
      "A+ in Data Structures and Algorithms, Microprocessors and Assembly Language, and Software Testing and Quality Assurance",
    ],
    finalYearProject: TODO_VALUE,
  },
];

const rawPlannedMilestone: PlannedMilestone = {
  id: "masters-ai-ml-europe",
  title: "Master's in Artificial Intelligence or Machine Learning",
  location: "Europe",
  summary:
    "Preparing to study AI or machine learning in depth in a European master's programme.",
  start: TODO_VALUE,
  end: TODO_VALUE,
  planned: true,
};

export const education = parseDataOrThrow(
  educationListSchema,
  rawEducation,
  "data/education.ts",
);

export const plannedMilestone = parseDataOrThrow(
  plannedMilestoneSchema,
  rawPlannedMilestone,
  "data/education.ts (plannedMilestone)",
);
