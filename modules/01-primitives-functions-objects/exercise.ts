// Module 01 — Exercise
//
// Fill in every TODO. Run:
//   npx vitest run modules/01-primitives-functions-objects
//   npx vitest typecheck --run modules/01-primitives-functions-objects

// TODO 1: Define a `Book` type with:
//   title: string
//   author: string
//   year?: number       (optional — not every book record has one)
//   tags: string[]
export type Book = unknown; // <-- replace `unknown` with the real shape

// TODO 2: Implement formatBook. `includeYear` defaults to `true`.
// - If includeYear is true and book.year is set, return `"${title} by ${author} (${year})"`.
// - Otherwise return `"${title} by ${author}"`.
export function formatBook(book: Book, includeYear = true): string {
  throw new Error("not implemented");
}

// TODO 3: Implement joinWords using a rest parameter.
// joinWords(", ", "a", "b", "c") should return "a, b, c".
// joinWords("-") with no words should return "".
export function joinWords(separator: string, ...words: string[]): string {
  throw new Error("not implemented");
}

// TODO 4: Implement `normalize` using overloads:
// - normalize(input: string): string        -> trims and lowercases the string
// - normalize(input: string[]): string[]    -> trims and lowercases every element
//
// Declare both overload signatures, then a single implementation signature
// and body that satisfies both.
export function normalize(input: string): string;
export function normalize(input: string[]): string[];
export function normalize(input: string | string[]): string | string[] {
  throw new Error("not implemented");
}
