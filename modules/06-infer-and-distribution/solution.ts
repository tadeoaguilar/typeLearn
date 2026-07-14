// Module 06 — Reference solution.
// Try the exercise yourself before reading this.

export type ElementType<T> = T extends (infer U)[] ? U : T;

export type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;

export type Head<T extends unknown[]> = T extends [infer H, ...unknown[]] ? H : never;
export type Tail<T extends unknown[]> = T extends [unknown, ...infer R] ? R : never;

export type Last<T extends unknown[]> = T extends [...unknown[], infer L] ? L : never;
