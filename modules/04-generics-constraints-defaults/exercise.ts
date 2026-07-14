// Module 04 — Exercise

// TODO 1: Implement pluck — given an array of objects and a key, return an
// array of just that key's values. Constrain K to keyof T so `item[key]`
// type-checks and the return type is precise.
export function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {
  throw new Error("not implemented");
}

// TODO 2: Implement getOrDefault — like getProperty, but returns a fallback
// value when the looked-up property is `undefined`.
export function getOrDefault<T, K extends keyof T>(
  obj: T,
  key: K,
  fallback: NonNullable<T[K]>,
): NonNullable<T[K]> {
  throw new Error("not implemented");
}

// TODO 3: Define a generic interface Pagination<T> with:
//   items: T[]
//   page: number
//   pageSize: number
// Give T a default of `unknown` so `Pagination` (no type argument) still compiles.
export interface Pagination<T = unknown> {
  // TODO: fields
}

// TODO 4: Implement wrapPagination using the interface above.
export function wrapPagination<T>(
  items: T[],
  page: number,
  pageSize: number,
): Pagination<T> {
  throw new Error("not implemented");
}

// TODO 5: Implement longestOf, constrained so `.length` is guaranteed to exist.
export function longestOf<T extends { length: number }>(a: T, b: T): T {
  throw new Error("not implemented");
}
