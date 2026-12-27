import { resolveOptional, type MaybeTodo } from "@/lib/utils";

export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Returns true when a project/content slug matches lowercase kebab-case.
 */
export function isValidSlug(slug: string): boolean {
  return SLUG_PATTERN.test(slug);
}

/**
 * Formats a start/end date pair while omitting missing or "TODO" values.
 */
export function formatDateRange(
  start: MaybeTodo<string> | undefined,
  end: MaybeTodo<string> | undefined,
): string | undefined {
  const resolvedStart = resolveOptional(start);
  const resolvedEnd = resolveOptional(end);

  if (resolvedStart && resolvedEnd) {
    return `${resolvedStart} to ${resolvedEnd}`;
  }

  return resolvedStart ?? resolvedEnd;
}

/**
 * Converts a month/year ("09/2017") or year ("2019") date string into a sortable integer.
 * Missing or unrecognized dates sort last.
 */
export function parseStartTimestamp(start: MaybeTodo<string> | undefined): number {
  const resolved = resolveOptional(start);
  if (!resolved) {
    return Number.MAX_SAFE_INTEGER;
  }

  const monthYear = /^(\d{2})\/(\d{4})$/.exec(resolved);
  if (monthYear) {
    const month = Number(monthYear[1]);
    const year = Number(monthYear[2]);
    if (month >= 1 && month <= 12) {
      return year * 100 + month;
    }
  }

  const yearOnly = /^(\d{4})$/.exec(resolved);
  if (yearOnly) {
    return Number(yearOnly[1]) * 100;
  }

  return Number.MAX_SAFE_INTEGER;
}
