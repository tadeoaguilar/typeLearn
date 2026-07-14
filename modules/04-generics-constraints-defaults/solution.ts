// Module 04 — Reference solution.
// Try the exercise yourself before reading this.

export function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}

export function getOrDefault<T, K extends keyof T>(
  obj: T,
  key: K,
  fallback: NonNullable<T[K]>,
): NonNullable<T[K]> {
  const value = obj[key];
  return value ?? fallback;
}

export interface Pagination<T = unknown> {
  items: T[];
  page: number;
  pageSize: number;
}

export function wrapPagination<T>(
  items: T[],
  page: number,
  pageSize: number,
): Pagination<T> {
  return { items, page, pageSize };
}

export function longestOf<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}
