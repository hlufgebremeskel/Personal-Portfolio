"use client";

import Link from "next/link";
import type { NavSection } from "@/data";
import { cn } from "@/lib/utils";
import { scrollToSection } from "./use-active-section";

interface SectionNavProps {
  sections: ReadonlyArray<NavSection>;
  activeId: string;
  ariaLabel?: string;
  onNavigate?: () => void;
  className?: string;
}

export function SectionNav({
  sections,
  activeId,
  ariaLabel = "Section navigation",
  onNavigate,
  className,
}: SectionNavProps) {
  return (
    <nav aria-label={ariaLabel} className={className}>
      <ul className="flex flex-col gap-1">
        {sections.map((section) => {
          const isActive = section.id === activeId;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate?.();
                  if (onNavigate) {
                    window.requestAnimationFrame(() => scrollToSection(section.id));
                  } else {
                    scrollToSection(section.id);
                  }
                }}
                className={cn(
                  "group inline-flex items-center gap-3 rounded-control py-1.5 font-sans text-[0.9375rem] leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua motion-reduce:transition-none",
                  isActive
                    ? "font-medium text-sand"
                    : "font-normal text-mist hover:text-sand",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "block h-px transition-[width,background-color] duration-200 motion-reduce:transition-none",
                    isActive
                      ? "w-10 bg-aqua"
                      : "w-5 bg-reed group-hover:w-7 group-hover:bg-mist",
                  )}
                />
                <span>{section.label}</span>
              </a>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 border-t border-reed pt-3">
        <Link
          href="/resume"
          onClick={() => onNavigate?.()}
          className="inline-flex items-center rounded-control py-1.5 font-sans text-[0.9375rem] font-normal text-aqua underline decoration-reed underline-offset-4 transition-colors hover:decoration-aqua focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua motion-reduce:transition-none"
        >
          Resume
        </Link>
      </div>
    </nav>
  );
}
