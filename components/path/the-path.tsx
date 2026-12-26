"use client";

import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { useRef } from "react";
export interface ResolvedEducationItem {
  id: string;
  institution: string;
  program: string;
  location: string;
  start?: string;
  end?: string;
  cgpa?: string;
  recentCourses?: string[];
  earlierCourses?: string[];
  highlights: string[];
  finalYearProject?: string;
  entranceExam?: {
    label: string;
    score: number;
    maxScore?: number;
  };
}

export interface ResolvedExperienceItem {
  id: string;
  org: string;
  role: string;
  location: string;
  start?: string;
  end?: string;
  bullets: string[];
  stack: string[];
  links: Array<{ label: string; url: string }>;
}

export interface ResolvedPlannedMilestone {
  id: string;
  title: string;
  location: string;
  summary: string;
  start?: string;
  end?: string;
}

interface ThePathProps {
  education: ReadonlyArray<ResolvedEducationItem>;
  experiences: ReadonlyArray<ResolvedExperienceItem>;
  planned: ResolvedPlannedMilestone;
}

function formatDateRange(
  start: string | undefined,
  end: string | undefined,
): string | undefined {
  if (start && end) {
    return `${start} to ${end}`;
  }
  return start ?? end;
}

function parseStartTimestamp(start: string | undefined): number {
  if (!start) {
    return Number.MAX_SAFE_INTEGER;
  }

  const monthYear = /^(\d{2})\/(\d{4})$/.exec(start);
  if (monthYear) {
    const month = Number(monthYear[1]);
    const year = Number(monthYear[2]);
    return year * 100 + month;
  }

  const yearOnly = /^(\d{4})/.exec(start);
  if (yearOnly) {
    return Number(yearOnly[1]) * 100;
  }

  return Number.MAX_SAFE_INTEGER;
}

type TimelineEntry =
  | { kind: "education"; item: ResolvedEducationItem; sortKey: number }
  | { kind: "experience"; item: ResolvedExperienceItem; sortKey: number };

