import { describe, expectTypeOf, it } from "vitest";
import type { ButtonVariant, EventName, ExtractPrefix, Setters } from "./exercise";

describe("EventName", () => {
  it("capitalizes and prefixes with 'on'", () => {
    expectTypeOf<EventName<"click">>().toEqualTypeOf<"onClick">();
    expectTypeOf<EventName<"submit">>().toEqualTypeOf<"onSubmit">();
  });
});

describe("ButtonVariant", () => {
  it("is the cross product of size and kind unions", () => {
    expectTypeOf<ButtonVariant>().toEqualTypeOf<
      | "primary-sm"
      | "primary-md"
      | "primary-lg"
      | "secondary-sm"
      | "secondary-md"
      | "secondary-lg"
    >();
  });
});

describe("Setters", () => {
  it("generates a set<Prop> method per property", () => {
    interface Person {
      name: string;
      age: number;
    }
    expectTypeOf<Setters<Person>>().toEqualTypeOf<{
      setName: (value: string) => void;
      setAge: (value: number) => void;
    }>();
  });
});

describe("ExtractPrefix", () => {
  it("extracts everything before the first colon", () => {
    expectTypeOf<ExtractPrefix<"users:id">>().toEqualTypeOf<"users">();
    expectTypeOf<ExtractPrefix<"a:b:c">>().toEqualTypeOf<"a">();
  });
});
