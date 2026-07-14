// Module 08 — Reference solution.
// Try the exercise yourself before reading this.

export type EventName<T extends string> = `on${Capitalize<T>}`;

export type ButtonVariant = `${"primary" | "secondary"}-${"sm" | "md" | "lg"}`;

export type Setters<T> = {
  [K in keyof T as `set${Capitalize<string & K>}`]: (value: T[K]) => void;
};

export type ExtractPrefix<T extends string> = T extends `${infer Prefix}:${string}`
  ? Prefix
  : never;
