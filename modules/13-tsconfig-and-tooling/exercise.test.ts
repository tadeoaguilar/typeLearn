import { describe, expect, expectTypeOf, it } from "vitest";
import { getOrDefault, hasOwnKey, safeGet } from "./exercise";

describe("safeGet", () => {
  it("returns the element when the index is in range", () => {
    expect(safeGet([1, 2, 3], 1)).toBe(2);
  });

  it("returns undefined when the index is out of range", () => {
    expect(safeGet([1, 2, 3], 10)).toBeUndefined();
  });

  it("types the result as T | undefined", () => {
    expectTypeOf(safeGet([1, 2, 3], 1)).toEqualTypeOf<number | undefined>();
  });
});

describe("getOrDefault", () => {
  it("returns the element when present", () => {
    expect(getOrDefault([1, 2, 3], 1, -1)).toBe(2);
  });

  it("returns the fallback when out of range", () => {
    expect(getOrDefault([1, 2, 3], 10, -1)).toBe(-1);
  });
});

describe("hasOwnKey", () => {
  it("is true for a key present with a real value", () => {
    expect(hasOwnKey({ timeout: 30 }, "timeout")).toBe(true);
  });

  it("is true for a key explicitly set to undefined", () => {
    expect(hasOwnKey({ timeout: undefined }, "timeout")).toBe(true);
  });

  it("is false for a key that was never set", () => {
    expect(hasOwnKey({}, "timeout")).toBe(false);
  });
});
