// Module 05 — Reference solution.
// Try the exercise yourself before reading this.

export type IsNever<T> = [T] extends [never] ? true : false;

export type MyNonNullable<T> = T extends null | undefined ? never : T;

export type MyExclude<T, U> = T extends U ? never : T;
export type MyExtract<T, U> = T extends U ? T : never;

export type Stringify<T> = [T] extends [unknown[]] ? "array" : "single";
