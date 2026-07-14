// Module 15 — Capstone: core infrastructure + primitive schemas.
// Read this file in full before starting exercise.ts.

export class ValidationError extends Error {
  constructor(
    public readonly path: (string | number)[],
    public readonly reason: string,
  ) {
    super(path.length > 0 ? `${path.join(".")}: ${reason}` : reason);
    this.name = "ValidationError";
  }
}

// ---------------------------------------------------------------------------
// The phantom type: `_type` is declared, never assigned, and never read at
// runtime. It exists purely so `Infer<S>` has somewhere to `infer` from.
// ---------------------------------------------------------------------------

export abstract class Schema<T> {
  declare readonly _type: T;
  abstract parse(value: unknown): T;
}

export type Infer<S extends Schema<unknown>> = S extends Schema<infer T> ? T : never;

// ---------------------------------------------------------------------------
// Primitive schemas
// ---------------------------------------------------------------------------

export class StringSchema extends Schema<string> {
  parse(value: unknown): string {
    if (typeof value !== "string") {
      throw new ValidationError([], `expected string, got ${typeof value}`);
    }
    return value;
  }
}

export class NumberSchema extends Schema<number> {
  parse(value: unknown): number {
    if (typeof value !== "number" || Number.isNaN(value)) {
      throw new ValidationError([], `expected number, got ${typeof value}`);
    }
    return value;
  }
}

export class BooleanSchema extends Schema<boolean> {
  parse(value: unknown): boolean {
    if (typeof value !== "boolean") {
      throw new ValidationError([], `expected boolean, got ${typeof value}`);
    }
    return value;
  }
}

// ---------------------------------------------------------------------------
// Usage
// ---------------------------------------------------------------------------

const nameSchema = new StringSchema();
const name = nameSchema.parse("Ada"); // name: string, validated at runtime
console.log(name);

type NameType = Infer<typeof nameSchema>; // string
const anotherName: NameType = "Grace";
console.log(anotherName);

try {
  nameSchema.parse(42);
} catch (error) {
  if (error instanceof ValidationError) {
    console.log(error.message); // "expected string, got number"
  }
}
