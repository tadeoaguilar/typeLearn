import { describe, expectTypeOf, it } from "vitest";
import type {
  IsNever,
  MyExclude,
  MyExtract,
  MyNonNullable,
  Stringify,
} from "./exercise";

describe("IsNever", () => {
  it("is true for never and false for anything else", () => {
    expectTypeOf<IsNever<never>>().toEqualTypeOf<true>();
    expectTypeOf<IsNever<string>>().toEqualTypeOf<false>();
    expectTypeOf<IsNever<undefined>>().toEqualTypeOf<false>();
  });
});

describe("MyNonNullable", () => {
  it("strips null and undefined from a union", () => {
    expectTypeOf<MyNonNullable<string | null | undefined>>().toEqualTypeOf<string>();
    expectTypeOf<MyNonNullable<number | null>>().toEqualTypeOf<number>();
    expectTypeOf<MyNonNullable<boolean>>().toEqualTypeOf<boolean>();
  });
});

describe("MyExclude / MyExtract", () => {
  it("MyExclude removes matching union members", () => {
    expectTypeOf<MyExclude<"a" | "b" | "c", "a">>().toEqualTypeOf<"b" | "c">();
  });

  it("MyExtract keeps only matching union members", () => {
    expectTypeOf<MyExtract<"a" | "b" | "c", "a" | "b">>().toEqualTypeOf<"a" | "b">();
  });
});

describe("Stringify", () => {
  it("classifies array types as 'array'", () => {
    expectTypeOf<Stringify<number[]>>().toEqualTypeOf<"array">();
  });

  it("classifies non-array types as 'single'", () => {
    expectTypeOf<Stringify<string>>().toEqualTypeOf<"single">();
  });

  it("does not distribute over unions (treats the whole union as one unit)", () => {
    expectTypeOf<Stringify<string | number[]>>().toEqualTypeOf<"single">();
  });
});
