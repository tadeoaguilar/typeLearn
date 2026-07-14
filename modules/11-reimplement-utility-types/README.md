# 11 — Reimplement the Built-in Utility Types

TypeScript ships a set of "utility types" (`Partial`, `Pick`, `Omit`,
`Record`, `ReturnType`, `Parameters`, and more) that you've probably already
used. None of them are magic — every one is a small mapped type or
conditional type using exactly the tools from modules 03–08. Rebuilding
them from scratch is the best way to confirm you actually understand those
tools, not just their syntax.

You'll find the *real* definitions in TypeScript's own `lib.es5.d.ts` (open
`node_modules/typescript/lib/lib.es5.d.ts` and search for `type Partial`) —
feel free to peek there after you've tried it yourself.

## `Partial<T>` and `Required<T>`

A homomorphic mapped type (module 07) that adds or strips the `?` modifier:

```ts
type Partial<T> = { [P in keyof T]?: T[P] };
type Required<T> = { [P in keyof T]-?: T[P] };
```

## `Pick<T, K>` and `Omit<T, K>`

`Pick` iterates over a *subset* of `T`'s keys (constrained with `K extends
keyof T`, module 04) instead of all of them. `Omit` is defined *in terms of*
`Pick` and `Exclude` (module 05) — there's no separate mapped type needed:

```ts
type Pick<T, K extends keyof T> = { [P in K]: T[P] };
type Omit<T, K extends PropertyKey> = Pick<T, Exclude<keyof T, K>>;
```

(`PropertyKey` is TypeScript's built-in alias for `string | number | symbol`
— every possible object key type. `Omit`'s `K` isn't constrained to `keyof T`
because it's meant to accept keys that *aren't* in `T` too, without erroring.)

`Omit`'s definition is worth sitting with: "omit K from T" is defined as
"pick from T only the keys that remain after excluding K from T's keys." No
new mechanism — just composition of two things you already built.

## `Record<K, V>`

Builds an object type from a union of allowed keys, all mapped to the same
value type:

```ts
type Record<K extends PropertyKey, V> = { [P in K]: V };
```

## `ReturnType<T>` and `Parameters<T>`

Both use `infer` (module 06) to pull a piece out of a function type:

```ts
type ReturnType<T extends (...args: never[]) => unknown> =
  T extends (...args: never[]) => infer R ? R : never;

type Parameters<T extends (...args: never[]) => unknown> =
  T extends (...args: infer P) => unknown ? P : never;
```

`Parameters` infers the *entire parameter list* as a tuple in one shot —
`infer P` where `P` sits in a rest-parameter position captures all the
parameter types together, not just one.

## What to do

Fill in `exercise.ts`, then:

```bash
npx vitest run modules/11-reimplement-utility-types
npx vitest run --typecheck modules/11-reimplement-utility-types
```
