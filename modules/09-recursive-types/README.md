# 09 — Recursive Types

Type aliases, conditional types, and mapped types can all reference
themselves — the type-level equivalent of a recursive function. This is how
you handle arbitrarily nested data (JSON, deeply nested config objects,
multi-segment route strings) without knowing the depth ahead of time.

## Recursive mapped types: `DeepPartial`

```ts
type DeepPartial<T> = T extends object
  ? { [K in keyof T]?: DeepPartial<T[K]> }
  : T;

interface Config {
  server: { host: string; port: number };
  debug: boolean;
}

type PartialConfig = DeepPartial<Config>;
// { server?: { host?: string; port?: number }; debug?: boolean }
```

The `T extends object ? ... : T` guard is the base case: primitives (and
other non-object types) stop the recursion and are returned unchanged.
Without it, `DeepPartial<string>` would try to map over `string`'s keys,
which isn't what you want.

## A genuinely self-referential type: JSON

```ts
type Json = string | number | boolean | null | Json[] | { [key: string]: Json };
```

`Json` refers to itself twice in its own definition — once for arrays of
`Json`, once for objects whose values are `Json`. TypeScript is fine with
this as long as the reference isn't *immediately* circular (there's always
some real structure — a string, a number, `null` — that terminates any given
branch).

## Tuple-to-union

```ts
type TupleToUnion<T extends readonly unknown[]> = T[number];

type Colors = TupleToUnion<["red", "green", "blue"]>; // "red" | "green" | "blue"
```

This one isn't recursive by itself (`T[number]` reads off *every* element
position at once, as a union) — it's here because it's the building block
the exercise's recursive types are checked against.

## Recursive template literal types

Module 08 could only extract *one* route parameter with a single `infer`.
Recursion removes that limit:

```ts
type ExtractRouteParams<T extends string> =
  T extends `${string}:${infer Param}/${infer Rest}`
    ? Param | ExtractRouteParams<Rest>
    : T extends `${string}:${infer Param}`
      ? Param
      : never;

type Params = ExtractRouteParams<"/users/:id/posts/:postId">;
// "id" | "postId"
```

The first branch handles "there's more after this param" (peel off `Param`,
recurse on `Rest`); the second branch handles "this is the last param, no
more `/` after it"; the third (falling through both) means no `:` was found
at all.

## A practical limit

TypeScript's compiler enforces a recursion depth limit (raising
`error TS2589: Type instantiation is excessively deep` past roughly 50
levels for most recursive conditional types). For real-world nested data
this essentially never matters — but if you ever hit that error, it usually
means either genuinely unbounded recursion, or a type that should have had
a non-recursive base case and didn't.

## What to do

Fill in `exercise.ts`, then:

```bash
npx vitest run modules/09-recursive-types
npx vitest run --typecheck modules/09-recursive-types
```