export function ThePath({ education, experiences, planned }: ThePathProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });
  const drawnProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  const entries: TimelineEntry[] = [
    ...education.map((item) => ({
      kind: "education" as const,
      item,
      sortKey: parseStartTimestamp(item.start),
    })),
    ...experiences.map((item) => ({
      kind: "experience" as const,
      item,
      sortKey: parseStartTimestamp(item.start),
    })),
  ].sort((a, b) => a.sortKey - b.sortKey);

  const plannedDate = formatDateRange(planned.start, planned.end);

  return (
    <MotionConfig reducedMotion="user">
      <div ref={containerRef} className="relative pl-9 sm:pl-11">
        {/* Static track hairline */}
        <span
          aria-hidden="true"
          className="absolute top-2 bottom-28 left-[5px] w-px bg-reed"
        />

        {/* Scroll-drawn active line (fully drawn under reduced motion) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 2 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute top-2 bottom-28 left-[4.5px] w-[2px] text-aqua"
        >
          <motion.line
            x1="1"
            y1="0"
            x2="1"
            y2="100"
            stroke="currentColor"
            strokeWidth="2"
            style={{
              pathLength: prefersReduced ? 1 : drawnProgress,
            }}
          />
        </svg>

        <ol className="m-0 list-none p-0">
          {entries.map((entry) => {
            if (entry.kind === "education") {
              const { item } = entry;
              const dateRange = formatDateRange(item.start, item.end);
              const { cgpa, finalYearProject } = item;
              const examMax = item.entranceExam?.maxScore;

              return (
                <li key={item.id} className="relative pb-12">
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 -left-9 h-3 w-3 rounded-full border-2 border-ink bg-aqua sm:-left-11"
                  />
                  <div className="flex flex-col gap-1">
                    {dateRange ? (
                      <p className="font-mono text-xs tracking-[0.04em] text-mist">
                        {dateRange}
                      </p>
                    ) : null}
                    <h3 className="font-display text-[1.375rem] leading-snug font-semibold tracking-[-0.02em] text-sand">
                      {item.institution}
                    </h3>
                    <p className="font-sans text-[0.9375rem] text-sand">
                      {item.program}
                    </p>
                    <p className="font-sans text-[0.875rem] text-mist">
                      {item.location}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-col gap-3 rounded-card border border-reed bg-pool p-5 sm:p-6">
                    {cgpa ? (
                      <p className="font-mono text-sm text-sand">CGPA: {cgpa}</p>
                    ) : null}

                    {item.highlights.length > 0 || item.entranceExam ? (
                      <ul className="flex list-disc flex-col gap-1.5 pl-5 font-sans text-[0.9375rem] leading-relaxed text-sand marker:text-mist">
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
                      <p className="font-sans text-[0.9375rem] leading-relaxed text-sand">
                        Final-year project: {finalYearProject}
                      </p>
                    ) : null}

                    {item.recentCourses && item.recentCourses.length > 0 ? (
                      <div className="border-t border-reed pt-3">
                        <h4 className="mb-1.5 font-mono text-xs text-mist">
                          Recent courses
                        </h4>
                        <p className="max-w-[65ch] font-sans text-[0.9375rem] leading-relaxed text-mist">
                          {item.recentCourses.join(", ")}
                        </p>
                      </div>
                    ) : null}

                    {item.earlierCourses && item.earlierCourses.length > 0 ? (
                      <div className="border-t border-reed pt-3">
                        <h4 className="mb-1.5 font-mono text-xs text-mist">
                          Earlier courses
                        </h4>
                        <p className="max-w-[65ch] font-sans text-[0.9375rem] leading-relaxed text-mist">
                          {item.earlierCourses.join(", ")}
                        </p>
                      </div>
                    ) : null}
                  </div>
                </li>
              );
            }

            const { item } = entry;
            const dateRange = formatDateRange(item.start, item.end);
            const visibleBullets = item.bullets;

            return (
              <li key={item.id} className="relative pb-12">
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-9 h-3 w-3 rounded-full border-2 border-ink bg-aqua sm:-left-11"
                />
                <div className="flex flex-col gap-1">
                  {dateRange ? (
                    <p className="font-mono text-xs tracking-[0.04em] text-mist">
                      {dateRange}
                    </p>
                  ) : null}
                  <h3 className="font-display text-[1.375rem] leading-snug font-semibold tracking-[-0.02em] text-sand">
                    {item.org}
                  </h3>
                  <p className="font-sans text-[0.9375rem] text-sand">{item.role}</p>
                  <p className="font-sans text-[0.875rem] text-mist">{item.location}</p>
                </div>

                <div className="mt-4 flex flex-col gap-3 rounded-card border border-reed bg-pool p-5 sm:p-6">
                  {visibleBullets.length > 0 ? (
                    <ul className="flex list-disc flex-col gap-1.5 pl-5 font-sans text-[0.9375rem] leading-relaxed text-sand marker:text-mist">
                      {visibleBullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  ) : null}

                  <p className="border-t border-reed pt-3 font-mono text-xs leading-relaxed text-mist">
                    {item.stack.join(" / ")}
                  </p>

                  {item.links.length > 0 ? (
                    <div className="flex flex-wrap gap-x-5 gap-y-2">
                      {item.links.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="font-sans text-[0.875rem] font-medium text-sand underline decoration-reed-strong underline-offset-4 transition-colors hover:decoration-aqua motion-reduce:transition-none"
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              </li>
            );
          })}

          <li className="relative">
            <span
              aria-hidden="true"
              className="absolute top-2 -bottom-2 -left-[30.5px] border-l border-dashed border-ochre sm:-left-[38.5px]"
            />
            <span
              aria-hidden="true"
              className="absolute top-1.5 -left-9 h-3 w-3 rounded-full border-2 border-ochre bg-ink sm:-left-11"
            />
            <div className="flex flex-col gap-1">
              <p className="font-mono text-xs font-medium tracking-[0.04em] text-ochre">
                Next
              </p>
              {plannedDate ? (
                <p className="font-mono text-xs text-mist">{plannedDate}</p>
              ) : null}
              <h3 className="font-display text-[1.375rem] leading-snug font-semibold tracking-[-0.02em] text-sand">
                {planned.title}
              </h3>
              <p className="font-sans text-[0.875rem] text-mist">{planned.location}</p>
            </div>
            <p className="mt-3 max-w-[65ch] font-sans text-[0.9375rem] leading-relaxed text-mist">
              {planned.summary}
            </p>
          </li>
        </ol>
      </div>
    </MotionConfig>
  );
}
