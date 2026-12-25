import type { Metadata } from "next";
import { SubpageHeader } from "@/components/layout/subpage-header";
import { ProjectsBrowser } from "@/components/projects/projects-browser";
import { Footer } from "@/components/sections/footer";
import { profile, projects } from "@/data";
import { getOrderedProjects, resolveProject } from "@/lib/projects";

export const metadata: Metadata = {
  title: `Projects — ${profile.fullName}`,
  description: `Full list of projects by ${profile.name}, including team, full-stack, and frontend work.`,
};

export default function ProjectsPage() {
  const orderedProjects = getOrderedProjects(projects).map(resolveProject);

  return (
    <div className="min-h-screen">
      <SubpageHeader
        name={profile.name}
        monogram={profile.monogram}
        active="projects"
      />

      <main
        id="main-content"
        className="mx-auto flex w-full max-w-[960px] flex-col gap-12 px-5 pt-12 pb-16 sm:px-8 sm:pt-16"
      >
        <div className="flex flex-col gap-3">
          <h1 className="font-sans text-[clamp(2.25rem,4vw,3rem)] leading-tight font-bold tracking-[-0.02em] text-sand">
            Projects
          </h1>
          <p className="max-w-[65ch] font-serif text-[1.125rem] leading-[1.65] text-mist">
            Team, full-stack, and frontend work, with featured projects listed first.
          </p>
        </div>

        <ProjectsBrowser projects={orderedProjects} />

        <Footer note={profile.footerNote} name={profile.name} />
      </main>
    </div>
  );
}
