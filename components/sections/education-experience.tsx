import type { EducationItem, ExperienceItem, PlannedMilestone } from "@/data";
import { ThePath } from "@/components/path/the-path";

interface EducationExperienceSectionProps {
  education: ReadonlyArray<EducationItem>;
  experiences: ReadonlyArray<ExperienceItem>;
  planned: PlannedMilestone;
}

export function EducationExperienceSection({
  education,
  experiences,
  planned,
}: EducationExperienceSectionProps) {
  return (
    <section
      id="education-experience"
      aria-labelledby="education-experience-heading"
      className="scroll-mt-16 lg:scroll-mt-12"
    >
      <h2
        id="education-experience-heading"
        className="mb-8 font-sans text-[1.75rem] leading-[1.2] font-semibold tracking-[-0.015em] text-sand"
      >
        Education and experience
      </h2>

      <ThePath education={education} experiences={experiences} planned={planned} />
    </section>
  );
}
