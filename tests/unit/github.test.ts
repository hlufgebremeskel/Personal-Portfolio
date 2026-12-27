import { afterEach, describe, expect, it, vi } from "vitest";
import { getRecentGitHubRepos } from "@/lib/github";

describe("getRecentGitHubRepos", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("filters private repos, forks, and fremnatos repos and keeps the top 5 sorted", async () => {
    const mockRepos = [
      {
        id: 1,
        name: "fremnatos-backend",
        html_url: "https://github.com/hlufgebremeskel/fremnatos-backend",
        description: null,
        language: "TypeScript",
        updated_at: "2026-12-20T10:00:00Z",
        fork: false,
        private: false,
      },
      {
        id: 2,
        name: "forked-lib",
        html_url: "https://github.com/hlufgebremeskel/forked-lib",
        description: null,
        language: "JavaScript",
        updated_at: "2026-12-19T10:00:00Z",
        fork: true,
        private: false,
      },
      {
        id: 3,
        name: "secret-repo",
        html_url: "https://github.com/hlufgebremeskel/secret-repo",
        description: null,
        language: "Python",
        updated_at: "2026-12-18T10:00:00Z",
        fork: false,
        private: true,
      },
      ...[4, 5, 6, 7, 8, 9].map((id) => ({
        id,
        name: `repo-${id}`,
        html_url: `https://github.com/hlufgebremeskel/repo-${id}`,
        description: null,
        language: "TypeScript",
        updated_at: `2026-12-1${id - 4}T10:00:00Z`,
        fork: false,
        private: false,
      })),
    ];

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify(mockRepos), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
      ),
    );

    const result = await getRecentGitHubRepos();
    expect(result.source).toBe("github");
    expect(result.repos).toHaveLength(5);
    expect(result.repos.map((repo) => repo.name)).toEqual([
      "repo-9",
      "repo-8",
      "repo-7",
      "repo-6",
      "repo-5",
    ]);
  });

  it("falls back quietly without private repos when GitHub returns an error", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response("rate limited", { status: 403 })),
    );

    const result = await getRecentGitHubRepos();
    expect(result.source).toBe("fallback");
    expect(result.repos.length).toBeGreaterThan(0);
    expect(result.repos.every((repo) => !/frem[ia]?natos/i.test(repo.name))).toBe(true);
  });

  it("falls back quietly when fetch throws", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("network offline")));

    const result = await getRecentGitHubRepos();
    expect(result.source).toBe("fallback");
    expect(result.repos.some((repo) => repo.name === "blog-project")).toBe(true);
  });
});
