# 08 — Template Literal Types

Template literal types apply JavaScript's template literal *syntax* to
types, letting you build, combine, and pattern-match string types at the
type level.

## The basic shape

```ts
type Greeting = `Hello, ${string}!`;

const ok: Greeting = "Hello, Ada!";      // matches the pattern
// const bad: Greeting = "Hi, Ada!";     // Error: doesn't match the pattern
```

`${string}` inside a template literal type means "any string fits here" —
it's a hole, not a literal. Use a specific literal or union instead of
`string` to constrain the hole.

## Unions inside a template literal type multiply out

```ts
type Corner = `${"top" | "bottom"}-${"left" | "right"}`;
// "top-left" | "top-right" | "bottom-left" | "bottom-right"
```

Every combination of the two unions gets generated — this is a genuine
cross product, computed entirely by the type checker with no runtime cost.

## Intrinsic string manipulation types

Built in, no import needed:

```ts
type A = Uppercase<"abc">;     // "ABC"
type B = Lowercase<"ABC">;     // "abc"
type C = Capitalize<"abc">;    // "Abc"
type D = Uncapitalize<"Abc">;  // "abc"
```

## Combining with mapped types: generating names

The real power shows up paired with the key-remapping `as` clause from
module 07:

```ts
type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};

interface Person { name: string; age: number }
type PersonGetters = Getters<Person>;
// { getName: () => string; getAge: () => number }
```

`string & K` is needed because `K` ranges over `keyof T`, which could in
principle include `symbol` or `number` keys — intersecting with `string`
narrows it to just the string-like keys template literals can accept.

## Pattern matching with `infer` inside a template literal

Just like `infer` can destructure an array or tuple shape (module 06), it
can destructure a *string* shape:

```ts
type ExtractParam<T extends string> = T extends `${string}:${infer Param}`
  ? Param
  : never;

type P = ExtractParam<"/users/:id">; // "id"
```

The pattern `${string}:${infer Param}` says "match anything, then a colon,
then bind everything after it to `Param`." You'll extend this to *multiple*
params using recursion in module 09 — a single `infer` site here only
grabs the segment after the last (or only) `:`.

## What to do

Fill in `exercise.ts`, then:

```bash
npx vitest run modules/08-template-literal-types
npx vitest run --typecheck modules/08-template-literal-types
```
