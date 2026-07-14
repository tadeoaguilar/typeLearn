# 03 — Generics Fundamentals

This is where the curriculum turns a corner: everything from here on builds
on generics.

## The problem generics solve

Without generics, you have two bad options for a function that works on
"any type, but consistently":

```ts
function firstAny(arr: any[]): any {
  return arr[0];
}
const x = firstAny([1, 2, 3]); // x: any — you lost all type information
```

`any` disables checking entirely — you could call `.toUpperCase()` on `x`
above and TypeScript wouldn't stop you, even though it's a number.

```ts
function firstUnknown(arr: unknown[]): unknown {
  return arr[0];
}
const y = firstUnknown([1, 2, 3]); // y: unknown — safe, but useless without a cast
```

`unknown` is safe but useless here: you know *nothing* about `y`, not even
that it's the same type as the array's elements.

## Generics: a type parameter that connects input and output

```ts
function first<T>(arr: T[]): T | undefined {
  return arr[0];
}
const z = first([1, 2, 3]); // z: number | undefined — inferred from the call
```

`T` isn't a value — it's a placeholder the compiler fills in per call site,
based on what you pass. This is the core idea: **generics let a function's
output type depend on its input type**, without the function needing to know
concretely what that type will be.

## Where type parameters go

```ts
function pair<A, B>(a: A, b: B): [A, B] {   // generic function
  return [a, b];
}

interface Box<T> {                           // generic interface
  value: T;
}

class Stack<T> {                             // generic class
  private items: T[] = [];
  push(item: T) { this.items.push(item); }
  pop(): T | undefined { return this.items.pop(); }
}

type Nullable<T> = T | null;                 // generic type alias
```

## Inference vs. explicit instantiation

Usually you never write `first<number>([1, 2, 3])` — TypeScript infers `T`
from the argument. You *can* specify it explicitly when there's nothing to
infer from (e.g. an empty array), or to be deliberate:

```ts
const empty = first<string>([]); // T can't be inferred from [], so say it explicitly
```

## Multiple type parameters relate multiple things

```ts
function mapArray<T, U>(arr: T[], fn: (item: T) => U): U[] {
  return arr.map(fn);
}

const lengths = mapArray(["a", "bb", "ccc"], (s) => s.length);
// T inferred as string (from the array), U inferred as number (from fn's return)
// lengths: number[]
```

Note `U` is inferred from the *callback's return type*, not from anything
you pass directly — TypeScript threads inference through function arguments
too.

## What to do

Fill in `exercise.ts`, then:

```bash
npx vitest run modules/03-generics-fundamentals
npx vitest run --typecheck modules/03-generics-fundamentals
```
