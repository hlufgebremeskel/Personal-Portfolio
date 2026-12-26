import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/site-shell";
import { GitHubRepos } from "@/components/projects/github-repos";
import { ProjectsBrowser } from "@/components/projects/projects-browser";
import { profile, projects } from "@/data";
import { getRecentGitHubRepos } from "@/lib/github";
import { getOrderedProjects, resolveProject } from "@/lib/projects";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Projects",
  description: `Full list of projects by ${profile.name}, including team, full-stack, and frontend work.`,
  pathname: "/projects",
});

export default async function ProjectsPage() {
  const orderedProjects = getOrderedProjects(projects).map(resolveProject);
  const githubData = await getRecentGitHubRepos();

  return (
    <SiteShell>
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-16 px-5 pt-16 pb-20 sm:px-8 lg:pt-20 lg:pb-24">
        <div className="flex flex-col gap-4 border-b border-reed pb-10">
          <span className="font-mono text-xs text-mist">Archive</span>
          <h1 className="font-display text-[clamp(2.5rem,5.5vw,4.25rem)] leading-[1.02] font-bold tracking-[-0.035em] text-sand uppercase">
            All <span className="text-tone-muted">projects.</span>
          </h1>
          <p className="max-w-[60ch] font-sans text-[1.0625rem] leading-[1.7] text-mist">
            Team, full-stack, and frontend applications built with React, NestJS,
            Node.js, and PostgreSQL, with featured work listed first.
          </p>
        </div>

        <ProjectsBrowser projects={orderedProjects} />

        <GitHubRepos repos={githubData.repos} source={githubData.source} />
      </div>
    </SiteShell>
  );
}
