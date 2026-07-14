# 15 — Capstone: A Type-Safe Schema Validator

You're going to build a small, working version of what libraries like Zod
do: define a *runtime* validator once, and get a fully-precise *static*
TypeScript type for free, inferred from that same definition — no separate
`interface` to keep in sync by hand.

```ts
const userSchema = s.object({
  name: s.string(),
  age: s.number(),
  tags: s.array(s.string()),
  nickname: s.optional(s.string()),
});

type User = Infer<typeof userSchema>;
// { name: string; age: number; tags: string[]; nickname: string | undefined }

const user = userSchema.parse(someUnknownValue); // validated AND typed as User
```

(The exercise's `ObjectSchema` uses one straightforward mapped type, so an
optional field's key is always present with a possibly-`undefined` value,
rather than the key itself becoming `?`-optional. Making it a true optional
*key* is a nice stretch goal once the core exercise passes — see the note
in `exercise.test.ts`.)

This module deliberately pulls together nearly everything from modules
03–11: generics, `infer`, mapped types, recursive types, and a phantom-type
trick for connecting a runtime value to a compile-time type.

## The core idea: a phantom type

Every schema needs to carry *two* things: a way to validate a value at
runtime (`parse`), and the static type that validation produces. The
static type can't be *stored* anywhere at runtime — types don't exist at
runtime (module 00) — but it can be **named** in a property that's declared
and never actually assigned:

```ts
export abstract class Schema<T> {
  declare readonly _type: T; // phantom: exists only for the type checker
  abstract parse(value: unknown): T;
}
```

`_type` is never read or written by any real code. Its only job is to give
`T` — the type this schema validates to — a place to "live" on the class,
so a conditional type can pull it back out with `infer`:

```ts
export type Infer<S extends Schema<unknown>> = S extends Schema<infer T> ? T : never;
```

This is precisely the `infer` mechanic from module 06, applied to a class
instead of a function — `S extends Schema<infer T>` matches any `Schema`
instantiation and binds `T` to whatever type argument it was given.

## Building a primitive schema

```ts
export class StringSchema extends Schema<string> {
  parse(value: unknown): string {
    if (typeof value !== "string") {
      throw new ValidationError([], `expected string, got ${typeof value}`);
    }
    return value;
  }
}
```

`StringSchema extends Schema<string>` fixes `T = string` for this subclass
— so `Infer<StringSchema>` is `string`, and calling `.parse()` both
validates the value at runtime *and* narrows its static type, because
`parse`'s declared return type is `string`.

This module's `lesson.ts` fully implements `Schema`, `ValidationError`,
`Infer`, and the three primitive schemas (`string`/`number`/`boolean`) —
read it end to end before starting the exercise, which builds the
*composite* schemas (`object`, `array`, `optional`) on top.

## The interesting part: `ObjectSchema`

An object schema is built from a **shape** — a plain object whose values
are themselves schemas — and its inferred type has to walk that shape with
a mapped type (module 07), inferring each field independently:

```ts
export class ObjectSchema<Shape extends Record<string, Schema<unknown>>> extends Schema<{
  [K in keyof Shape]: Infer<Shape[K]>;
}> {
  constructor(private shape: Shape) {
    super();
  }

  parse(value: unknown): { [K in keyof Shape]: Infer<Shape[K]> } {
    // validate value is a plain object, then for each key, call
    // this.shape[key].parse(value[key]) — recursing into nested schemas
    // naturally, since a shape value can itself be an ObjectSchema.
  }
}
```

Nesting falls out for free: if one of `Shape`'s values is itself an
`ObjectSchema`, calling `.parse()` on it recurses — this is the same
"recursion is just regular composition" idea from module 09, just at
runtime instead of purely at the type level.

## A real gotcha you'll hit: constraints don't carry `Infer`

Inside `ArraySchema<Item>` or `OptionalSchema<Inner>`, calling
`this.item.parse(element)` returns `unknown`, not `Infer<Item>` — even
though you know that's what it really produces at runtime. `Item` is only
statically known by its constraint (`Schema<unknown>`), and method calls on
a generically-constrained value resolve using the *constraint's* declared
types, not the specific instantiation `Infer<Item>` describes. The compiler
can't connect a generic constraint back to a conditional type that extracts
from it — that connection is true by construction, but not provable to the
checker, so you have to assert it by hand at exactly that boundary:
`this.item.parse(element) as Infer<Item>`. This is a real, common pattern
in schema/validation libraries, not a sign you did something wrong.

## What to do

Read `lesson.ts` in full first. Then fill in `exercise.ts`:
`ObjectSchema`, `ArraySchema`, `OptionalSchema`, and the `s` convenience
object that ties every schema constructor together (`s.string()`,
`s.object({...})`, etc. — mirroring how you'd actually use a real schema
library). Then:

```bash
npx vitest run modules/15-capstone-type-safe-validator
npx vitest run --typecheck modules/15-capstone-type-safe-validator
```
