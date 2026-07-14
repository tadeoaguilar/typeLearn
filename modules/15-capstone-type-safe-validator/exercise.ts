// Module 15 — Exercise
//
// Read lesson.ts first — it defines Schema, Infer, ValidationError, and the
// three primitive schemas this file builds on.

import {
  BooleanSchema,
  NumberSchema,
  Schema,
  StringSchema,
  ValidationError,
  type Infer,
} from "./lesson";

// TODO 1: Implement ObjectSchema<Shape>. Shape is a record of field name ->
// schema; the inferred type is a mapped type over Shape using Infer.
//
// parse should:
//   - reject non-objects (including null and arrays) with a ValidationError
//   - for each key in the shape, parse `value[key]` with that field's schema
//   - if a nested field throws a ValidationError, re-throw a NEW
//     ValidationError whose path is [key, ...error.path] (so errors report
//     e.g. "address.zip: expected string, got number") — keep error.reason
export class ObjectSchema<Shape extends Record<string, Schema<unknown>>> extends Schema<{
  [K in keyof Shape]: Infer<Shape[K]>;
}> {
  constructor(private readonly shape: Shape) {
    super();
  }

  parse(value: unknown): { [K in keyof Shape]: Infer<Shape[K]> } {
    throw new Error("not implemented");
  }
}

// TODO 2: Implement ArraySchema<Item>. Same re-throw-with-path idea as
// ObjectSchema, but the path segment is the numeric index.
export class ArraySchema<Item extends Schema<unknown>> extends Schema<Array<Infer<Item>>> {
  constructor(private readonly item: Item) {
    super();
  }

  parse(value: unknown): Array<Infer<Item>> {
    throw new Error("not implemented");
  }
}

// TODO 3: Implement OptionalSchema<Inner> — undefined passes through as-is,
// anything else is delegated to the inner schema.
export class OptionalSchema<Inner extends Schema<unknown>> extends Schema<
  Infer<Inner> | undefined
> {
  constructor(private readonly inner: Inner) {
    super();
  }

  parse(value: unknown): Infer<Inner> | undefined {
    throw new Error("not implemented");
  }
}

// TODO 4: Implement the `s` convenience object used to build schemas, e.g.
// s.object({ name: s.string() }). Each factory just constructs the
// corresponding schema class.
export const s = {
  string: (): StringSchema => {
    throw new Error("not implemented");
  },
  number: (): NumberSchema => {
    throw new Error("not implemented");
  },
  boolean: (): BooleanSchema => {
    throw new Error("not implemented");
  },
  object: <Shape extends Record<string, Schema<unknown>>>(shape: Shape): ObjectSchema<Shape> => {
    throw new Error("not implemented");
  },
  array: <Item extends Schema<unknown>>(item: Item): ArraySchema<Item> => {
    throw new Error("not implemented");
  },
  optional: <Inner extends Schema<unknown>>(inner: Inner): OptionalSchema<Inner> => {
    throw new Error("not implemented");
  },
};

export { ValidationError, type Infer };
