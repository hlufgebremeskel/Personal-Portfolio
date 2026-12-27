import { describe, expect, it } from "vitest";
import {
  education,
  experiences,
  plannedMilestone,
  profile,
  projects,
  skills,
  socials,
} from "@/data";
import { parseDataOrThrow, profileSchema, projectsSchema } from "@/data/types";

describe("data validators", () => {
  it("validates all live portfolio datasets without error", () => {
    expect(profile.name).toBe("Hluf Gebremeskel");
    expect(socials.length).toBeGreaterThan(0);
    expect(education.length).toBe(2);
    expect(experiences.length).toBe(1);
    expect(plannedMilestone.planned).toBe(true);
    expect(skills.groups.length).toBe(6);
    expect(projects.length).toBe(8);
  });

  it("fails with a descriptive error naming the source file and field path", () => {
    const invalid = {
      ...profile,
      email: "not-an-email",
      phone: "0911000000",
    };

    expect(() => parseDataOrThrow(profileSchema, invalid, "data/profile.ts")).toThrow(
      /Invalid portfolio data in data\/profile\.ts/,
    );
    expect(() => parseDataOrThrow(profileSchema, invalid, "data/profile.ts")).toThrow(
      /email: Must be a valid email address\./,
    );
    expect(() => parseDataOrThrow(profileSchema, invalid, "data/profile.ts")).toThrow(
      /Unrecognized key/,
    );
  });

  it("rejects duplicate project slugs and invalid slug casing", () => {
    const duplicated = [projects[0], projects[0]];
    expect(() =>
      parseDataOrThrow(projectsSchema, duplicated, "data/projects.ts"),
    ).toThrow(/Project slugs must be unique\./);

    const badSlug = [{ ...projects[0], slug: "Bad_Slug!" }];
    expect(() => parseDataOrThrow(projectsSchema, badSlug, "data/projects.ts")).toThrow(
      /Slug must be lowercase kebab-case\./,
    );
  });
});
