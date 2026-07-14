import { describe, expectTypeOf, it } from "vitest";
import type { ElementType, Head, Last, Tail, UnwrapPromise } from "./exercise";

describe("ElementType", () => {
  it("extracts the element type of an array", () => {
    expectTypeOf<ElementType<string[]>>().toEqualTypeOf<string>();
  });

  it("returns T unchanged when T is not an array", () => {
    expectTypeOf<ElementType<number>>().toEqualTypeOf<number>();
  });
});

describe("UnwrapPromise", () => {
  it("unwraps a single Promise level", () => {
    expectTypeOf<UnwrapPromise<Promise<string>>>().toEqualTypeOf<string>();
  });

  it("returns non-Promise types unchanged", () => {
    expectTypeOf<UnwrapPromise<number>>().toEqualTypeOf<number>();
  });

  it("distributes over a union of Promises and plain values", () => {
    expectTypeOf<
      UnwrapPromise<Promise<string> | Promise<number> | boolean>
    >().toEqualTypeOf<string | number | boolean>();
  });
});

describe("Head / Tail", () => {
  it("Head extracts the first tuple element", () => {
    expectTypeOf<Head<[1, 2, 3]>>().toEqualTypeOf<1>();
  });

  it("Tail extracts the remaining tuple elements", () => {
    expectTypeOf<Tail<[1, 2, 3]>>().toEqualTypeOf<[2, 3]>();
  });
});

describe("Last", () => {
  it("extracts the last tuple element", () => {
    expectTypeOf<Last<[1, 2, 3]>>().toEqualTypeOf<3>();
  });

  it("works for a two-element tuple", () => {
    expectTypeOf<Last<["a", "b"]>>().toEqualTypeOf<"b">();
  });
});
