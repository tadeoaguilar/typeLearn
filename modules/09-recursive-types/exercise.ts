// Module 09 — Exercise
//
// Pure type-level exercises.

// TODO 1: Implement DeepPartial<T> — recursively makes every property (at
// every nesting level) optional. Non-object types (string, number, etc.)
// pass through unchanged — that's your recursion's base case.
export type DeepPartial<T> = unknown; // <-- replace

// TODO 2: Implement DeepReadonly<T> — recursively makes every property (at
// every nesting level) readonly.
export type DeepReadonly<T> = unknown; // <-- replace

// TODO 3: Implement TupleToUnion<T> — the union of a tuple's element types.
export type TupleToUnion<T extends readonly unknown[]> = unknown; // <-- replace

// TODO 4: Implement ExtractRouteParams<T> — recursively extracts every
// `:paramName` segment from a route string into a union of literal strings.
//   ExtractRouteParams<"/users/:id/posts/:postId"> -> "id" | "postId"
//   ExtractRouteParams<"/health">                  -> never
export type ExtractRouteParams<T extends string> = unknown; // <-- replace
