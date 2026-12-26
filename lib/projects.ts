import type { LinkItem, Project, ProjectType } from "@/data";
import { resolveOptional } from "@/lib/utils";

export interface ResolvedProject {
  slug: string;
  title: string;
  type: ProjectType;
  featured: boolean;
  summary: string;
  stack: string[];
  repoUrl?: string;
  repoLinks: LinkItem[];
  demoUrl?: string;
  coverImage?: string;
  caseStudyAllowed: boolean;
}

/**
 * Normalizes "TODO" sentinel values to undefined before crossing into Client Components.
 */
export function resolveProject(project: Project): ResolvedProject {
  return {
    slug: project.slug,
    title: project.title,
    type: project.type,
    featured: project.featured,
    summary: project.summary,
    stack: [...project.stack],
    repoUrl: resolveOptional(project.repoUrl),
    repoLinks: project.repoLinks ? [...project.repoLinks] : [],
    demoUrl: resolveOptional(project.demoUrl),
    coverImage: resolveOptional(project.coverImage),
    caseStudyAllowed: project.caseStudyAllowed,
  };
}

/**
 * Returns projects with featured items first while preserving data order inside each group.
 */
export function getOrderedProjects(items: ReadonlyArray<Project>): Project[] {
  return [...items].sort((a, b) => Number(b.featured) - Number(a.featured));
}

export function getAdjacentProjects(
  items: ReadonlyArray<Project>,
  slug: string,
): { previous: Project | null; next: Project | null } {
  const ordered = getOrderedProjects(items).filter(
    (project) => project.caseStudyAllowed,
  );
  const index = ordered.findIndex((project) => project.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }

  return {
    previous: index > 0 ? (ordered[index - 1] ?? null) : null,
    next: index < ordered.length - 1 ? (ordered[index + 1] ?? null) : null,
  };
}
