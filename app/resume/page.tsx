import { existsSync } from "node:fs";
import path from "node:path";
import { Download } from "lucide-react";
import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/site-shell";
import { PrintButton } from "@/components/resume/print-button";
import { education, experiences, profile, projects, skills } from "@/data";
import { getOrderedProjects } from "@/lib/projects";
import { buildPageMetadata } from "@/lib/seo";
import { filterPresent, isPresent, resolveOptional, type MaybeTodo } from "@/lib/utils";

const CV_PUBLIC_URL = "/cv/Hluf-Gebremeskel-CV.pdf";
const CV_DISK_PATH = path.join(
  process.cwd(),
  "public",
  "cv",
  "Hluf-Gebremeskel-CV.pdf",
);

export const metadata: Metadata = buildPageMetadata({
  title: "Resume",
  description: `Curriculum vitae for ${profile.fullName}, ${profile.role}.`,
  pathname: "/resume",
});

function formatDateRange(
  start: MaybeTodo<string>,
  end: MaybeTodo<string>,
): string | undefined {
  const resolvedStart = resolveOptional(start);
  const resolvedEnd = resolveOptional(end);
  if (resolvedStart && resolvedEnd) {
    return `${resolvedStart} to ${resolvedEnd}`;
  }
  return resolvedStart ?? resolvedEnd;
}

