# 06 — `infer` and Distribution

`infer` is how you *extract* a piece of a type from inside a larger type,
within the `extends` clause of a conditional type. It's the single most
powerful piece of syntax in TypeScript's type system — nearly every
"advanced" library type (`ReturnType`, `Parameters`, `Awaited`, and so on)
is a conditional type with one or more `infer` sites.

## The mechanic

```ts
type ElementType<T> = T extends (infer U)[] ? U : T;

type A = ElementType<string[]>; // string
type B = ElementType<number>;   // number (not an array, falls through)
```

Read it as: "if `T` matches the *shape* `(infer U)[]` — some array type —
then bind whatever fills that array's element position to `U`, and return
`U`. Otherwise return `T` unchanged." `infer` declares a brand-new type
variable that's only usable in the "then" branch of the conditional.

## The classic example: `ReturnType`

```ts
type MyReturnType<T extends (...args: never[]) => unknown> = T extends (
  ...args: never[]
) => infer R
  ? R
  : never;

function greet() {
  return { message: "hi" };
}
type Greeting = MyReturnType<typeof greet>; // { message: string }
```

`infer R` sits exactly where the return type goes in the function shape
being matched against — the compiler binds `R` to whatever's actually
there. (You'll build the real `ReturnType`/`Parameters` yourself in
module 11 — this is just to show the mechanism.)

## Unwrapping a `Promise`

```ts
type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;

type A = UnwrapPromise<Promise<string>>; // string
type B = UnwrapPromise<number>;           // number (unchanged — not a Promise)
```

## Multiple `infer` sites — destructuring tuples at the type level

```ts
type Head<T extends unknown[]> = T extends [infer H, ...unknown[]] ? H : never;
type Tail<T extends unknown[]> = T extends [unknown, ...infer R] ? R : never;

type H = Head<[1, 2, 3]>; // 1
type R = Tail<[1, 2, 3]>; // [2, 3]
```

This is the foundation for recursive tuple-processing types (module 09) —
peel off the head, recurse on the tail, until the tuple is empty.

## `infer` + distribution combine

Because conditional types over naked type parameters distribute (module
05), `infer` inside a distributive conditional type runs *per union member*:

```ts
type UnwrapPromise2<T> = T extends Promise<infer U> ? U : T;
type Result = UnwrapPromise2<Promise<string> | Promise<number> | boolean>;
// Distributes to: UnwrapPromise2<Promise<string>> | UnwrapPromise2<Promise<number>> | UnwrapPromise2<boolean>
// = string | number | boolean
```

## A note on variance (just a heads-up — module 10 covers this properly)

If the same `infer` variable appears in more than one place and those places
disagree, TypeScript combines the candidates differently depending on
whether the position is covariant (return-type-like: union) or
contravariant (parameter-type-like: intersection). You don't need this now
— just know it exists so it's not a surprise later.

## What to do

Fill in `exercise.ts`, then:

```bash
npx vitest run modules/06-infer-and-distribution
npx vitest run --typecheck modules/06-infer-and-distribution
```
