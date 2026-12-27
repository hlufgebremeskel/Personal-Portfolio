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
      <div className="flex flex-col gap-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-reed pb-5">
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
                    "rounded-control border px-4 py-2 font-sans text-[0.875rem] leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua motion-reduce:transition-none",
                    isSelected
                      ? "border-aqua bg-aqua font-medium text-accent-ink"
                      : "border-reed bg-pool text-mist hover:border-reed-strong hover:text-sand",
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <p aria-live="polite" className="font-mono text-xs text-mist">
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
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="grid grid-cols-1 gap-6 md:grid-cols-2"
            >
              {filteredProjects.map((project, index) => {
                const { repoUrl, demoUrl, repoLinks } = project;

                return (
                  <article
                    key={project.slug}
                    className="flex flex-col overflow-hidden rounded-card border border-reed bg-pool transition-colors hover:border-reed-strong motion-reduce:transition-none"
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
                        <h2 className="font-display text-[1.375rem] leading-snug font-semibold tracking-[-0.02em] text-sand">
                          {project.caseStudyAllowed ? (
                            <Link
                              href={`/projects/${project.slug}`}
                              prefetch={false}
                              className="rounded-control transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
                            >
                              {project.title}
                            </Link>
                          ) : (
                            project.title
                          )}
                        </h2>
                        <span className="shrink-0 font-mono text-xs text-mist">
                          {project.type}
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
                            className="font-sans text-[0.875rem] font-medium text-sand underline decoration-reed-strong underline-offset-4 transition-colors hover:decoration-aqua"
                          >
                            View details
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
                            className="font-sans text-[0.875rem] text-mist underline decoration-reed underline-offset-4 transition-colors hover:text-sand hover:decoration-aqua"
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
                            className="font-sans text-[0.875rem] text-mist underline decoration-reed underline-offset-4 transition-colors hover:text-sand hover:decoration-aqua"
                          >
                            {link.label}
                          </a>
                        ))}
                        {demoUrl ? (
                          <a
                            href={demoUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="font-sans text-[0.875rem] text-mist underline decoration-reed underline-offset-4 transition-colors hover:text-sand hover:decoration-aqua"
                          >
                            Live demo
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
}
