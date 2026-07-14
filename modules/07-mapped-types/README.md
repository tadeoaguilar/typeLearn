# 07 — Mapped Types

A mapped type builds a new object type by iterating over another type's
keys — the type-level equivalent of `Object.keys(obj).map(...)`.

## The basic shape

```ts
type Optional<T> = { [K in keyof T]?: T[K] };

interface User { id: number; name: string }
type OptionalUser = Optional<User>; // { id?: number; name?: string }
```

`keyof T` produces a union of `T`'s property-name literal types; `K in
keyof T` iterates that union, binding `K` to each member in turn; `T[K]`
reads off that property's type (the indexed access type from module 04).

## Adding and removing modifiers

`readonly` and `?` can be added or explicitly removed with `+`/`-` prefixes
(`+` is the default and usually omitted):

```ts
type ReadonlyAll<T> = { readonly [K in keyof T]: T[K] };   // add readonly
type Mutable<T> = { -readonly [K in keyof T]: T[K] };       // strip readonly
type Concrete<T> = { [K in keyof T]-?: T[K] };              // strip optional
```

## Homomorphic mapped types preserve structure

A mapped type written as `{ [K in keyof T]: ... }` — iterating directly over
`keyof T` with no remapping — is called **homomorphic**: it automatically
carries over each property's existing `readonly`/`?` modifiers from `T`
unless you explicitly override them with `+`/`-`. This is also why
homomorphic mapped types correctly turn `T[]` into a mapped array and
`readonly T[]` into a mapped readonly array — they mirror the structure of
whatever they're given, not just plain objects.

## Key remapping with `as`

You can rename — or drop — keys during the mapping using an `as` clause:

```ts
type OmitByType<T, Excluded> = {
  [K in keyof T as T[K] extends Excluded ? never : K]: T[K];
};

interface Mixed { id: number; name: string; active: boolean }
type OnlyStrings = OmitByType<Mixed, number | boolean>; // { name: string }
```

Mapping a key to `never` drops it from the resulting type entirely — this
is the standard trick for filtering keys by some condition on their value
type. Combined with template literal types (next module), `as` can also
*transform* key names, e.g. turning `name` into `getName`.

## What to do

Fill in `exercise.ts`, then:

```bash
npx vitest run modules/07-mapped-types
npx vitest run --typecheck modules/07-mapped-types
```
