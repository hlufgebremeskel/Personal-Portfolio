"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ProjectCover } from "@/components/sections/project-cover";
import type { ProjectType } from "@/data";
import type { ResolvedProject } from "@/lib/projects";
import { cn } from "@/lib/utils";

type FilterValue = "All" | ProjectType;

const FILTER_OPTIONS: ReadonlyArray<{ value: FilterValue; label: string }> = [
  { value: "All", label: "All" },
  { value: "Full-stack", label: "Full-stack" },
  { value: "Frontend", label: "Frontend" },
  { value: "Team", label: "Team" },
];

interface ProjectsBrowserProps {
  projects: ReadonlyArray<ResolvedProject>;
}

export function ProjectsBrowser({ projects }: ProjectsBrowserProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("All");
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const panelId = `${baseId}-panel`;

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.type === activeFilter);

  const activeIndex = FILTER_OPTIONS.findIndex(
    (option) => option.value === activeFilter,
  );
  const activeTabId = `${baseId}-tab-${activeFilter.toLowerCase()}`;

  function selectByIndex(nextIndex: number) {
    const wrapped = (nextIndex + FILTER_OPTIONS.length) % FILTER_OPTIONS.length;
    const option = FILTER_OPTIONS[wrapped];
    if (!option) {
      return;
    }
    setActiveFilter(option.value);
    tabRefs.current[wrapped]?.focus();
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    switch (event.key) {
      case "ArrowRight":
        event.preventDefault();
        selectByIndex(index + 1);
        break;
      case "ArrowLeft":
        event.preventDefault();
        selectByIndex(index - 1);
        break;
      case "Home":
        event.preventDefault();
        selectByIndex(0);
        break;
      case "End":
        event.preventDefault();
        selectByIndex(FILTER_OPTIONS.length - 1);
        break;
      default:
        break;
    }
  }

  const countLabel =
    filteredProjects.length === 1 ? "1 project" : `${filteredProjects.length} projects`;

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter projects by type"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTER_OPTIONS.map((option, index) => {
              const isSelected = option.value === activeFilter;
              const tabId = `${baseId}-tab-${option.value.toLowerCase()}`;
              return (
                <button
                  key={option.value}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  id={tabId}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={panelId}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveFilter(option.value)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={cn(
                    "rounded-control border px-3.5 py-2 font-sans text-[0.9375rem] leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua motion-reduce:transition-none",
                    isSelected
                      ? "border-aqua bg-aqua font-medium text-ink"
                      : "border-reed bg-pool text-sand hover:border-aqua",
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <p aria-live="polite" className="font-sans text-[0.9375rem] text-mist">
            {countLabel}
          </p>
        </div>

        <div
          id={panelId}
          role="tabpanel"
          aria-labelledby={activeIndex >= 0 ? activeTabId : undefined}
          tabIndex={0}
          className="rounded-control focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aqua"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.ul
              key={activeFilter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="m-0 list-none border-t border-reed p-0"
            >
              {filteredProjects.map((project) => {
                const { repoUrl, demoUrl, repoLinks } = project;

                return (
                  <li
                    key={project.slug}
                    className="grid grid-cols-1 gap-5 border-b border-reed py-7 sm:grid-cols-[192px_1fr] sm:items-start sm:gap-6"
                  >
                    <Link
                      href={`/projects/${project.slug}`}
                      aria-label={project.title}
                      className="block rounded-media focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
                    >
                      <ProjectCover
                        title={project.title}
                        coverImage={project.coverImage}
                      />
                    </Link>

                    <div className="flex min-w-0 flex-col gap-2.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h2 className="font-sans text-[1.25rem] leading-snug font-semibold text-sand">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="rounded-control transition-colors hover:text-aqua focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua motion-reduce:transition-none"
                          >
                            {project.title}
                          </Link>
                        </h2>
                        <span className="font-sans text-[0.9375rem] text-mist">
                          {project.type}
                        </span>
                      </div>

                      <p className="max-w-[65ch] font-serif text-[1.0625rem] leading-relaxed text-sand">
                        {project.summary}
                      </p>

                      <p className="font-sans text-[0.9375rem] leading-relaxed text-mist">
                        {project.stack.join(", ")}
                      </p>

                      <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="rounded-control font-sans text-[0.9375rem] font-medium text-aqua underline decoration-reed underline-offset-4 transition-colors hover:decoration-aqua focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua motion-reduce:transition-none"
                        >
                          View details
                        </Link>
                        {repoUrl ? (
                          <a
                            href={repoUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="rounded-control font-sans text-[0.9375rem] text-aqua underline decoration-reed underline-offset-4 transition-colors hover:decoration-aqua focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua motion-reduce:transition-none"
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
                            className="rounded-control font-sans text-[0.9375rem] text-aqua underline decoration-reed underline-offset-4 transition-colors hover:decoration-aqua focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua motion-reduce:transition-none"
                          >
                            {link.label}
                          </a>
                        ))}
                        {demoUrl ? (
                          <a
                            href={demoUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="rounded-control font-sans text-[0.9375rem] text-aqua underline decoration-reed underline-offset-4 transition-colors hover:decoration-aqua focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua motion-reduce:transition-none"
                          >
                            Live demo
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </li>
                );
              })}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
}
