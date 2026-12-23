import { z } from "zod";
import { TODO_VALUE } from "@/lib/utils";

const todoLiteralSchema = z.literal(TODO_VALUE);

function todoOr<T extends z.ZodType>(schema: T) {
  return z.union([todoLiteralSchema, schema]);
}

const nonEmptyStringSchema = z.string().trim().min(1);

const httpUrlSchema = z
  .string()
  .trim()
  .refine(
    (value) => {
      try {
        const parsed = new URL(value);
        return parsed.protocol === "https:" || parsed.protocol === "http:";
      } catch {
        return false;
      }
    },
    { message: "Must be a valid http(s) URL." },
  );

const assetOrHttpUrlSchema = z
  .string()
  .trim()
  .refine(
    (value) => {
      if (value.startsWith("/") && !value.startsWith("//")) {
        return true;
      }

      try {
        const parsed = new URL(value);
        return parsed.protocol === "https:" || parsed.protocol === "http:";
      } catch {
        return false;
      }
    },
    { message: "Must be a valid http(s) URL or a root-relative path." },
  );

const emailSchema = z
  .string()
  .trim()
  .refine((value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), {
    message: "Must be a valid email address.",
  });

export const linkItemSchema = z
  .object({
    label: nonEmptyStringSchema,
    url: httpUrlSchema,
  })
  .strict();

export const spokenLanguageSchema = z
  .object({
    name: nonEmptyStringSchema,
    level: todoOr(nonEmptyStringSchema),
  })
  .strict();

export const atAGlanceItemSchema = z
  .object({
    id: nonEmptyStringSchema,
    label: nonEmptyStringSchema,
    value: todoOr(nonEmptyStringSchema),
    href: todoOr(assetOrHttpUrlSchema).optional(),
  })
  .strict();

export const profileSchema = z
  .object({
    name: nonEmptyStringSchema,
    fullName: nonEmptyStringSchema,
    monogram: z.string().trim().min(1).max(3),
    role: nonEmptyStringSchema,
    location: nonEmptyStringSchema,
    status: nonEmptyStringSchema,
    email: emailSchema,
    telegram: z
      .object({
        url: httpUrlSchema,
        handle: nonEmptyStringSchema,
      })
      .strict(),
    github: httpUrlSchema,
    linkedin: todoOr(httpUrlSchema),
    avatarUrl: todoOr(assetOrHttpUrlSchema),
    cvUrl: todoOr(assetOrHttpUrlSchema),
    intro: nonEmptyStringSchema,
    bio: nonEmptyStringSchema,
    contactIntro: nonEmptyStringSchema,
    footerNote: nonEmptyStringSchema,
    languages: z.array(spokenLanguageSchema).min(1),
    atAGlance: z.array(atAGlanceItemSchema).min(1),
  })
  .strict();

export const socialPlatformSchema = z.enum(["github", "linkedin", "telegram", "email"]);

export const socialLinkSchema = z
  .object({
    id: socialPlatformSchema,
    label: nonEmptyStringSchema,
    href: todoOr(nonEmptyStringSchema),
    handle: todoOr(nonEmptyStringSchema).optional(),
  })
  .strict();

export const socialsSchema = z.array(socialLinkSchema).min(1);

export const experienceItemSchema = z
  .object({
    id: nonEmptyStringSchema,
    org: nonEmptyStringSchema,
    role: nonEmptyStringSchema,
    location: nonEmptyStringSchema,
    start: todoOr(nonEmptyStringSchema),
    end: todoOr(nonEmptyStringSchema),
    bullets: z.array(todoOr(nonEmptyStringSchema)).min(1),
    stack: z.array(nonEmptyStringSchema).min(1),
    links: z.array(linkItemSchema),
  })
  .strict();

export const experiencesSchema = z.array(experienceItemSchema).min(1);

export const entranceExamSchema = z
  .object({
    label: nonEmptyStringSchema,
    score: z.number().int().positive(),
    maxScore: todoOr(z.number().int().positive()),
  })
  .strict();

