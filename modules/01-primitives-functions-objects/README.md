# 01 — Primitives, Functions, Objects

A fast warm-up. If you've used TypeScript before, skim `lesson.ts` and go
straight to the exercise — this module isn't trying to re-teach JavaScript,
just establish vocabulary the rest of the curriculum assumes.

## `type` vs `interface`

They overlap a lot, but three differences matter:

1. **Declaration merging.** Two `interface Foo` declarations with the same
   name merge into one. Two `type Foo` aliases with the same name are a
   compile error. Merging is occasionally useful (module 14 uses it to
   augment third-party types) and occasionally a footgun (accidental
   re-declaration silently merges instead of erroring).
2. **What they can name.** `type` can alias *anything* — unions,
   tuples, primitives, mapped types, conditional types. `interface` can only
   describe object/function shapes.
3. **Extending.** `interface` extends another interface with `extends`.
   `type` combines with `&` (intersection). They behave similarly for
   simple cases but diverge on conflicting members — intersections of
   incompatible property types silently produce `never` for that property,
   while conflicting `interface extends` is a compile error you see
   immediately.

**Convention used in this repo:** `interface` for object shapes you expect
to be `extend`ed or implemented by a class; `type` for everything else
(unions, tuples, function types, mapped/conditional types). This matches
common practice but is a style choice, not a technical requirement — most of
the time either works.

## Optional, default, and rest parameters

```ts
function greet(name: string, greeting?: string) {}   // greeting: string | undefined
function greet2(name: string, greeting = "Hello") {}  // greeting: string, defaults to "Hello"
function sum(...nums: number[]) {}                    // nums: number[]
```

`greeting?: string` and `greeting: string | undefined` look similar but
differ for callers: with `?`, the argument can be *omitted entirely*; with
an explicit union, the caller must pass something, even if that something is
literally `undefined`. This distinction gets sharper with
`exactOptionalPropertyTypes` on object properties — covered in module 13.

## Function overloads (a first look)

Sometimes a function's return type depends on which *shape* of arguments was
passed, in a way a single generic signature can't express cleanly. Overloads
declare multiple public call signatures backed by one implementation:

```ts
function parse(input: string): { kind: "string"; value: string };
function parse(input: number): { kind: "number"; value: number };
function parse(input: string | number): { kind: string; value: string | number } {
  return typeof input === "string"
    ? { kind: "string", value: input }
    : { kind: "number", value: input };
}
```

Callers only ever see the specific overload signatures, never the
implementation signature. Overloads are a blunt tool — reach for generics
(module 03) first if the relationship between input and output type is
regular; use overloads when it's genuinely case-by-case.

## What to do

Open `exercise.ts`, fill in the `TODO`s, then:

```bash
npx vitest run modules/01-primitives-functions-objects
npx vitest run --typecheck modules/01-primitives-functions-objects
```

Compare with `solution.ts` once green.
