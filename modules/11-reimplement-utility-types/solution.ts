// Module 11 — Reference solution.
// Try the exercise yourself before reading this.

export type MyPartial<T> = { [P in keyof T]?: T[P] };
export type MyRequired<T> = { [P in keyof T]-?: T[P] };

export type MyPick<T, K extends keyof T> = { [P in K]: T[P] };
export type MyOmit<T, K extends PropertyKey> = MyPick<T, Exclude<keyof T, K>>;

export type MyRecord<K extends PropertyKey, V> = { [P in K]: V };

export type MyReturnType<T extends (...args: never[]) => unknown> = T extends (
  ...args: never[]
) => infer R
  ? R
  : never;

export type MyParameters<T extends (...args: never[]) => unknown> = T extends (
  ...args: infer P
) => unknown
  ? P
  : never;
