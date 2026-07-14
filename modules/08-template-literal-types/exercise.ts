// Module 08 — Exercise

// TODO 1: Implement EventName<T> — turns "click" into "onClick".
export type EventName<T extends string> = unknown; // <-- replace

// TODO 2: Implement ButtonVariant — the cross product of two literal unions:
// "primary" | "secondary" combined with "sm" | "md" | "lg", joined by "-".
// e.g. "primary-sm", "secondary-lg", etc. (6 combinations total)
export type ButtonVariant = unknown; // <-- replace

// TODO 3: Implement Setters<T> — for every property K in T, produce a
// `set${Capitalize<K>}` method that takes T[K] and returns void.
export type Setters<T> = unknown; // <-- replace

// TODO 4: Implement ExtractPrefix<T> — given a string containing a colon,
// extract everything BEFORE the (first) colon.
//   ExtractPrefix<"users:id"> -> "users"
//   ExtractPrefix<"a:b:c">    -> "a"  (matches up to the first colon)
export type ExtractPrefix<T extends string> = unknown; // <-- replace
