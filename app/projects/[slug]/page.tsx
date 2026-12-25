import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { SubpageHeader } from "@/components/layout/subpage-header";
import { mdxComponents } from "@/components/projects/mdx-components";
import { Footer } from "@/components/sections/footer";
import { ProjectCover } from "@/components/sections/project-cover";
import { profile, projects } from "@/data";
import { getProjectMdx } from "@/lib/mdx";
import { getAdjacentProjects } from "@/lib/projects";
import { resolveOptional } from "@/lib/utils";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: `Project not found — ${profile.fullName}`,
    };
  }

  return {
    title: `${project.title} — ${profile.fullName}`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const mdx = await getProjectMdx(project.slug);
  const { previous, next } = getAdjacentProjects(projects, project.slug);

  const repoUrl = resolveOptional(project.repoUrl);
  const demoUrl =
    resolveOptional(project.demoUrl) ?? resolveOptional(mdx?.frontmatter.demoUrl);
  const coverImage =
    resolveOptional(project.coverImage) ?? resolveOptional(mdx?.frontmatter.coverImage);
  const repoLinks = project.repoLinks ?? [];

  const detailMeta = [
    { label: "Type", value: project.type },
    { label: "Stack", value: project.stack.join(", ") },
    ...(mdx
      ? [
          { label: "Role", value: resolveOptional(mdx.frontmatter.role) },
          { label: "Date", value: resolveOptional(mdx.frontmatter.date) },
          { label: "Status", value: resolveOptional(mdx.frontmatter.status) },
        ]
      : []),
  ].filter((entry): entry is { label: string; value: string } => Boolean(entry.value));

  return (
    <div className="min-h-screen">
      <SubpageHeader
        name={profile.name}
        monogram={profile.monogram}
        active="projects"
      />

      <main
        id="main-content"
        className="mx-auto flex w-full max-w-[780px] flex-col gap-10 px-5 pt-12 pb-16 sm:px-8 sm:pt-16"
      >
        <div>
          <Link
            href="/projects"
            className="rounded-control font-sans text-[0.9375rem] text-aqua underline decoration-reed underline-offset-4 transition-colors hover:decoration-aqua focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua motion-reduce:transition-none"
          >
            All projects
          </Link>
        </div>

        <article className="flex flex-col gap-8">
          <header className="flex flex-col gap-4">
            <h1 className="font-sans text-[clamp(2.25rem,4vw,3rem)] leading-tight font-bold tracking-[-0.02em] text-sand">
              {project.title}
            </h1>
            <p className="max-w-[65ch] font-serif text-[1.1875rem] leading-[1.6] text-sand">
              {project.summary}
            </p>
          </header>

          <ProjectCover
            title={project.title}
            coverImage={coverImage}
            sizes="(max-width: 780px) 100vw, 716px"
          />

          <dl className="border-t border-reed">
            {detailMeta.map((entry) => (
              <div
                key={entry.label}
                className="grid grid-cols-1 gap-1 border-b border-reed py-3 sm:grid-cols-[120px_1fr] sm:gap-6"
              >
                <dt className="font-sans text-[0.9375rem] font-medium text-mist">
                  {entry.label}
                </dt>
                <dd className="font-serif text-[1.0625rem] leading-relaxed text-sand">
                  {entry.value}
                </dd>
              </div>
            ))}
          </dl>

          {repoUrl || demoUrl || repoLinks.length > 0 ? (
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {repoUrl ? (
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="rounded-control font-sans text-[0.9375rem] font-medium text-aqua underline decoration-reed underline-offset-4 transition-colors hover:decoration-aqua focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua motion-reduce:transition-none"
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
                  className="rounded-control font-sans text-[0.9375rem] font-medium text-aqua underline decoration-reed underline-offset-4 transition-colors hover:decoration-aqua focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua motion-reduce:transition-none"
                >
                  {link.label}
                </a>
              ))}
              {demoUrl ? (
                <a
                  href={demoUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="rounded-control font-sans text-[0.9375rem] font-medium text-aqua underline decoration-reed underline-offset-4 transition-colors hover:decoration-aqua focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua motion-reduce:transition-none"
                >
                  Live demo
                </a>
              ) : null}
            </div>
          ) : null}

          {mdx ? (
            <div className="border-t border-reed pt-4">
              <MDXRemote source={mdx.content} components={mdxComponents} />
            </div>
          ) : null}
        </article>

        <nav
          aria-label="Project navigation"
          className="grid grid-cols-1 gap-6 border-t border-reed pt-8 sm:grid-cols-2"
        >
          <div>
            {previous ? (
              <div className="flex flex-col gap-1">
                <span className="font-sans text-[0.9375rem] text-mist">
                  Previous project
                </span>
                <Link
                  href={`/projects/${previous.slug}`}
                  className="inline-block rounded-control font-sans text-[1.0625rem] font-medium text-aqua underline decoration-reed underline-offset-4 transition-colors hover:decoration-aqua focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua motion-reduce:transition-none"
                >
                  {previous.title}
                </Link>
              </div>
            ) : null}
          </div>

          <div className="sm:text-right">
            {next ? (
              <div className="flex flex-col gap-1 sm:items-end">
                <span className="font-sans text-[0.9375rem] text-mist">
                  Next project
                </span>
                <Link
                  href={`/projects/${next.slug}`}
                  className="inline-block rounded-control font-sans text-[1.0625rem] font-medium text-aqua underline decoration-reed underline-offset-4 transition-colors hover:decoration-aqua focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua motion-reduce:transition-none"
                >
                  {next.title}
                </Link>
              </div>
            ) : null}
          </div>
        </nav>

        <Footer note={profile.footerNote} name={profile.name} />
      </main>
    </div>
  );
}
