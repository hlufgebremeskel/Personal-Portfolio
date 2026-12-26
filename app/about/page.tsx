import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/layout/site-shell";
import {
  ThePath,
  type ResolvedEducationItem,
  type ResolvedExperienceItem,
  type ResolvedPlannedMilestone,
} from "@/components/path/the-path";
import { SkillsSection } from "@/components/sections/skills";
import { education, experiences, plannedMilestone, profile, skills } from "@/data";
import { buildPageMetadata } from "@/lib/seo";
import { filterPresent, isPresent, resolveOptional } from "@/lib/utils";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description: `Education, experience, skills, and direction for ${profile.name}.`,
  pathname: "/about",
});

export default function AboutPage() {
  const visibleGlance = profile.atAGlance.filter((item) => isPresent(item.value));

  const resolvedEducation: ResolvedEducationItem[] = education.map((item) => ({
    id: item.id,
    institution: item.institution,
    program: item.program,
    location: item.location,
    start: resolveOptional(item.start),
    end: resolveOptional(item.end),
    cgpa: resolveOptional(item.cgpa),
    recentCourses: item.recentCourses ? [...item.recentCourses] : undefined,
    earlierCourses: item.earlierCourses ? [...item.earlierCourses] : undefined,
    highlights: [...item.highlights],
    finalYearProject: resolveOptional(item.finalYearProject),
    entranceExam: item.entranceExam
      ? {
          label: item.entranceExam.label,
          score: item.entranceExam.score,
          maxScore: resolveOptional(item.entranceExam.maxScore),
        }
      : undefined,
  }));

  const resolvedExperiences: ResolvedExperienceItem[] = experiences.map((item) => ({
    id: item.id,
    org: item.org,
    role: item.role,
    location: item.location,
    start: resolveOptional(item.start),
    end: resolveOptional(item.end),
    bullets: filterPresent(item.bullets),
    stack: [...item.stack],
    links: item.links.map((link) => ({ ...link })),
  }));

  const resolvedPlanned: ResolvedPlannedMilestone = {
    id: plannedMilestone.id,
    title: plannedMilestone.title,
    location: plannedMilestone.location,
    summary: plannedMilestone.summary,
    start: resolveOptional(plannedMilestone.start),
    end: resolveOptional(plannedMilestone.end),
  };

  return (
    <SiteShell>
      <div className="mx-auto flex w-full max-w-[1040px] flex-col gap-20 px-5 pt-16 pb-20 sm:px-8 lg:pt-20 lg:pb-24">
        {/* Intro */}
        <section className="flex flex-col gap-6 border-b border-reed pb-14">
          <span className="font-mono text-xs text-mist">About</span>
          <h1 className="max-w-4xl font-display text-[clamp(2.5rem,5.5vw,4.25rem)] leading-[1.02] font-bold tracking-[-0.035em] text-sand uppercase">
            Software engineering{" "}
            <span className="text-tone-muted">and path toward AI.</span>
          </h1>
          <p className="max-w-[65ch] font-sans text-[1.0625rem] leading-[1.75] text-mist">
            {profile.bio}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/resume"
              className="inline-flex h-10 items-center justify-center rounded-control border border-aqua bg-aqua px-5 font-display text-[0.9375rem] font-medium text-accent-ink transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
            >
              View resume
            </Link>
            <Link
              href="/projects"
              className="inline-flex h-10 items-center justify-center rounded-control border border-reed bg-pool px-5 font-display text-[0.9375rem] font-medium text-sand transition-colors hover:border-reed-strong hover:bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
            >
              Browse projects
            </Link>
          </div>
        </section>

        {/* At a glance */}
        <section aria-labelledby="glance-heading" className="flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs text-mist">01</span>
            <h2
              id="glance-heading"
              className="font-display text-[clamp(1.75rem,3vw,2.25rem)] leading-tight font-semibold tracking-[-0.025em] text-sand"
            >
              At a glance
            </h2>
          </div>

          <dl className="border-t border-reed">
            {visibleGlance.map((item) => {
              const href = resolveOptional(item.href);
              return (
                <div
                  key={item.id}
                  className="grid grid-cols-1 gap-1 border-b border-reed py-4 sm:grid-cols-[180px_1fr] sm:gap-6"
                >
                  <dt className="font-mono text-xs font-medium tracking-[0.04em] text-mist sm:pt-1">
                    {item.label}
                  </dt>
                  <dd className="font-sans text-[1rem] leading-relaxed text-sand">
                    {href ? (
                      <a
                        href={href}
                        className="text-sand underline decoration-reed-strong underline-offset-4 transition-colors hover:decoration-aqua"
                      >
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              );
            })}
          </dl>
        </section>

        {/* Education and experience (scroll-drawn Path) */}
        <section aria-labelledby="path-heading" className="flex flex-col gap-8">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs text-mist">02</span>
            <h2
              id="path-heading"
              className="font-display text-[clamp(1.75rem,3vw,2.25rem)] leading-tight font-semibold tracking-[-0.025em] text-sand"
            >
              Education and experience
            </h2>
          </div>

          <ThePath
            education={resolvedEducation}
            experiences={resolvedExperiences}
            planned={resolvedPlanned}
          />
        </section>

        {/* Skills bento */}
        <SkillsSection skills={skills} />

        {/* Languages */}
        <section
          aria-labelledby="languages-heading"
          className="flex flex-col gap-5 border-t border-reed pt-12"
        >
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs text-mist">04</span>
            <h2
              id="languages-heading"
              className="font-display text-[clamp(1.75rem,3vw,2.25rem)] leading-tight font-semibold tracking-[-0.025em] text-sand"
            >
              Languages
            </h2>
          </div>

          <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-3">
            {profile.languages.map((language) => {
              const level = resolveOptional(language.level);
              return (
                <li
                  key={language.name}
                  className="flex flex-col gap-1 rounded-card border border-reed bg-pool p-5"
                >
                  <span className="font-display text-lg font-semibold text-sand">
                    {language.name}
                  </span>
                  {level ? (
                    <span className="font-sans text-sm text-mist">{level}</span>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </SiteShell>
  );
}