export default function ResumePage() {
  const hasCvPdf = existsSync(CV_DISK_PATH);
  const visibleGlance = profile.atAGlance.filter((item) => isPresent(item.value));
  const orderedEducation = [...education].reverse();
  const orderedProjects = getOrderedProjects(projects);

  return (
    <SiteShell>
      <div className="mx-auto flex w-full max-w-[880px] flex-col gap-12 px-5 pt-16 pb-20 sm:px-8 lg:pt-20 lg:pb-24 print:max-w-none print:gap-6 print:px-0 print:py-0">
        <header className="flex flex-col gap-6 border-b border-reed pb-10 print:gap-2 print:pb-4">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="flex flex-col gap-2 print:gap-1">
              <span className="font-mono text-xs text-mist print:hidden">
                Curriculum vitae
              </span>
              <h1 className="font-display text-[clamp(2rem,4.5vw,3rem)] leading-tight font-bold tracking-[-0.035em] text-sand print:text-[20pt]">
                {profile.fullName}
              </h1>
              <p className="font-sans text-[1.0625rem] font-medium text-sand print:text-[10.5pt]">
                {profile.role}
              </p>
              <p className="font-sans text-[0.9375rem] text-mist print:text-[9.5pt]">
                {profile.location}
              </p>
              <p className="font-mono text-[0.9375rem] print:text-[9.5pt]">
                <a
                  href={`mailto:${profile.email}`}
                  className="[overflow-wrap:anywhere] text-sand underline decoration-reed-strong underline-offset-4 transition-colors hover:decoration-aqua"
                >
                  {profile.email}
                </a>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 print:hidden">
              {hasCvPdf ? (
                <a
                  href={CV_PUBLIC_URL}
                  download
                  className="inline-flex h-10 items-center gap-2 rounded-control border border-aqua bg-aqua px-5 font-display text-[0.9375rem] font-medium text-accent-ink transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              ) : null}
              <PrintButton />
            </div>
          </div>

          <p className="max-w-[65ch] font-sans text-[1rem] leading-relaxed text-mist print:max-w-none print:text-[10pt]">
            {profile.bio}
          </p>
        </header>

        <section aria-labelledby="resume-glance" className="print-avoid-break">
          <h2
            id="resume-glance"
            className="mb-4 font-display text-[1.375rem] leading-snug font-semibold tracking-[-0.02em] text-sand print:mb-2 print:text-[12pt]"
          >
            At a glance
          </h2>
          <dl className="border-t border-reed">
            {visibleGlance.map((item) => {
              const href = resolveOptional(item.href);
              return (
                <div
                  key={item.id}
                  className="grid grid-cols-1 gap-1 border-b border-reed py-3 sm:grid-cols-[150px_1fr] sm:gap-6 print:grid-cols-[120px_1fr] print:py-1.5"
                >
                  <dt className="font-mono text-xs font-medium text-mist sm:pt-1 print:text-[9pt]">
                    {item.label}
                  </dt>
                  <dd className="font-sans text-[0.9375rem] leading-relaxed text-sand print:text-[9.5pt]">
                    {href ? (
                      <a
                        href={href}
                        className="underline decoration-reed-strong underline-offset-4 hover:decoration-aqua"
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

        <section
          aria-labelledby="resume-education"
          className="flex flex-col gap-6 print:gap-3"
        >
          <h2
            id="resume-education"
            className="border-b border-reed pb-2 font-display text-[1.375rem] leading-snug font-semibold tracking-[-0.02em] text-sand print:pb-1 print:text-[12pt]"
          >
            Education
          </h2>
          {orderedEducation.map((item) => {
            const dateRange = formatDateRange(item.start, item.end);
            const cgpa = resolveOptional(item.cgpa);
            const finalYearProject = resolveOptional(item.finalYearProject);
            const examMax = item.entranceExam
              ? resolveOptional(item.entranceExam.maxScore)
              : undefined;

            return (
              <div key={item.id} className="print-avoid-break flex flex-col gap-2">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                  <h3 className="font-display text-[1.125rem] font-semibold text-sand print:text-[10.5pt]">
                    {item.institution}
                  </h3>
                  {dateRange ? (
                    <span className="font-mono text-xs text-mist print:text-[9pt]">
                      {dateRange}
                    </span>
                  ) : null}
                </div>
                <p className="font-sans text-[0.9375rem] text-sand print:text-[9.5pt]">
                  {item.program}
                </p>
                <p className="font-sans text-[0.875rem] text-mist print:text-[9pt]">
                  {item.location}
                </p>
                {cgpa ? (
                  <p className="font-mono text-sm text-sand print:text-[9.5pt]">
                    CGPA: {cgpa}
                  </p>
                ) : null}
                {item.highlights.length > 0 || item.entranceExam ? (
                  <ul className="flex list-disc flex-col gap-1 pl-5 font-sans text-[0.9375rem] leading-relaxed text-sand marker:text-mist print:text-[9.5pt]">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                    {item.entranceExam ? (
                      <li>
                        {item.entranceExam.label} score {item.entranceExam.score}
                        {examMax ? ` out of ${examMax}` : ""}
                      </li>
                    ) : null}
                  </ul>
                ) : null}
                {finalYearProject ? (
                  <p className="font-sans text-[0.9375rem] text-sand print:text-[9.5pt]">
                    Final-year project: {finalYearProject}
                  </p>
                ) : null}
                {item.recentCourses && item.recentCourses.length > 0 ? (
                  <p className="font-sans text-[0.875rem] leading-relaxed text-mist print:text-[9pt]">
                    <span className="font-medium text-sand">Recent courses:</span>{" "}
                    {item.recentCourses.join(", ")}
                  </p>
                ) : null}
                {item.earlierCourses && item.earlierCourses.length > 0 ? (
                  <p className="font-sans text-[0.875rem] leading-relaxed text-mist print:text-[9pt]">
                    <span className="font-medium text-sand">Earlier courses:</span>{" "}
                    {item.earlierCourses.join(", ")}
                  </p>
                ) : null}
              </div>
            );
          })}
        </section>

        <section
          aria-labelledby="resume-experience"
          className="flex flex-col gap-6 print:gap-3"
        >
          <h2
            id="resume-experience"
            className="border-b border-reed pb-2 font-display text-[1.375rem] leading-snug font-semibold tracking-[-0.02em] text-sand print:pb-1 print:text-[12pt]"
          >
            Experience
          </h2>
          {experiences.map((item) => {
            const dateRange = formatDateRange(item.start, item.end);
            const visibleBullets = filterPresent(item.bullets);

            return (
              <div key={item.id} className="print-avoid-break flex flex-col gap-2">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                  <h3 className="font-display text-[1.125rem] font-semibold text-sand print:text-[10.5pt]">
                    {item.org}
                  </h3>
                  {dateRange ? (
                    <span className="font-mono text-xs text-mist print:text-[9pt]">
                      {dateRange}
                    </span>
                  ) : null}
                </div>
                <p className="font-sans text-[0.9375rem] text-sand print:text-[9.5pt]">
                  {item.role}
                </p>
                <p className="font-sans text-[0.875rem] text-mist print:text-[9pt]">
                  {item.location}
                </p>
                {visibleBullets.length > 0 ? (
                  <ul className="flex list-disc flex-col gap-1 pl-5 font-sans text-[0.9375rem] leading-relaxed text-sand marker:text-mist print:text-[9.5pt]">
                    {visibleBullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
                <p className="font-mono text-xs text-mist print:text-[9pt]">
                  {item.stack.join(" / ")}
                </p>
                {item.links.length > 0 ? (
                  <div className="flex flex-wrap gap-x-5 gap-y-1 print:hidden">
                    {item.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="font-sans text-[0.875rem] text-mist underline decoration-reed underline-offset-4 hover:text-sand hover:decoration-aqua"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}
        </section>

        <section
          aria-labelledby="resume-projects"
          className="flex flex-col gap-4 print:gap-2"
        >
          <h2
            id="resume-projects"
            className="border-b border-reed pb-2 font-display text-[1.375rem] leading-snug font-semibold tracking-[-0.02em] text-sand print:pb-1 print:text-[12pt]"
          >
            Projects
          </h2>
          <ul className="m-0 list-none p-0">
            {orderedProjects.map((project) => {
              const repoUrl = resolveOptional(project.repoUrl);
              const demoUrl = resolveOptional(project.demoUrl);
              const repoLinks = project.repoLinks ?? [];

              return (
                <li
                  key={project.slug}
                  className="print-avoid-break flex flex-col gap-1 border-b border-reed py-4 last:border-b-0 print:py-2"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                    <h3 className="font-display text-[1.0625rem] font-semibold text-sand print:text-[10pt]">
                      {project.title}
                    </h3>
                    <span className="font-mono text-xs text-mist print:text-[9pt]">
                      {project.type}
                    </span>
                  </div>
                  <p className="font-sans text-[0.9375rem] leading-relaxed text-sand print:text-[9.5pt]">
                    {project.summary}
                  </p>
                  <p className="font-mono text-xs text-mist print:text-[9pt]">
                    {project.stack.join(" / ")}
                  </p>
                  {repoUrl || demoUrl || repoLinks.length > 0 ? (
                    <div className="flex flex-wrap gap-x-5 gap-y-1 print:hidden">
                      {repoUrl ? (
                        <a
                          href={repoUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="font-sans text-[0.875rem] text-mist underline decoration-reed underline-offset-4 hover:text-sand hover:decoration-aqua"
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
                          className="font-sans text-[0.875rem] text-mist underline decoration-reed underline-offset-4 hover:text-sand hover:decoration-aqua"
                        >
                          {link.label}
                        </a>
                      ))}
                      {demoUrl ? (
                        <a
                          href={demoUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="font-sans text-[0.875rem] text-mist underline decoration-reed underline-offset-4 hover:text-sand hover:decoration-aqua"
                        >
                          Live demo
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </section>

        <section
          aria-labelledby="resume-skills"
          className="print-avoid-break flex flex-col gap-4 print:gap-2"
        >
          <h2
            id="resume-skills"
            className="border-b border-reed pb-2 font-display text-[1.375rem] leading-snug font-semibold tracking-[-0.02em] text-sand print:pb-1 print:text-[12pt]"
          >
            Skills
          </h2>
          <dl className="flex flex-col gap-2.5 print:gap-1">
            {skills.groups.map((group) => (
              <div
                key={group.id}
                className="grid grid-cols-1 gap-0.5 sm:grid-cols-[150px_1fr] sm:gap-6 print:grid-cols-[120px_1fr]"
              >
                <dt className="font-mono text-xs font-medium text-mist sm:pt-1 print:text-[9pt]">
                  {group.name}
                </dt>
                <dd className="font-sans text-[0.9375rem] leading-relaxed text-sand print:text-[9.5pt]">
                  {group.items.join(", ")}
                </dd>
              </div>
            ))}
            {skills.currentlyLearning.length > 0 ? (
              <div className="grid grid-cols-1 gap-0.5 pt-2 sm:grid-cols-[150px_1fr] sm:gap-6 print:grid-cols-[120px_1fr] print:pt-1">
                <dt className="font-mono text-xs font-medium text-mist sm:pt-1 print:text-[9pt]">
                  Currently learning
                </dt>
                <dd className="font-sans text-[0.9375rem] leading-relaxed text-sand print:text-[9.5pt]">
                  {skills.currentlyLearning.join(", ")}
                </dd>
              </div>
            ) : null}
          </dl>
        </section>

        <section
          aria-labelledby="resume-languages"
          className="print-avoid-break flex flex-col gap-3 print:gap-1.5"
        >
          <h2
            id="resume-languages"
            className="border-b border-reed pb-2 font-display text-[1.375rem] leading-snug font-semibold tracking-[-0.02em] text-sand print:pb-1 print:text-[12pt]"
          >
            Languages
          </h2>
          <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-1 p-0 font-sans text-[0.9375rem] text-sand print:text-[9.5pt]">
            {profile.languages.map((language) => {
              const level = resolveOptional(language.level);
              return (
                <li key={language.name}>
                  {language.name}
                  {level ? ` (${level})` : ""}
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </SiteShell>
  );
}
