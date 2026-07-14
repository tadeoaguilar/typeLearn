# 05 — Conditional Types

A conditional type picks between two types based on an `extends`
relationship — the type-level equivalent of a ternary:

```ts
type IsString<T> = T extends string ? true : false;

type A = IsString<"hi">;  // true
type B = IsString<42>;    // false
```

Read `T extends U` here not as "is a subtype of" in the OOP inheritance
sense, but as **"is `T` assignable to `U`?"** — the same assignability
question the checker asks everywhere else, just used as a branch condition
instead of a pass/fail check.

## Distributive conditional types

This is the part that surprises people. When the checked type is a **naked
type parameter** (just `T`, not wrapped in something like `T[]` or `[T]`),
and you pass a *union* for `T`, the conditional type distributes over the
union — it's applied to each member separately, and the results are
unioned back together:

```ts
type ToArray<T> = T extends unknown ? T[] : never;

type Result = ToArray<string | number>;
// NOT (string | number)[]
// Actually: string[] | number[]
```

Mentally, `ToArray<string | number>` expands to
`ToArray<string> | ToArray<number>` = `string[] | number[]`. This is exactly
how the built-in `Exclude<T, U>` and `Extract<T, U>` work:

```ts
type Exclude<T, U> = T extends U ? never : T;
type Extract<T, U> = T extends U ? T : never;

type A = Exclude<"a" | "b" | "c", "a">; // "b" | "c"
type B = Extract<"a" | "b" | "c", "a" | "b">; // "a" | "b"
```

`Exclude` distributes over the union, checks each member against `U`, and
members that match collapse to `never` — which then disappears from the
resulting union, since `never` is the identity element for unions
(`X | never` is just `X`).

## Turning distribution off

Wrap both sides in a one-element tuple to stop distribution — now `T` isn't
naked, so the whole union is checked as a single unit instead of member by
member:

```ts
type ToArrayNonDistributive<T> = [T] extends [unknown] ? T[] : never;

type Result2 = ToArrayNonDistributive<string | number>;
// (string | number)[] — one array type, not a union of two array types
```

This distinction matters constantly once you start writing your own utility
types: "do I want this to apply per-member of a union, or to the union as a
whole?" is a design decision you make explicitly with the `[T]` wrapper.

## Chaining conditional types

Conditionals can chain like an `if / else if / else`:

```ts
type TypeName<T> = T extends string
  ? "string"
  : T extends number
    ? "number"
    : T extends boolean
      ? "boolean"
      : "object";
```

## What to do

Fill in `exercise.ts`, then:

```bash
npx vitest run modules/05-conditional-types
npx vitest run --typecheck modules/05-conditional-types
```
