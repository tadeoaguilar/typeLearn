# 04 — Generic Constraints & Defaults

Plain `<T>` places no requirements on `T` at all — inside the function body,
all you can do with a value of type `T` is pass it around, because the
compiler can't assume it has any particular property or method. Constraints
fix that.

## `extends` constrains what `T` can be

```ts
function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b; // .length is guaranteed to exist
}

longest("abc", "de");        // ok — string has .length
longest([1, 2], [1, 2, 3]);  // ok — arrays have .length
// longest(3, 4);             // Error: number has no .length
```

The constraint is a *promise* to the compiler: "whatever `T` ends up being,
it will at least have this shape." That unlocks operations inside the
function body that would otherwise be unsafe.

## `keyof` constraints — the "safe property access" pattern

```ts
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { id: 1, name: "Ada" };
getProperty(user, "name"); // ok, inferred return type string
// getProperty(user, "email"); // Error: "email" is not a key of user's type
```

`K extends keyof T` means "K is one of T's actual property names" — and
`T[K]` (an **indexed access type**) reads off the exact type of that
property. This pair is the standard way to write a type-safe "get a
property by name" function; without the constraint, `key` would have to be
`string`, and `T[K]`/`obj[key]` wouldn't type-check at all (T has no index
signature).

## Default type parameters

Like default function parameters, but for type parameters — used when a
generic type is *usually* instantiated the same way:

```ts
interface ApiResponse<T = unknown> {
  data: T;
  status: number;
}

type Loose = ApiResponse;          // T defaults to unknown
type Strict = ApiResponse<User>;   // T explicitly provided
```

Defaults are also how you make an older generic type backward-compatible
when you add a new type parameter to it later — existing usages that don't
pass the new parameter keep working.

## Combining constraint + default

```ts
interface Container<T extends object = {}> {
  value: T;
}
```

The constraint says "T must be an object type"; the default says "if you
don't specify one, use `{}`." Both can appear together, in that order
(`<T extends Constraint = Default>`).

## Constraints change inference, not just validation

A constraint isn't just a runtime-style guard — it changes what the
compiler can *infer* and *narrow* inside the generic function, which matters
a lot once you get to conditional types (module 05) and `infer` (module 06):
inference only "sees" what the constraint promises, nothing more.

## What to do

Fill in `exercise.ts`, then:

```bash
npx vitest run modules/04-generics-constraints-defaults
npx vitest run --typecheck modules/04-generics-constraints-defaults
```
