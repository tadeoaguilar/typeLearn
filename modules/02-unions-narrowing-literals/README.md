# 02 — Unions, Narrowing, Literals

## Union types

A union `A | B` means "a value that is an `A` **or** a `B`." The compiler
only lets you call members/operations that are valid for *every* member of
the union, until you narrow it down:

```ts
function printId(id: string | number) {
  // id.toUpperCase(); // Error: toUpperCase doesn't exist on `number`
  console.log(id);
}
```

## Literal types

`"up"` isn't just typed `string` — it can be typed as the literal `"up"`,
a type with exactly one possible value. Combine several with `|` to get an
enum-like union without an actual `enum`:

```ts
type Direction = "up" | "down" | "left" | "right";
```

Widening bites people here: `let dir = "up"` infers `dir: string` (widened),
while `const dir = "up"` infers the literal type `"up"`. Function return
values and object properties widen too unless annotated — this is what
`as const` (below) is for.

## Narrowing

The compiler tracks control flow and narrows union types inside `if`/`switch`
branches, based on several kinds of runtime checks it understands:

- `typeof x === "string"` — narrows primitives
- `x instanceof Foo` — narrows classes
- `"prop" in x` — narrows object shapes by presence of a property
- equality checks (`x === "literal"`) — narrows literal unions
- custom **type predicates**: `function isCat(a: Animal): a is Cat { ... }`

## Discriminated unions

The single most useful pattern for modeling "one of several shapes" data:
give every member of the union a shared literal-typed property (often called
`kind`, `type`, or `tag`), and the compiler will narrow the *entire object*
just by checking that one property:

```ts
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2; // shape narrowed to the circle branch
    case "square":
      return shape.side ** 2; // shape narrowed to the square branch
  }
}
```

## Exhaustiveness checking

What happens if someone adds a new `Shape` variant and forgets to update
`area`? Without help, it silently falls through. The standard trick: give the
`switch` a `default` branch that assigns the (by-then-narrowed-to-nothing)
value to a variable typed `never`. If any variant is unhandled, that
assignment fails to compile — you find out *at compile time*, not at 2am in
production:

```ts
function assertNever(x: never): never {
  throw new Error(`Unhandled case: ${JSON.stringify(x)}`);
}

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.side ** 2;
    default:
      return assertNever(shape); // compile error if a variant is missing
  }
}
```

## `as const`

`as const` locks a literal to its narrowest possible type instead of widening
it, and makes arrays/objects deeply `readonly`:

```ts
const statuses = ["pending", "active", "done"] as const;
// type: readonly ["pending", "active", "done"]

type Status = (typeof statuses)[number];
// type Status = "pending" | "active" | "done"
```

This `as const` + indexed-access pattern is how you derive a union type from
a single array of allowed values, instead of maintaining the array and the
type separately.

## What to do

Fill in `exercise.ts`, then:

```bash
npx vitest run modules/02-unions-narrowing-literals
npx vitest run --typecheck modules/02-unions-narrowing-literals
```
