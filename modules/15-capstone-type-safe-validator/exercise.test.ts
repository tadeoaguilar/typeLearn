import { describe, expect, expectTypeOf, it } from "vitest";
import { ValidationError, s, type Infer } from "./exercise";

describe("object schema", () => {
  const userSchema = s.object({
    name: s.string(),
    age: s.number(),
  });

  it("parses a matching object", () => {
    expect(userSchema.parse({ name: "Ada", age: 30 })).toEqual({
      name: "Ada",
      age: 30,
    });
  });

  it("rejects a non-object", () => {
    expect(() => userSchema.parse("not an object")).toThrow(ValidationError);
    expect(() => userSchema.parse(null)).toThrow(ValidationError);
    expect(() => userSchema.parse([1, 2, 3])).toThrow(ValidationError);
  });

  it("rejects a field with the wrong type and reports its path", () => {
    expect(() => userSchema.parse({ name: "Ada", age: "thirty" })).toThrow(
      "age: expected number, got string",
    );
  });

  it("infers the correct static type", () => {
    expectTypeOf<Infer<typeof userSchema>>().toEqualTypeOf<{
      name: string;
      age: number;
    }>();
  });
});

describe("nested object schema (recursion)", () => {
  const addressSchema = s.object({
    city: s.string(),
    zip: s.string(),
  });
  const personSchema = s.object({
    name: s.string(),
    address: addressSchema,
  });

  it("parses nested objects", () => {
    expect(
      personSchema.parse({ name: "Ada", address: { city: "London", zip: "E1" } }),
    ).toEqual({ name: "Ada", address: { city: "London", zip: "E1" } });
  });

  it("reports a dotted path for nested failures", () => {
    expect(() =>
      personSchema.parse({ name: "Ada", address: { city: "London", zip: 5 } }),
    ).toThrow("address.zip: expected string, got number");
  });

  it("infers nested static types", () => {
    expectTypeOf<Infer<typeof personSchema>>().toEqualTypeOf<{
      name: string;
      address: { city: string; zip: string };
    }>();
  });
});

describe("array schema", () => {
  const tagsSchema = s.array(s.string());

  it("parses an array of the item type", () => {
    expect(tagsSchema.parse(["a", "b", "c"])).toEqual(["a", "b", "c"]);
  });

  it("rejects a non-array", () => {
    expect(() => tagsSchema.parse("nope")).toThrow(ValidationError);
  });

  it("reports the index for an invalid element", () => {
    expect(() => tagsSchema.parse(["a", 2, "c"])).toThrow(
      "1: expected string, got number",
    );
  });

  it("works for arrays of objects", () => {
    const peopleSchema = s.array(s.object({ name: s.string() }));
    expect(peopleSchema.parse([{ name: "Ada" }, { name: "Grace" }])).toEqual([
      { name: "Ada" },
      { name: "Grace" },
    ]);
  });
});

describe("optional schema", () => {
  const profileSchema = s.object({
    name: s.string(),
    nickname: s.optional(s.string()),
  });

  it("allows the field to be omitted", () => {
    expect(profileSchema.parse({ name: "Ada" })).toEqual({ name: "Ada" });
  });

  it("validates the field when present", () => {
    expect(profileSchema.parse({ name: "Ada", nickname: "The Countess" })).toEqual({
      name: "Ada",
      nickname: "The Countess",
    });
  });

  it("rejects the field when present with the wrong type", () => {
    expect(() => profileSchema.parse({ name: "Ada", nickname: 42 })).toThrow(
      ValidationError,
    );
  });

  it("infers the field's value type as possibly undefined", () => {
    // Note: this ObjectSchema's mapped type doesn't add a `?` modifier for
    // optional fields — the key is always present, its value can be
    // undefined. (Making the key itself optional is a nice stretch exercise:
    // split Shape's keys into two mapped types with `as` key remapping based
    // on `undefined extends Infer<Shape[K]>`, and intersect them.)
    expectTypeOf<Infer<typeof profileSchema>>().toEqualTypeOf<{
      name: string;
      nickname: string | undefined;
    }>();
  });
});
