// Module 15 — Reference solution.
// Try the exercise yourself before reading this.

import {
  BooleanSchema,
  NumberSchema,
  Schema,
  StringSchema,
  ValidationError,
  type Infer,
} from "./lesson";

export class ObjectSchema<Shape extends Record<string, Schema<unknown>>> extends Schema<{
  [K in keyof Shape]: Infer<Shape[K]>;
}> {
  constructor(private readonly shape: Shape) {
    super();
  }

  parse(value: unknown): { [K in keyof Shape]: Infer<Shape[K]> } {
    if (typeof value !== "object" || value === null || Array.isArray(value)) {
      throw new ValidationError([], `expected object, got ${typeof value}`);
    }
    const input = value as Record<string, unknown>;
    const result = {} as { [K in keyof Shape]: Infer<Shape[K]> };
    for (const key of Object.keys(this.shape)) {
      const fieldSchema = this.shape[key];
      try {
        (result as Record<string, unknown>)[key] = fieldSchema?.parse(input[key]);
      } catch (error) {
        if (error instanceof ValidationError) {
          throw new ValidationError([key, ...error.path], error.reason);
        }
        throw error;
      }
    }
    return result;
  }
}

export class ArraySchema<Item extends Schema<unknown>> extends Schema<Array<Infer<Item>>> {
  constructor(private readonly item: Item) {
    super();
  }

  parse(value: unknown): Array<Infer<Item>> {
    if (!Array.isArray(value)) {
      throw new ValidationError([], `expected array, got ${typeof value}`);
    }
    return value.map((element, index) => {
      try {
        // `this.item` is statically only known as `Schema<unknown>` (Item's
        // constraint) — calling .parse on it returns `unknown`, not
        // `Infer<Item>`, even though that's what it really returns at
        // runtime. The compiler can't connect a generic constraint back to
        // Infer<Item> on its own; this assertion is the one place that gap
        // has to be bridged by hand.
        return this.item.parse(element) as Infer<Item>;
      } catch (error) {
        if (error instanceof ValidationError) {
          throw new ValidationError([index, ...error.path], error.reason);
        }
        throw error;
      }
    });
  }
}

export class OptionalSchema<Inner extends Schema<unknown>> extends Schema<
  Infer<Inner> | undefined
> {
  constructor(private readonly inner: Inner) {
    super();
  }

  parse(value: unknown): Infer<Inner> | undefined {
    if (value === undefined) {
      return undefined;
    }
    // Same gap as ArraySchema above: this.inner's static type only promises
    // `unknown` back from the constraint, not Infer<Inner>.
    return this.inner.parse(value) as Infer<Inner>;
  }
}

export const s = {
  string: (): StringSchema => new StringSchema(),
  number: (): NumberSchema => new NumberSchema(),
  boolean: (): BooleanSchema => new BooleanSchema(),
  object: <Shape extends Record<string, Schema<unknown>>>(shape: Shape): ObjectSchema<Shape> =>
    new ObjectSchema(shape),
  array: <Item extends Schema<unknown>>(item: Item): ArraySchema<Item> => new ArraySchema(item),
  optional: <Inner extends Schema<unknown>>(inner: Inner): OptionalSchema<Inner> =>
    new OptionalSchema(inner),
};

export { ValidationError, type Infer };
