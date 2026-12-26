import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { SiteShell } from "@/components/layout/site-shell";
import { mdxComponents } from "@/components/projects/mdx-components";
import { ProjectCover } from "@/components/sections/project-cover";
import { profile, projects } from "@/data";
import { getProjectMdx } from "@/lib/mdx";
import { getAdjacentProjects } from "@/lib/projects";
import { buildPageMetadata } from "@/lib/seo";
import { resolveOptional } from "@/lib/utils";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projects
    .filter((project) => project.caseStudyAllowed)
    .map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return buildPageMetadata({
      title: "Project not found",
      description: profile.intro,
      pathname: `/projects/${slug}`,
    });
  }

  return buildPageMetadata({
    title: project.title,
    description: project.summary,
    pathname: `/projects/${project.slug}`,
  });
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project || !project.caseStudyAllowed) {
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
    <SiteShell>
      <div className="mx-auto flex w-full max-w-[880px] flex-col gap-12 px-5 pt-14 pb-20 sm:px-8 lg:pt-16 lg:pb-24">
        <div>
          <Link
            href="/projects"
            className="rounded-control font-mono text-xs text-mist underline decoration-reed underline-offset-4 transition-colors hover:text-sand hover:decoration-aqua focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
          >
            All projects
          </Link>
        </div>

        <article className="flex flex-col gap-10">
          <header className="flex flex-col gap-4">
            <span className="font-mono text-xs text-mist">{project.type}</span>
            <h1 className="font-display text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.05] font-bold tracking-[-0.035em] text-sand">
              {project.title}
            </h1>
            <p className="max-w-[65ch] font-sans text-[1.125rem] leading-[1.65] text-mist">
              {project.summary}
            </p>
          </header>

          <ProjectCover
            title={project.title}
            slug={project.slug}
            coverImage={coverImage}
            sizes="(max-width: 880px) 100vw, 816px"
          />

          <dl className="overflow-hidden rounded-card border border-reed bg-pool">
            {detailMeta.map((entry) => (
              <div
                key={entry.label}
                className="grid grid-cols-1 gap-1 border-b border-reed px-5 py-4 last:border-b-0 sm:grid-cols-[140px_1fr] sm:gap-6"
              >
                <dt className="font-mono text-xs font-medium text-mist sm:pt-1">
                  {entry.label}
                </dt>
                <dd className="font-sans text-[0.9375rem] leading-relaxed text-sand">
                  {entry.value}
                </dd>
              </div>
            ))}
          </dl>

          {repoUrl || demoUrl || repoLinks.length > 0 ? (
            <div className="flex flex-wrap gap-3">
              {repoUrl ? (
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex h-10 items-center justify-center rounded-control border border-aqua bg-aqua px-5 font-display text-[0.9375rem] font-medium text-accent-ink transition-opacity hover:opacity-85"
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
                  className="inline-flex h-10 items-center justify-center rounded-control border border-reed bg-pool px-5 font-display text-[0.9375rem] font-medium text-sand transition-colors hover:border-reed-strong hover:bg-elevated"
                >
                  {link.label}
                </a>
              ))}
              {demoUrl ? (
                <a
                  href={demoUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex h-10 items-center justify-center rounded-control border border-reed bg-pool px-5 font-display text-[0.9375rem] font-medium text-sand transition-colors hover:border-reed-strong hover:bg-elevated"
                >
                  Live demo
                </a>
              ) : null}
            </div>
          ) : null}

          {mdx ? (
            <div className="border-t border-reed pt-6">
              <MDXRemote source={mdx.content} components={mdxComponents} />
            </div>
          ) : null}
        </article>

        <nav
          aria-label="Project navigation"
          className="grid grid-cols-1 gap-4 border-t border-reed pt-10 sm:grid-cols-2"
        >
          <div>
            {previous ? (
              <Link
                href={`/projects/${previous.slug}`}
                className="flex flex-col gap-1 rounded-card border border-reed bg-pool p-5 transition-colors hover:border-reed-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
              >
                <span className="font-mono text-xs text-mist">Previous project</span>
                <span className="font-display text-lg font-semibold text-sand">
                  {previous.title}
                </span>
              </Link>
            ) : null}
          </div>

          <div>
            {next ? (
              <Link
                href={`/projects/${next.slug}`}
                className="flex flex-col gap-1 rounded-card border border-reed bg-pool p-5 text-left transition-colors hover:border-reed-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua sm:items-end sm:text-right"
              >
                <span className="font-mono text-xs text-mist">Next project</span>
                <span className="font-display text-lg font-semibold text-sand">
                  {next.title}
                </span>
              </Link>
            ) : null}
          </div>
        </nav>
      </div>
    </SiteShell>
  );
}
