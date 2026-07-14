// Module 05 — Exercise
//
// These exercises are pure type-level code — there's no runtime logic to
// implement, just type aliases. The tests check them with expectTypeOf.

// TODO 1: Implement IsNever<T>, true if T is exactly `never`, false otherwise.
// Careful: `T extends never` distributes and behaves unexpectedly when T
// itself is `never` (the union being distributed over is empty). Wrap both
// sides in a one-element tuple to compare `never` as a single unit instead.
export type IsNever<T> = unknown; // <-- replace

// TODO 2: Implement MyNonNullable<T> — removes `null` and `undefined` from T.
// (This is a distributive conditional type: works member-by-member over a
// union, same shape as MyExclude in the lesson.)
export type MyNonNullable<T> = unknown; // <-- replace

// TODO 3: Implement MyExclude<T, U> and MyExtract<T, U> yourself (don't
// import the real ones) — same definitions as the lesson, typed from scratch.
export type MyExclude<T, U> = unknown; // <-- replace
export type MyExtract<T, U> = unknown; // <-- replace

// TODO 4: Implement Stringify<T> — a NON-distributive conditional type that
// turns any type into the literal string "array" | "single", based on
// whether the whole input type is an array type or not. Use the `[T]`
// wrapper so a union input is treated as one unit, not distributed.
//   Stringify<number[]>            -> "array"
//   Stringify<string>              -> "single"
//   Stringify<string | number[]>   -> "single"  (a union isn't itself an array)
export type Stringify<T> = unknown; // <-- replace
