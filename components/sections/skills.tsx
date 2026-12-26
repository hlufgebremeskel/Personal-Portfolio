import { Code2, Database } from "lucide-react";
import type { IconType } from "react-icons";
import { FaJava } from "react-icons/fa6";
import {
  SiCplusplus,
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import type { SkillsData } from "@/data";

interface SkillsSectionProps {
  skills: SkillsData;
}

type SkillIconComponent = IconType | typeof Database;

export const iconBySkill: Record<string, SkillIconComponent> = {
  Python: SiPython,
  Java: FaJava,
  "C++": SiCplusplus,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  PHP: SiPhp,
  SQL: Database,
  HTML: SiHtml5,
  CSS: SiCss,
  "Tailwind CSS": SiTailwindcss,
  React: SiReact,
  "Next.js": SiNextdotjs,
  Vite: SiVite,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  "NestJS (microservices)": SiNestjs,
  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  "React Native": SiReact,
  "VS Code": VscVscode,
  Git: SiGit,
  GitHub: SiGithub,
};

export function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <section aria-labelledby="skills-heading" className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <span className="font-mono text-xs text-mist">03</span>
        <h2
          id="skills-heading"
          className="font-display text-[clamp(1.75rem,3vw,2.25rem)] leading-tight font-semibold tracking-[-0.025em] text-sand"
        >
          Skills and tools
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.groups.map((group) => (
          <div
            key={group.id}
            className="flex flex-col gap-4 rounded-card border border-reed bg-pool p-5"
          >
            <h3 className="font-mono text-xs font-medium tracking-[0.06em] text-mist">
              {group.name}
            </h3>
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
              {group.items.map((item) => {
                const Icon = iconBySkill[item] ?? Code2;
                return (
                  <li
                    key={item}
                    className="inline-flex items-center gap-2 rounded-control border border-reed bg-ink px-2.5 py-1.5 font-sans text-[0.875rem] leading-none text-sand"
                  >
                    <Icon
                      className="h-3.5 w-3.5 shrink-0 text-mist"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {skills.currentlyLearning.length > 0 ? (
        <div className="rounded-card border border-reed bg-pool p-5 sm:p-6">
          <h3 className="mb-3 font-mono text-xs font-medium tracking-[0.06em] text-ochre">
            Currently learning
          </h3>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {skills.currentlyLearning.map((topic) => (
              <li
                key={topic}
                className="rounded-control border border-reed bg-ink px-3 py-1.5 font-sans text-[0.875rem] text-sand"
              >
                {topic}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
