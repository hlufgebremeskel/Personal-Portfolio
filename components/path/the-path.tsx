import type { EducationItem, ExperienceItem, PlannedMilestone } from "@/data";
import { filterPresent, resolveOptional, type MaybeTodo } from "@/lib/utils";

interface ThePathProps {
  education: ReadonlyArray<EducationItem>;
  experiences: ReadonlyArray<ExperienceItem>;
  planned: PlannedMilestone;
}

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

function parseStartTimestamp(start: MaybeTodo<string>): number {
  const resolved = resolveOptional(start);
  if (!resolved) {
    return Number.MAX_SAFE_INTEGER;
  }

  const monthYear = /^(\d{2})\/(\d{4})$/.exec(resolved);
  if (monthYear) {
    const month = Number(monthYear[1]);
    const year = Number(monthYear[2]);
    return year * 100 + month;
  }

  const yearOnly = /^(\d{4})/.exec(resolved);
  if (yearOnly) {
    return Number(yearOnly[1]) * 100;
  }

  return Number.MAX_SAFE_INTEGER;
}

type TimelineEntry =
  | { kind: "education"; item: EducationItem; sortKey: number }
  | { kind: "experience"; item: ExperienceItem; sortKey: number };

export function ThePath({ education, experiences, planned }: ThePathProps) {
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
    <ol className="m-0 list-none p-0">
      {entries.map((entry) => {
        if (entry.kind === "education") {
          const { item } = entry;
          const dateRange = formatDateRange(item.start, item.end);
          const cgpa = resolveOptional(item.cgpa);
          const finalYearProject = resolveOptional(item.finalYearProject);
          const examMax = item.entranceExam
            ? resolveOptional(item.entranceExam.maxScore)
            : undefined;

          return (
            <li key={item.id} className="relative border-l border-reed pb-10 pl-7">
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[6.5px] h-3 w-3 rounded-full border-2 border-ink bg-aqua"
              />
              <div className="flex flex-col gap-1">
                {dateRange ? (
                  <p className="font-sans text-[0.9375rem] leading-snug text-mist">
                    {dateRange}
                  </p>
                ) : null}
                <h3 className="font-sans text-[1.1875rem] leading-snug font-semibold text-sand">
                  {item.institution}
                </h3>
                <p className="font-sans text-[0.9375rem] leading-snug text-sand">
                  {item.program}
                </p>
                <p className="font-sans text-[0.9375rem] leading-snug text-mist">
                  {item.location}
                </p>
              </div>

              <div className="mt-3 flex flex-col gap-3">
                {cgpa ? (
                  <p className="font-serif text-[1.0625rem] leading-relaxed text-sand">
                    CGPA: {cgpa}
                  </p>
                ) : null}

                {item.highlights.length > 0 ? (
                  <ul className="flex list-disc flex-col gap-1.5 pl-5 font-serif text-[1.0625rem] leading-relaxed text-sand marker:text-aqua">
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
                  <p className="font-serif text-[1.0625rem] leading-relaxed text-sand">
                    Final-year project: {finalYearProject}
                  </p>
                ) : null}

                {item.recentCourses && item.recentCourses.length > 0 ? (
                  <div className="flex flex-col gap-1">
                    <h4 className="font-sans text-[0.9375rem] font-medium text-mist">
                      Recent courses
                    </h4>
                    <p className="max-w-[65ch] font-serif text-[1rem] leading-relaxed text-sand">
                      {item.recentCourses.join(", ")}
                    </p>
                  </div>
                ) : null}

                {item.earlierCourses && item.earlierCourses.length > 0 ? (
                  <div className="flex flex-col gap-1">
                    <h4 className="font-sans text-[0.9375rem] font-medium text-mist">
                      Earlier courses
                    </h4>
                    <p className="max-w-[65ch] font-serif text-[1rem] leading-relaxed text-sand">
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
        const visibleBullets = filterPresent(item.bullets);

        return (
          <li key={item.id} className="relative border-l border-reed pb-10 pl-7">
            <span
              aria-hidden="true"
              className="absolute top-1.5 -left-[6.5px] h-3 w-3 rounded-full border-2 border-ink bg-aqua"
            />
            <div className="flex flex-col gap-1">
              {dateRange ? (
                <p className="font-sans text-[0.9375rem] leading-snug text-mist">
                  {dateRange}
                </p>
              ) : null}
              <h3 className="font-sans text-[1.1875rem] leading-snug font-semibold text-sand">
                {item.org}
              </h3>
              <p className="font-sans text-[0.9375rem] leading-snug text-sand">
                {item.role}
              </p>
              <p className="font-sans text-[0.9375rem] leading-snug text-mist">
                {item.location}
              </p>
            </div>

            <div className="mt-3 flex flex-col gap-3">
              {visibleBullets.length > 0 ? (
                <ul className="flex list-disc flex-col gap-1.5 pl-5 font-serif text-[1.0625rem] leading-relaxed text-sand marker:text-aqua">
                  {visibleBullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}

              <p className="font-sans text-[0.9375rem] leading-relaxed text-mist">
                Stack: {item.stack.join(", ")}
              </p>

              {item.links.length > 0 ? (
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  {item.links.map((link) => (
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
                </div>
              ) : null}
            </div>
          </li>
        );
      })}

      <li className="relative border-l border-dashed border-ochre pl-7">
        <span
          aria-hidden="true"
          className="absolute top-1.5 -left-[6.5px] h-3 w-3 rounded-full border-2 border-ochre bg-ink"
        />
        <div className="flex flex-col gap-1">
          <p className="font-sans text-[0.9375rem] leading-snug font-medium text-ochre">
            Next
          </p>
          {plannedDate ? (
            <p className="font-sans text-[0.9375rem] leading-snug text-mist">
              {plannedDate}
            </p>
          ) : null}
          <h3 className="font-sans text-[1.1875rem] leading-snug font-semibold text-sand">
            {planned.title}
          </h3>
          <p className="font-sans text-[0.9375rem] leading-snug text-mist">
            {planned.location}
          </p>
        </div>
        <p className="mt-2 max-w-[65ch] font-serif text-[1.0625rem] leading-relaxed text-sand">
          {planned.summary}
        </p>
      </li>
    </ol>
  );
}
