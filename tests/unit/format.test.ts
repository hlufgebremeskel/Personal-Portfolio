import { describe, expect, it } from "vitest";
import { projects } from "@/data";
import { formatDateRange, isValidSlug, parseStartTimestamp } from "@/lib/format";
import {
  getAdjacentProjects,
  getOrderedProjects,
  resolveProject,
} from "@/lib/projects";

describe("slug, date, and project helpers", () => {
  it("validates lowercase kebab-case slugs and rejects traversal", () => {
    expect(isValidSlug("blog-platform")).toBe(true);
    expect(isValidSlug("skyline")).toBe(true);
    expect(isValidSlug("project-2")).toBe(true);
    expect(isValidSlug("../etc/passwd")).toBe(false);
    expect(isValidSlug("Blog-Platform")).toBe(false);
    expect(isValidSlug("blog_platform")).toBe(false);
    expect(isValidSlug("-leading-dash")).toBe(false);
    expect(isValidSlug("")).toBe(false);
  });

  it("formats date ranges while hiding TODO or missing values", () => {
    expect(formatDateRange("09/2017", "06/2019")).toBe("09/2017 to 06/2019");
    expect(formatDateRange("TODO", "Present")).toBe("Present");
    expect(formatDateRange("10/2019", "TODO")).toBe("10/2019");
    expect(formatDateRange("TODO", "TODO")).toBeUndefined();
    expect(formatDateRange(undefined, undefined)).toBeUndefined();
  });

  it("parses month/year and year dates into sortable integers", () => {
    expect(parseStartTimestamp("09/2017")).toBe(201709);
    expect(parseStartTimestamp("10/2019")).toBe(201910);
    expect(parseStartTimestamp("2025")).toBe(202500);
    expect(parseStartTimestamp("13/2020")).toBe(Number.MAX_SAFE_INTEGER);
    expect(parseStartTimestamp("TODO")).toBe(Number.MAX_SAFE_INTEGER);
    expect(parseStartTimestamp(undefined)).toBe(Number.MAX_SAFE_INTEGER);
  });

  it("orders featured projects first and excludes private projects from adjacency", () => {
    const ordered = getOrderedProjects(projects);
    const firstNonFeaturedIndex = ordered.findIndex((item) => !item.featured);
    expect(firstNonFeaturedIndex).toBeGreaterThan(0);
    expect(ordered.slice(firstNonFeaturedIndex).every((item) => !item.featured)).toBe(
      true,
    );

    const blogNeighbors = getAdjacentProjects(projects, "blog-platform");
    expect(blogNeighbors.previous).toBeNull();
    expect(blogNeighbors.next?.slug).toBe("taskflow");

    const skylineNeighbors = getAdjacentProjects(projects, "skyline");
    expect(skylineNeighbors.previous?.slug).toBe("notespace");
    expect(skylineNeighbors.next).toBeNull();
  });

  it("normalizes TODO fields to undefined before crossing client boundary", () => {
    const taskflow = projects.find((item) => item.slug === "taskflow");
    expect(taskflow).toBeDefined();
    if (!taskflow) return;
    const resolved = resolveProject(taskflow);
    expect(resolved.repoUrl).toBeUndefined();
    expect(resolved.demoUrl).toBeUndefined();
    expect(resolved.coverImage).toBeUndefined();
  });
});
