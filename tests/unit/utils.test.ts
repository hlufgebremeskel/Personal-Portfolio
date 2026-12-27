import { describe, expect, it } from "vitest";
import {
  TODO_VALUE,
  cn,
  filterPresent,
  isPresent,
  isTodo,
  resolveOptional,
  resolveOrFallback,
} from "@/lib/utils";

describe("TODO sentinel helpers", () => {
  it("detects exact and trimmed TODO values", () => {
    expect(isTodo(TODO_VALUE)).toBe(true);
    expect(isTodo(" TODO ")).toBe(true);
    expect(isTodo("todo")).toBe(false);
    expect(isTodo("hello")).toBe(false);
    expect(isTodo(null)).toBe(false);
    expect(isTodo(undefined)).toBe(false);
    expect(isTodo(42)).toBe(false);
  });

  it("treats null, undefined, empty strings, and TODO as missing", () => {
    expect(isPresent(TODO_VALUE)).toBe(false);
    expect(isPresent(null)).toBe(false);
    expect(isPresent(undefined)).toBe(false);
    expect(isPresent("")).toBe(false);
    expect(isPresent("   ")).toBe(false);
    expect(isPresent("Mekelle")).toBe(true);
    expect(isPresent(0)).toBe(true);
    expect(isPresent(false)).toBe(true);
  });

  it("resolves optional values and fallbacks cleanly", () => {
    expect(resolveOptional(TODO_VALUE)).toBeUndefined();
    expect(resolveOptional("https://example.com")).toBe("https://example.com");
    expect(resolveOrFallback(TODO_VALUE, "Fallback")).toBe("Fallback");
    expect(resolveOrFallback("Present", "Fallback")).toBe("Present");
  });

  it("filters missing entries out of arrays", () => {
    expect(
      filterPresent(["First", TODO_VALUE, "", "  ", null, undefined, "Second"]),
    ).toEqual(["First", "Second"]);
  });

  it("joins only truthy class names", () => {
    expect(cn("a", false, null, undefined, "b", "", "c")).toBe("a b c");
  });
});
