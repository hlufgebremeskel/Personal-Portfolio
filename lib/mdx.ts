import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import { projects } from "@/data";
import { TODO_VALUE } from "@/lib/utils";

const PROJECTS_CONTENT_DIR = path.join(process.cwd(), "content", "projects");
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const todoOrNonEmptyString = z.union([z.literal(TODO_VALUE), z.string().trim().min(1)]);

export const projectMdxFrontmatterSchema = z
  .object({
    title: z.string().trim().min(1),
    summary: z.string().trim().min(1),
    role: todoOrNonEmptyString.optional(),
    date: todoOrNonEmptyString.optional(),
    status: todoOrNonEmptyString.optional(),
    architecture: todoOrNonEmptyString.optional(),
    challenges: todoOrNonEmptyString.optional(),
    outcomes: todoOrNonEmptyString.optional(),
    demoUrl: todoOrNonEmptyString.optional(),
    coverImage: todoOrNonEmptyString.optional(),
  })
  .strict();

export type ProjectMdxFrontmatter = z.infer<typeof projectMdxFrontmatterSchema>;

export interface ProjectMdxContent {
  slug: string;
  frontmatter: ProjectMdxFrontmatter;
  content: string;
}

function getMdxFilePath(slug: string): string | null {
  if (!SLUG_PATTERN.test(slug)) {
    return null;
  }

  const project = projects.find((item) => item.slug === slug);
  if (!project || !project.caseStudyAllowed) {
    return null;
  }

  const resolvedPath = path.resolve(PROJECTS_CONTENT_DIR, `${slug}.mdx`);
  const resolvedDir = path.resolve(PROJECTS_CONTENT_DIR);
  if (!resolvedPath.startsWith(`${resolvedDir}${path.sep}`)) {
    return null;
  }

  return resolvedPath;
}

/**
 * Returns true when an allowed project has a matching MDX file on disk.
 */
export function hasProjectMdx(slug: string): boolean {
  const filePath = getMdxFilePath(slug);
  return filePath !== null && existsSync(filePath);
}

/**
 * Loads and validates an optional project MDX file. Returns null when absent
 * or when case studies are disallowed for that project.
 */
export async function getProjectMdx(slug: string): Promise<ProjectMdxContent | null> {
  const filePath = getMdxFilePath(slug);
  if (!filePath || !existsSync(filePath)) {
    return null;
  }

  const raw = await readFile(filePath, "utf8");
  const { data, content } = matter(raw);
  const parsed = projectMdxFrontmatterSchema.safeParse(data);

  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => {
        const issuePath = issue.path.length > 0 ? issue.path.join(".") : "(root)";
        return `  - ${issuePath}: ${issue.message}`;
      })
      .join("\n");

    throw new Error(
      `Invalid MDX frontmatter in content/projects/${slug}.mdx:\n${details}`,
    );
  }

  return {
    slug,
    frontmatter: parsed.data,
    content,
  };
}
