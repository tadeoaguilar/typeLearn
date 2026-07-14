// Module 01 — Reference solution.
// Try the exercise yourself before reading this.

export interface Book {
  title: string;
  author: string;
  year?: number;
  tags: string[];
}

export function formatBook(book: Book, includeYear = true): string {
  const base = `${book.title} by ${book.author}`;
  if (includeYear && book.year !== undefined) {
    return `${base} (${book.year})`;
  }
  return base;
}

export function joinWords(separator: string, ...words: string[]): string {
  return words.join(separator);
}

export function normalize(input: string): string;
export function normalize(input: string[]): string[];
export function normalize(input: string | string[]): string | string[] {
  // Inside the implementation, `input` has the *union* of the overload
  // parameter types — TypeScript doesn't re-check each overload body
  // separately, so we narrow with a plain runtime check.
  if (typeof input === "string") {
    return input.trim().toLowerCase();
  }
  return input.map((word) => word.trim().toLowerCase());
}
