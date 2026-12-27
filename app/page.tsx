import { ArrowUpRight, Asterisk } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CrosshairGrid } from "@/components/layout/crosshair-grid";
import { SiteShell } from "@/components/layout/site-shell";
import { ProjectCover } from "@/components/sections/project-cover";
import { iconBySkill } from "@/components/sections/skills";
import { education, profile, projects } from "@/data";
import { getOrderedProjects } from "@/lib/projects";
import { buildPageMetadata, buildPersonJsonLd } from "@/lib/seo";
import { resolveOptional } from "@/lib/utils";

export const metadata: Metadata = buildPageMetadata({
  description: profile.intro,
  pathname: "/",
});

const CORE_STACK = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "NestJS (microservices)",
  "PostgreSQL",
  "Python",
  "Git",
] as const;

export default function HomePage() {
  const year = new Date().getFullYear();
  const personJsonLd = JSON.stringify(buildPersonJsonLd()).replace(/</g, "\\u003c");
  const orderedProjects = getOrderedProjects(projects);
  const featuredProjects = orderedProjects.filter((project) => project.featured);
  const spotlightProject = featuredProjects.find((project) => project.caseStudyAllowed);
  const university = education.find((item) => item.id === "mekelle-university");
  const firstName = profile.name.split(" ")[0] ?? profile.name;
  const cgpaValue = (resolveOptional(university?.cgpa) ?? "3.97/4.00").split("/")[0];

  const stats = [
    {
      label: "CGPA",
      value: cgpaValue ?? "3.97",
      detail: "Current standing out of 4.00 at Mekelle University.",
    },
    {
      label: "Projects",
      value: String(projects.length).padStart(2, "0"),
      detail: "Team, full-stack, and frontend web applications.",
    },
    {
      label: "Expected graduation",
      value: "2027",
      detail: "BSc in Software Engineering, June 2027.",
    },
    {
      label: "Languages",
      value: String(profile.languages.length).padStart(2, "0"),
      detail: profile.languages.map((lang) => lang.name).join(", ") + ".",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: personJsonLd }}
      />
      <SiteShell>
        {/* Reference-inspired architectural hero (no portrait photo) */}
        <section className="relative overflow-hidden border-b border-header-line bg-hero-bg text-hero-fg">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <CrosshairGrid variant="hero" />
          </div>

          {/* Oversized ghosted display watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-6 flex justify-center overflow-hidden select-none sm:top-2"
          >
            <span
              className="font-display text-[clamp(7rem,26vw,21rem)] leading-[0.82] font-extrabold tracking-[-0.05em] whitespace-nowrap uppercase"
              style={{ color: "var(--hero-ghost)" }}
            >
              {firstName}
            </span>
          </div>

          <div className="relative mx-auto flex min-h-[min(82vh,760px)] w-full max-w-[1280px] flex-col justify-between gap-12 px-5 pt-16 pb-10 sm:px-8 sm:pt-20 sm:pb-12">
            {/* Middle row: descriptor left + floating project preview card right */}
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_240px] lg:pt-12">
              <div className="flex flex-col gap-5">
                <p className="max-w-[38ch] font-mono text-xs leading-relaxed tracking-[0.06em] text-hero-muted uppercase">
                  {profile.intro}
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/projects"
                    prefetch={false}
                    className="inline-flex h-10 items-center justify-center rounded-control border border-hero-fg bg-hero-fg px-5 font-display text-[0.875rem] font-semibold text-hero-bg transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hero-fg"
                  >
                    Explore projects
                  </Link>
                  <Link
                    href="/resume"
                    prefetch={false}
                    className="inline-flex h-10 items-center justify-center rounded-control border border-header-line bg-transparent px-5 font-display text-[0.875rem] font-medium text-hero-fg transition-colors hover:border-hero-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hero-fg"
                  >
                    View resume
                  </Link>
                </div>
              </div>

              {spotlightProject ? (
                <Link
                  href={`/projects/${spotlightProject.slug}`}
                  prefetch={false}
                  className="group flex w-full max-w-[260px] flex-col overflow-hidden rounded-card border border-preview-card-border bg-preview-card-bg p-2.5 text-preview-card-fg transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hero-fg lg:justify-self-end"
                >
                  <ProjectCover
                    title={spotlightProject.title}
                    slug={spotlightProject.slug}
                    coverImage={spotlightProject.coverImage}
                    className="rounded-control"
                    sizes="240px"
                  />
                  <div className="flex items-center justify-between gap-2 px-1 pt-2.5 pb-1 font-mono text-[0.6875rem]">
                    <span className="inline-flex items-center gap-1 font-semibold uppercase">
                      <Asterisk
                        className="h-3.5 w-3.5 shrink-0 text-aqua"
                        aria-hidden="true"
                      />
                      <span className="truncate">{spotlightProject.title}</span>
                    </span>
                    <span className="shrink-0 opacity-85">
                      /{spotlightProject.type}
                    </span>
                  </div>
                </Link>
              ) : null}
            </div>

            {/* Bottom row: monumental display name left + compact Let's Talk card right */}
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-sm font-medium text-hero-muted">
                  ©{year}
                </span>
                <h1 className="font-display text-[clamp(2.75rem,8vw,6.25rem)] leading-[0.92] font-extrabold tracking-[-0.04em] text-hero-fg uppercase">
                  {profile.name}
                </h1>
                <p className="font-sans text-[1rem] font-medium text-hero-muted">
                  {profile.role}
                </p>
              </div>

              <Link
                href="/contact"
                prefetch={false}
                className="group flex w-full max-w-[300px] items-center gap-3.5 rounded-card bg-cta-card-bg p-3.5 text-cta-card-fg transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hero-fg"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-control border border-reed font-display text-sm font-bold tracking-[-0.02em]"
                >
                  {profile.monogram}
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="font-mono text-[0.6875rem] text-cta-card-muted">
                    Let&apos;s talk
                  </span>
                  <span className="truncate font-display text-sm font-bold">
                    {profile.name}
                  </span>
                  <span className="truncate font-sans text-xs text-cta-card-muted">
                    {profile.location}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-cta-card-arrow-bg text-cta-card-arrow-fg transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* Impact & real academic/project stats (inspired by reference image 2) */}
        <section
          aria-labelledby="impact-heading"
          className="mx-auto w-full max-w-[1280px] px-5 py-20 sm:px-8 lg:py-24"
        >
          <div className="mb-12 flex flex-col gap-4">
            <div className="inline-flex w-fit items-center gap-2 rounded-control border border-reed bg-pool px-3 py-1.5 font-mono text-[0.6875rem] tracking-[0.06em] text-mist uppercase">
              <Asterisk className="h-3.5 w-3.5 text-aqua" aria-hidden="true" />
              <span>Software engineering and AI</span>
            </div>
            <h2
              id="impact-heading"
              className="max-w-4xl font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.06] font-bold tracking-[-0.03em] text-sand uppercase"
            >
              Building for the web{" "}
              <span className="text-tone-muted">
                while preparing for machine learning.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col justify-between gap-8 rounded-card border border-reed bg-pool p-6"
              >
                <span className="inline-flex items-center gap-2 font-mono text-[0.6875rem] font-medium tracking-[0.06em] text-mist uppercase">
                  <Asterisk className="h-3.5 w-3.5 text-aqua" aria-hidden="true" />
                  <span>{stat.label}</span>
                </span>
                <div className="flex flex-col gap-2">
                  <p className="font-display text-[clamp(2.5rem,4vw,3.25rem)] leading-none font-bold tracking-[-0.04em] text-sand">
                    {stat.value}
                  </p>
                  <p className="font-sans text-[0.875rem] leading-relaxed text-mist">
                    {stat.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Dual-tone Selected Projects showcase */}
        <section
          aria-labelledby="selected-work-heading"
          className="border-t border-reed"
        >
          <div className="mx-auto w-full max-w-[1280px] px-5 py-20 sm:px-8 lg:py-24">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <div className="flex flex-col gap-3">
                <div className="inline-flex w-fit items-center gap-2 font-mono text-[0.6875rem] tracking-[0.06em] text-mist uppercase">
                  <Asterisk className="h-3.5 w-3.5 text-aqua" aria-hidden="true" />
                  <span>Portfolio</span>
                </div>
                <h2
                  id="selected-work-heading"
                  className="font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-none font-bold tracking-[-0.035em] text-sand uppercase"
                >
                  Selected <span className="text-tone-muted">projects.</span>
                </h2>
              </div>

              <Link
                href="/projects"
                prefetch={false}
                className="group inline-flex h-10 items-center gap-2 rounded-control border border-reed bg-pool px-4 font-mono text-xs font-medium tracking-[0.04em] text-sand uppercase transition-colors hover:border-aqua hover:text-aqua"
              >
                <span>View all ({String(projects.length).padStart(2, "0")})</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {featuredProjects.map((project, index) => {
                const repoUrl = resolveOptional(project.repoUrl);
                const demoUrl = resolveOptional(project.demoUrl);
                const repoLinks = project.repoLinks ?? [];

                return (
                  <article
                    key={project.slug}
                    className="group flex flex-col overflow-hidden rounded-card border border-reed bg-pool transition-colors hover:border-reed-strong motion-reduce:transition-none"
                  >
                    {project.caseStudyAllowed ? (
                      <Link
                        href={`/projects/${project.slug}`}
                        prefetch={false}
                        tabIndex={-1}
                        aria-hidden="true"
                        className="block p-4 pb-0"
                      >
                        <ProjectCover
                          title={project.title}
                          slug={project.slug}
                          index={index}
                          coverImage={project.coverImage}
                          className="rounded-control"
                        />
                      </Link>
                    ) : (
                      <div className="p-4 pb-0">
                        <ProjectCover
                          title={project.title}
                          slug={project.slug}
                          index={index}
                          coverImage={project.coverImage}
                          className="rounded-control"
                        />
                      </div>
                    )}

                    <div className="flex flex-1 flex-col gap-3 p-6">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-display text-[1.375rem] leading-snug font-bold tracking-[-0.02em] text-sand">
                          {project.caseStudyAllowed ? (
                            <Link
                              href={`/projects/${project.slug}`}
                              prefetch={false}
                              className="rounded-control transition-colors hover:text-aqua focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
                            >
                              {project.title}
                            </Link>
                          ) : (
                            project.title
                          )}
                        </h3>
                        <span className="shrink-0 font-mono text-xs text-aqua">
                          /{project.type}
                        </span>
                      </div>

                      <p className="flex-1 font-sans text-[0.9375rem] leading-relaxed text-mist">
                        {project.summary}
                      </p>

                      <p className="font-mono text-xs text-mist">
                        {project.stack.join(" / ")}
                      </p>

                      <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-reed pt-4">
                        {project.caseStudyAllowed ? (
                          <Link
                            href={`/projects/${project.slug}`}
                            prefetch={false}
                            className="font-mono text-xs font-medium text-sand uppercase underline decoration-reed-strong underline-offset-4 transition-colors hover:text-aqua hover:decoration-aqua"
                          >
                            Details
                          </Link>
                        ) : (
                          <span className="font-mono text-xs text-mist uppercase">
                            Private project
                          </span>
                        )}
                        {repoUrl ? (
                          <a
                            href={repoUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="font-mono text-xs text-mist uppercase underline decoration-reed underline-offset-4 transition-colors hover:text-aqua hover:decoration-aqua"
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
                            className="font-mono text-xs text-mist uppercase underline decoration-reed underline-offset-4 transition-colors hover:text-aqua hover:decoration-aqua"
                          >
                            {link.label}
                          </a>
                        ))}
                        {demoUrl ? (
                          <a
                            href={demoUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="font-mono text-xs text-mist uppercase underline decoration-reed underline-offset-4 transition-colors hover:text-aqua hover:decoration-aqua"
                          >
                            Live demo
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Core stack & bio split */}
        <section aria-labelledby="focus-heading" className="border-t border-reed">
          <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-24">
            <div className="flex flex-col gap-5">
              <div className="inline-flex w-fit items-center gap-2 font-mono text-[0.6875rem] tracking-[0.06em] text-mist uppercase">
                <Asterisk className="h-3.5 w-3.5 text-aqua" aria-hidden="true" />
                <span>About</span>
              </div>
              <h2
                id="focus-heading"
                className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] leading-[1.1] font-bold tracking-[-0.03em] text-sand uppercase"
              >
                Core stack <span className="text-tone-muted">and direction.</span>
              </h2>
              <p className="max-w-[54ch] font-sans text-[1rem] leading-[1.75] text-mist">
                {profile.bio}
              </p>
              <div className="pt-1">
                <Link
                  href="/about"
                  prefetch={false}
                  className="inline-flex items-center gap-2 rounded-control font-mono text-xs font-medium tracking-[0.04em] text-sand uppercase underline decoration-aqua underline-offset-4 transition-colors hover:text-aqua"
                >
                  <span>Read education and experience</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {CORE_STACK.map((tool) => {
                const Icon = iconBySkill[tool];
                const label = tool.replace(" (microservices)", "");
                return (
                  <div
                    key={tool}
                    className="flex flex-col items-start gap-3 rounded-card border border-reed bg-pool p-4"
                  >
                    {Icon ? (
                      <Icon className="h-5 w-5 text-aqua" aria-hidden="true" />
                    ) : null}
                    <span className="font-sans text-[0.875rem] font-medium text-sand">
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Reference-inspired Contact CTA band (centered crisp panel over vermilion/black grid) */}
        <section
          aria-labelledby="cta-heading"
          className="relative overflow-hidden border-t border-reed bg-hero-bg"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <CrosshairGrid variant="hero" />
          </div>

          <div className="relative mx-auto flex w-full max-w-[1280px] justify-center px-5 py-20 sm:px-8 lg:py-24">
            <div className="flex w-full max-w-xl flex-col items-center gap-5 rounded-card border border-reed bg-pool p-8 text-center sm:p-10">
              <div className="inline-flex items-center gap-2 font-mono text-[0.6875rem] tracking-[0.06em] text-mist uppercase">
                <Asterisk className="h-3.5 w-3.5 text-aqua" aria-hidden="true" />
                <span>Reach out</span>
              </div>
              <h2
                id="cta-heading"
                className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] font-bold tracking-[-0.03em] text-sand"
              >
                Start a conversation.
              </h2>
              <p className="max-w-[44ch] font-sans text-[0.9375rem] leading-relaxed text-mist">
                {profile.contactIntro}
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="font-mono text-sm [overflow-wrap:anywhere] text-sand underline decoration-aqua underline-offset-4 transition-colors hover:text-aqua"
              >
                {profile.email}
              </a>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <Link
                  href="/contact"
                  prefetch={false}
                  className="inline-flex h-11 items-center gap-2 rounded-control border border-aqua bg-aqua px-6 font-display text-[0.9375rem] font-semibold text-accent-ink transition-opacity hover:opacity-90"
                >
                  <span>Open contact form</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </SiteShell>
    </>
  );
}