export const educationItemSchema = z
  .object({
    id: nonEmptyStringSchema,
    institution: nonEmptyStringSchema,
    program: nonEmptyStringSchema,
    location: nonEmptyStringSchema,
    start: todoOr(nonEmptyStringSchema),
    end: todoOr(nonEmptyStringSchema),
    cgpa: todoOr(nonEmptyStringSchema).optional(),
    recentCourses: z.array(nonEmptyStringSchema).optional(),
    earlierCourses: z.array(nonEmptyStringSchema).optional(),
    highlights: z.array(nonEmptyStringSchema),
    finalYearProject: todoOr(nonEmptyStringSchema).optional(),
    entranceExam: entranceExamSchema.optional(),
  })
  .strict();

export const educationListSchema = z.array(educationItemSchema).min(1);

export const plannedMilestoneSchema = z
  .object({
    id: nonEmptyStringSchema,
    title: nonEmptyStringSchema,
    location: nonEmptyStringSchema,
    summary: nonEmptyStringSchema,
    start: todoOr(nonEmptyStringSchema),
    end: todoOr(nonEmptyStringSchema),
    planned: z.literal(true),
  })
  .strict();

export const skillGroupSchema = z
  .object({
    id: nonEmptyStringSchema,
    name: nonEmptyStringSchema,
    items: z.array(nonEmptyStringSchema).min(1),
  })
  .strict();

export const skillsDataSchema = z
  .object({
    groups: z.array(skillGroupSchema).min(1),
    currentlyLearning: z.array(nonEmptyStringSchema).min(1),
  })
  .strict();

export const projectTypeSchema = z.enum(["Full-stack", "Frontend", "Team"]);

export const projectSchema = z
  .object({
    slug: z
      .string()
      .trim()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase kebab-case."),
    title: nonEmptyStringSchema,
    type: projectTypeSchema,
    featured: z.boolean(),
    summary: nonEmptyStringSchema,
    stack: z.array(nonEmptyStringSchema).min(1),
    repoUrl: todoOr(httpUrlSchema),
    repoLinks: z.array(linkItemSchema).optional(),
    demoUrl: todoOr(httpUrlSchema),
    coverImage: todoOr(assetOrHttpUrlSchema),
    caseStudyAllowed: z.boolean(),
  })
  .strict();

export const navSectionSchema = z
  .object({
    id: nonEmptyStringSchema,
    label: nonEmptyStringSchema,
  })
  .strict();

export const navSectionsSchema = z.array(navSectionSchema).min(1);

export type NavSection = z.infer<typeof navSectionSchema>;

export const projectsSchema = z
  .array(projectSchema)
  .min(1)
  .refine(
    (items) => new Set(items.map((item) => item.slug)).size === items.length,
    "Project slugs must be unique.",
  );

export type LinkItem = z.infer<typeof linkItemSchema>;
export type SpokenLanguage = z.infer<typeof spokenLanguageSchema>;
export type AtAGlanceItem = z.infer<typeof atAGlanceItemSchema>;
export type Profile = z.infer<typeof profileSchema>;
export type SocialPlatform = z.infer<typeof socialPlatformSchema>;
export type SocialLink = z.infer<typeof socialLinkSchema>;
export type ExperienceItem = z.infer<typeof experienceItemSchema>;
export type EntranceExam = z.infer<typeof entranceExamSchema>;
export type EducationItem = z.infer<typeof educationItemSchema>;
export type PlannedMilestone = z.infer<typeof plannedMilestoneSchema>;
export type SkillGroup = z.infer<typeof skillGroupSchema>;
export type SkillsData = z.infer<typeof skillsDataSchema>;
export type ProjectType = z.infer<typeof projectTypeSchema>;
export type Project = z.infer<typeof projectSchema>;

/**
 * Validates raw data against a Zod schema and throws a formatted error naming the source file.
 */
export function parseDataOrThrow<T>(
  schema: z.ZodType<T>,
  raw: unknown,
  source: string,
): T {
  const result = schema.safeParse(raw);

  if (!result.success) {
    const details = result.error.issues
      .map((issue) => {
        const path = issue.path.length > 0 ? issue.path.join(".") : "(root)";
        return `  - ${path}: ${issue.message}`;
      })
      .join("\n");

    throw new Error(`Invalid portfolio data in ${source}:\n${details}`);
  }

  return result.data;
}
