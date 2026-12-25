import Link from "next/link";
import type { Project } from "@/data";
import { resolveOptional } from "@/lib/utils";
import { ProjectCover } from "./project-cover";

interface ProjectsSectionProps {
  projects: ReadonlyArray<Project>;
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const featured = projects.filter((project) => project.featured);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-16 lg:scroll-mt-12"
    >
      <h2
        id="projects-heading"
        className="mb-6 font-sans text-[1.75rem] leading-[1.2] font-semibold tracking-[-0.015em] text-sand"
      >
        Projects
      </h2>

      <ul className="m-0 list-none border-t border-reed p-0">
        {featured.map((project) => {
          const repoUrl = resolveOptional(project.repoUrl);
          const demoUrl = resolveOptional(project.demoUrl);
          const repoLinks = project.repoLinks ?? [];
          const hasLinks = Boolean(repoUrl || demoUrl || repoLinks.length > 0);

          return (
            <li
              key={project.slug}
              className="grid grid-cols-1 gap-5 border-b border-reed py-7 sm:grid-cols-[192px_1fr] sm:items-start sm:gap-6"
            >
              <ProjectCover title={project.title} coverImage={project.coverImage} />

              <div className="flex min-w-0 flex-col gap-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-sans text-[1.1875rem] leading-snug font-semibold text-sand">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="rounded-control transition-colors hover:text-aqua focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua motion-reduce:transition-none"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <span className="font-sans text-[0.9375rem] text-mist">
                    {project.type}
                  </span>
                </div>

                <p className="max-w-[65ch] font-serif text-[1.0625rem] leading-relaxed text-sand">
                  {project.summary}
                </p>

                <p className="font-sans text-[0.9375rem] leading-relaxed text-mist">
                  {project.stack.join(", ")}
                </p>

                {hasLinks ? (
                  <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
                    {repoUrl ? (
                      <a
                        href={repoUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="font-sans text-[0.9375rem] text-aqua underline decoration-reed underline-offset-4 transition-colors hover:decoration-aqua motion-reduce:transition-none"
                      >
                        Repository
                      </a>
                    ) : null}
                    {repoLinks.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="font-sans text-[0.9375rem] text-aqua underline decoration-reed underline-offset-4 transition-colors hover:decoration-aqua motion-reduce:transition-none"
                      >
                        {link.label}
                      </a>
                    ))}
                    {demoUrl ? (
                      <a
                        href={demoUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="font-sans text-[0.9375rem] text-aqua underline decoration-reed underline-offset-4 transition-colors hover:decoration-aqua motion-reduce:transition-none"
                      >
                        Live demo
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>

      <div className="pt-6">
        <Link
          href="/projects"
          className="inline-block font-sans text-[0.9375rem] font-medium text-aqua underline decoration-reed underline-offset-4 transition-colors hover:decoration-aqua motion-reduce:transition-none"
        >
          View all projects
        </Link>
      </div>
    </section>
  );
}
