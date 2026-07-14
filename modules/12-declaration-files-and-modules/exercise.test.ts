import { describe, expect, expectTypeOf, it } from "vitest";
import { slugify, truncate } from "./exercise-lib";

describe("slugify", () => {
  it("lowercases, trims, and dashes non-alphanumeric runs", () => {
    expect(slugify("  Hello, World!  ")).toBe("hello-world");
  });

  it("has the correct type signature", () => {
    expectTypeOf(slugify).parameter(0).toEqualTypeOf<string>();
    expectTypeOf(slugify("x")).toEqualTypeOf<string>();
  });
});

describe("truncate", () => {
  it("leaves short strings untouched", () => {
    expect(truncate("hi", 10)).toBe("hi");
  });

  it("truncates long strings and appends an ellipsis", () => {
    expect(truncate("hello world", 6)).toBe("hello…");
  });

  it("has the correct type signature", () => {
    expectTypeOf(truncate).parameter(0).toEqualTypeOf<string>();
    expectTypeOf(truncate).parameter(1).toEqualTypeOf<number>();
    expectTypeOf(truncate("x", 1)).toEqualTypeOf<string>();
  });
});
