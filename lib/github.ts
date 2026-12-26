import { z } from "zod";
import { profile, projects } from "@/data";
import { resolveOptional } from "@/lib/utils";

const GITHUB_REVALIDATE_SECONDS = 3600;
const GITHUB_TIMEOUT_MS = 6_000;
const MAX_GITHUB_REPOS = 5;
const PRIVATE_REPO_PATTERN = /^frem[ia]?natos/i;

const githubRepoSchema = z.object({
  id: z.number(),
  name: z.string(),
  html_url: z.string().url(),
  description: z.string().nullable(),
  language: z.string().nullable(),
  updated_at: z.string(),
  fork: z.boolean(),
  private: z.boolean(),
});

const githubReposSchema = z.array(githubRepoSchema);

export interface GitHubRepoSummary {
  id: string;
  name: string;
  url: string;
  language: string | null;
  updatedAt: string | null;
}

export interface GitHubReposResult {
  repos: GitHubRepoSummary[];
  source: "github" | "fallback";
}

function getGitHubUsername(): string | null {
  try {
    const parsed = new URL(profile.github);
    const segment = parsed.pathname.split("/").filter(Boolean)[0];
    return segment ?? null;
  } catch {
    return null;
  }
}

function getStaticFallbackRepos(): GitHubRepoSummary[] {
  const seen = new Set<string>();
  const items: GitHubRepoSummary[] = [];

  const pushRepo = (name: string, url: string) => {
    if (seen.has(url)) {
      return;
    }
    seen.add(url);
    items.push({
      id: url,
      name,
      url,
      language: null,
      updatedAt: null,
    });
  };

  for (const project of projects) {
    if (!project.caseStudyAllowed) {
      continue;
    }
    const repoUrl = resolveOptional(project.repoUrl);
    if (repoUrl) {
      const slug = repoUrl.split("/").filter(Boolean).pop() ?? project.title;
      if (!PRIVATE_REPO_PATTERN.test(slug)) {
        pushRepo(slug, repoUrl);
      }
    }
    for (const link of project.repoLinks ?? []) {
      const slug = link.url.split("/").filter(Boolean).pop() ?? link.label;
      if (!PRIVATE_REPO_PATTERN.test(slug)) {
        pushRepo(slug, link.url);
      }
    }
  }

  return items.slice(0, MAX_GITHUB_REPOS);
}

/**
 * Fetches Hluf's five most recently updated public GitHub repositories on the server
 * with 1-hour revalidation. Falls back quietly to static repository links on error.
 */
export async function getRecentGitHubRepos(): Promise<GitHubReposResult> {
  const username = getGitHubUsername();
  if (!username) {
    return { repos: getStaticFallbackRepos(), source: "fallback" };
  }

  const token = process.env.GITHUB_TOKEN?.trim();
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "hluf-portfolio",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=30&type=owner`,
      {
        headers,
        next: { revalidate: GITHUB_REVALIDATE_SECONDS },
        signal: AbortSignal.timeout(GITHUB_TIMEOUT_MS),
      },
    );

    if (!response.ok) {
      return { repos: getStaticFallbackRepos(), source: "fallback" };
    }

    const json: unknown = await response.json();
    const parsed = githubReposSchema.safeParse(json);
    if (!parsed.success) {
      return { repos: getStaticFallbackRepos(), source: "fallback" };
    }

    const filtered = parsed.data
      .filter((repo) => !repo.private && !repo.fork)
      .filter((repo) => !PRIVATE_REPO_PATTERN.test(repo.name))
      .sort(
        (a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime(),
      )
      .slice(0, MAX_GITHUB_REPOS)
      .map((repo) => ({
        id: String(repo.id),
        name: repo.name,
        url: repo.html_url,
        language: repo.language,
        updatedAt: repo.updated_at,
      }));

    if (filtered.length === 0) {
      return { repos: getStaticFallbackRepos(), source: "fallback" };
    }

    return { repos: filtered, source: "github" };
  } catch {
    return { repos: getStaticFallbackRepos(), source: "fallback" };
  }
}
