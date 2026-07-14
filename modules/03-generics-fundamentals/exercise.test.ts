import { describe, expect, expectTypeOf, it } from "vitest";
import {
  Stack,
  last,
  makePair,
  mapArray,
  wrapInArray,
  type KeyValuePair,
} from "./exercise";

describe("wrapInArray", () => {
  it("wraps a value in a single-element array", () => {
    expect(wrapInArray(5)).toEqual([5]);
    expect(wrapInArray("x")).toEqual(["x"]);
  });

  it("preserves the element type in the return type", () => {
    expectTypeOf(wrapInArray(5)).toEqualTypeOf<number[]>();
    expectTypeOf(wrapInArray("x")).toEqualTypeOf<string[]>();
  });
});

describe("last", () => {
  it("returns the last element", () => {
    expect(last([1, 2, 3])).toBe(3);
  });

  it("returns undefined for an empty array", () => {
    expect(last([])).toBeUndefined();
  });

  it("infers T | undefined as the return type", () => {
    expectTypeOf(last([1, 2, 3])).toEqualTypeOf<number | undefined>();
  });
});

describe("KeyValuePair / makePair", () => {
  it("constructs a pair with the right runtime shape", () => {
    expect(makePair("age", 30)).toEqual({ key: "age", value: 30 });
  });

  it("infers K and V independently", () => {
    expectTypeOf(makePair("age", 30)).toEqualTypeOf<KeyValuePair<string, number>>();
  });
});

describe("Stack<T>", () => {
  it("supports push/pop/peek/size", () => {
    const stack = new Stack<number>();
    expect(stack.size).toBe(0);
    stack.push(1);
    stack.push(2);
    expect(stack.size).toBe(2);
    expect(stack.peek()).toBe(2);
    expect(stack.pop()).toBe(2);
    expect(stack.size).toBe(1);
    expect(stack.pop()).toBe(1);
    expect(stack.pop()).toBeUndefined();
  });

  it("only accepts its own element type", () => {
    const stack = new Stack<string>();
    expectTypeOf(stack.push).parameter(0).toEqualTypeOf<string>();
    expectTypeOf(stack.pop()).toEqualTypeOf<string | undefined>();
  });
});

describe("mapArray", () => {
  it("maps each element with the callback", () => {
    expect(mapArray(["a", "bb", "ccc"], (s) => s.length)).toEqual([1, 2, 3]);
  });

  it("infers U from the callback's return type", () => {
    expectTypeOf(mapArray(["a", "bb"], (s) => s.length)).toEqualTypeOf<number[]>();
  });
});
