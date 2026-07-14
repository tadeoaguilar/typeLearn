import { describe, expect, expectTypeOf, it } from "vitest";
import {
  getOrDefault,
  longestOf,
  pluck,
  wrapPagination,
  type Pagination,
} from "./exercise";

const users = [
  { id: 1, name: "Ada" },
  { id: 2, name: "Grace" },
];

describe("pluck", () => {
  it("extracts a single key's values", () => {
    expect(pluck(users, "name")).toEqual(["Ada", "Grace"]);
    expect(pluck(users, "id")).toEqual([1, 2]);
  });

  it("infers T[K][] as the return type", () => {
    expectTypeOf(pluck(users, "name")).toEqualTypeOf<string[]>();
    expectTypeOf(pluck(users, "id")).toEqualTypeOf<number[]>();
  });
});

describe("getOrDefault", () => {
  it("returns the property when present", () => {
    const config = { timeout: 30 };
    expect(getOrDefault(config, "timeout", 10)).toBe(30);
  });

  it("returns the fallback when the property is undefined", () => {
    const config: { timeout: number | undefined } = { timeout: undefined };
    expect(getOrDefault(config, "timeout", 10)).toBe(10);
  });
});

describe("Pagination<T>", () => {
  it("defaults T to unknown when unspecified", () => {
    expectTypeOf<Pagination>().toEqualTypeOf<Pagination<unknown>>();
  });

  it("wrapPagination builds a correctly-shaped page", () => {
    const page = wrapPagination(users, 1, 10);
    expect(page).toEqual({ items: users, page: 1, pageSize: 10 });
    expectTypeOf(page).toEqualTypeOf<Pagination<{ id: number; name: string }>>();
  });
});

describe("longestOf", () => {
  it("returns whichever argument has greater .length", () => {
    expect(longestOf("abc", "de")).toBe("abc");
    expect(longestOf([1, 2], [1, 2, 3])).toEqual([1, 2, 3]);
  });
});
