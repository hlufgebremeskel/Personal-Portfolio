import { describe, expect, it } from "vitest";
import { contactFieldsSchema, contactSubmissionSchema } from "@/lib/contact";

describe("contact validation schemas", () => {
  it("accepts a valid contact payload", () => {
    const result = contactSubmissionSchema.safeParse({
      name: "Hluf Reader",
      email: "reader@example.com",
      message: "Hello, I would like to discuss a software internship.",
      website: "",
      startedAt: Date.now() - 10_000,
    });

    expect(result.success).toBe(true);
  });

  it("enforces name, email, and message bounds", () => {
    const tooShort = contactFieldsSchema.safeParse({
      name: "A",
      email: "invalid",
      message: "Too short",
    });
    expect(tooShort.success).toBe(false);
    if (!tooShort.success) {
      const fields = tooShort.error.issues.map((issue) => issue.path[0]);
      expect(fields).toContain("name");
      expect(fields).toContain("email");
      expect(fields).toContain("message");
    }

    const tooLong = contactFieldsSchema.safeParse({
      name: "A".repeat(81),
      email: "reader@example.com",
      message: "M".repeat(2001),
    });
    expect(tooLong.success).toBe(false);
  });

  it("requires a finite positive startedAt timestamp", () => {
    expect(
      contactSubmissionSchema.safeParse({
        name: "Jane Doe",
        email: "jane@example.com",
        message: "Valid message long enough to pass.",
        startedAt: 0,
      }).success,
    ).toBe(false);
  });
});
