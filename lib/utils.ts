export const TODO_VALUE = "TODO" as const;

export type TodoValue = typeof TODO_VALUE;

export type MaybeTodo<T> = T | TodoValue;

/**
 * Returns true when a value is the canonical missing-content sentinel ("TODO").
 */
export function isTodo(value: unknown): value is TodoValue {
  return typeof value === "string" && value.trim() === TODO_VALUE;
}

/**
 * Returns true when a value is defined, non-null, not "TODO", and (for strings) non-empty.
 */
export function isPresent<T>(value: MaybeTodo<T> | null | undefined): value is T {
  if (value === null || value === undefined || isTodo(value)) {
    return false;
  }

  if (typeof value === "string" && value.trim().length === 0) {
    return false;
  }

  return true;
}

/**
 * Normalizes a missing or "TODO" value to undefined so UI code can hide it cleanly.
 */
export function resolveOptional<T>(
  value: MaybeTodo<T> | null | undefined,
): T | undefined {
  return isPresent(value) ? value : undefined;
}

/**
 * Returns the resolved value when present, or the quiet fallback otherwise.
 */
export function resolveOrFallback<T>(
  value: MaybeTodo<T> | null | undefined,
  fallback: T,
): T {
  return isPresent(value) ? value : fallback;
}

/**
 * Filters out null, undefined, empty strings, and "TODO" entries from an array.
 */
export function filterPresent<T>(
  values: ReadonlyArray<MaybeTodo<T> | null | undefined>,
): T[] {
  return values.filter((value): value is T => isPresent(value));
}

/**
 * Joins truthy class names without external helper dependencies.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
