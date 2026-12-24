import { Database, Code2 } from "lucide-react";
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

const iconBySkill: Record<string, SkillIconComponent> = {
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
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-16 lg:scroll-mt-12"
    >
      <h2
        id="skills-heading"
        className="mb-6 font-sans text-[1.75rem] leading-[1.2] font-semibold tracking-[-0.015em] text-sand"
      >
        Skills
      </h2>

      <div className="border-t border-reed">
        {skills.groups.map((group) => (
          <div
            key={group.id}
            className="grid grid-cols-1 gap-3 border-b border-reed py-5 sm:grid-cols-[140px_1fr] sm:items-baseline sm:gap-6"
          >
            <h3 className="font-sans text-[0.9375rem] font-medium text-mist">
              {group.name}
            </h3>
            <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-2.5 p-0">
              {group.items.map((item) => {
                const Icon = iconBySkill[item] ?? Code2;
                return (
                  <li
                    key={item}
                    className="inline-flex items-center gap-2 font-sans text-[0.9375rem] leading-snug text-sand"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-aqua" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {skills.currentlyLearning.length > 0 ? (
        <div className="mt-8">
          <h3 className="mb-3 font-sans text-[1.0625rem] font-semibold text-sand">
            Currently learning
          </h3>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {skills.currentlyLearning.map((topic) => (
              <li
                key={topic}
                className="rounded-control border border-reed bg-pool px-3 py-1.5 font-sans text-[0.9375rem] leading-snug text-mist"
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
