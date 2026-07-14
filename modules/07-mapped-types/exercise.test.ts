import { describe, expectTypeOf, it } from "vitest";
import type { Mutable, Nullable, OmitByType, PickByType } from "./exercise";

interface Sample {
  readonly id: number;
  name: string;
  active: boolean;
  tag?: string;
}

describe("Nullable", () => {
  it("adds | null to every property's value type", () => {
    expectTypeOf<Nullable<Sample>>().toEqualTypeOf<{
      readonly id: number | null;
      name: string | null;
      active: boolean | null;
      tag?: string | null;
    }>();
  });

  it("preserves the readonly modifier from the source type", () => {
    const n: Nullable<Sample> = { id: 1, name: "a", active: true, tag: null };
    // @ts-expect-error id is still readonly, Nullable didn't touch modifiers
    n.id = 2;
  });
});

describe("Mutable", () => {
  it("keeps the same value types", () => {
    expectTypeOf<Mutable<Sample>>().toEqualTypeOf<{
      id: number;
      name: string;
      active: boolean;
      tag?: string;
    }>();
  });

  it("strips readonly so properties can be reassigned", () => {
    const m: Mutable<Sample> = { id: 1, name: "a", active: true };
    m.id = 2; // must compile: readonly is gone
  });
});

describe("OmitByType", () => {
  it("drops properties whose value type matches Excluded", () => {
    expectTypeOf<OmitByType<Sample, boolean | number>>().toEqualTypeOf<{
      name: string;
      tag?: string;
    }>();
  });
});

describe("PickByType", () => {
  it("keeps only properties whose value type matches Included", () => {
    expectTypeOf<PickByType<Sample, string | undefined>>().toEqualTypeOf<{
      name: string;
      tag?: string;
    }>();
  });
});
