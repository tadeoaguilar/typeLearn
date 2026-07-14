import { describe, expect, expectTypeOf, it } from "vitest";
import { formatBook, joinWords, normalize, type Book } from "./exercise";

describe("Book type", () => {
  it("requires title, author, tags and makes year optional", () => {
    // If Book isn't shaped correctly, one of these two assignments won't compile.
    const withYear: Book = {
      title: "1984",
      author: "George Orwell",
      year: 1949,
      tags: ["dystopia"],
    };
    const withoutYear: Book = {
      title: "The Trial",
      author: "Franz Kafka",
      tags: ["absurdist"],
    };

    expectTypeOf<Book>().toHaveProperty("title").toEqualTypeOf<string>();
    expectTypeOf<Book>().toHaveProperty("author").toEqualTypeOf<string>();
    expectTypeOf<Book>().toHaveProperty("tags").toEqualTypeOf<string[]>();
    expectTypeOf<Book>().toHaveProperty("year").toEqualTypeOf<number | undefined>();

    expect(withYear.year).toBe(1949);
    expect(withoutYear.tags).toEqual(["absurdist"]);
  });
});

describe("formatBook", () => {
  const book: Book = {
    title: "Dune",
    author: "Frank Herbert",
    year: 1965,
    tags: ["scifi"],
  };

  it("includes the year by default", () => {
    expect(formatBook(book)).toBe("Dune by Frank Herbert (1965)");
  });

  it("omits the year when includeYear is false", () => {
    expect(formatBook(book, false)).toBe("Dune by Frank Herbert");
  });

  it("omits the year when the book has none, even if includeYear is true", () => {
    const noYear: Book = { title: "Untitled", author: "Anon", tags: [] };
    expect(formatBook(noYear, true)).toBe("Untitled by Anon");
  });
});

describe("joinWords", () => {
  it("joins any number of rest arguments with the separator", () => {
    expect(joinWords(", ", "a", "b", "c")).toBe("a, b, c");
  });

  it("returns an empty string when given no words", () => {
    expect(joinWords("-")).toBe("");
  });
});

describe("normalize overloads", () => {
  it("trims and lowercases a single string", () => {
    expect(normalize("  Hello ")).toBe("hello");
  });

  it("trims and lowercases every element of an array", () => {
    expect(normalize(["  Foo ", "BAR"])).toEqual(["foo", "bar"]);
  });

  it("returns the type matching the overload that was selected", () => {
    expectTypeOf(normalize("x")).toEqualTypeOf<string>();
    expectTypeOf(normalize(["x"])).toEqualTypeOf<string[]>();
  });
});
