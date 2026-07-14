# 00 — Mental Model & Setup

No exercise here — this module is about building the mental model everything
else stands on. Read it once now, and come back after module 05 (conditional
types) when it'll click harder.

## TypeScript is not a language, it's a type-checker for JavaScript

Every `.ts` file becomes plain `.js` by *deleting the types* — nothing else.
There is no runtime representation of a type. This one fact explains a
surprising amount of what confuses people:

- You cannot check `typeof x === "MyInterface"` at runtime — interfaces
  don't exist at runtime. Only JS's real runtime types do (`"string"`,
  `"number"`, `"object"`, etc.).
- Generic type parameters (`<T>`) are erased. A function can't do
  `if (T === string)` inside its body.
- `as` and non-null `!` don't change what happens at runtime — they only
  change what the *checker* believes. Lying to the compiler with `as` can
  make a real runtime bug type-check cleanly. Use it only when you know
  something the compiler can't (e.g. after validating unknown input).

Run this to see it for yourself:

```bash
npx tsc modules/00-mental-model-and-setup/lesson.ts --outDir /tmp/out --target ES2022
```

then open the emitted `.js` and note that every type annotation is simply
gone.

## Structural typing, not nominal typing

Languages like Java/C# use **nominal** typing: a `Dog` is only assignable to
an `Animal`-typed variable if it was *declared* to extend `Animal`.

TypeScript uses **structural** typing: a value is assignable to a type if its
*shape* matches — regardless of declared names or hierarchies. This is
sometimes called "duck typing, but checked at compile time."

```ts
interface Point { x: number; y: number }

function log(p: Point) { console.log(p.x, p.y) }

// No relationship to Point was ever declared. It's assignable anyway,
// because it structurally has the required shape.
log({ x: 1, y: 2, z: 3 }); // ok — extra properties on a *variable* are fine
```

This is the single biggest mental shift coming from nominally-typed
languages, and it's why TypeScript can type plain JavaScript objects at all
without needing every object to declare "I am a Point." It's also the root
cause behind "excess property checks" (object *literals* are checked more
strictly than variables — see module 01) and behind variance rules
(module 10).

## The checker works in two passes you should keep separate

1. **Inference** — given an expression, what type does the compiler assign
   to it, with no annotation from you? (`const x = 5` → `x: number`, or
   even the literal type `5` in some contexts — see module 02.)
2. **Assignability / checking** — given a target type (a parameter type, a
   variable's declared type, a return type), is the source type
   *compatible*?

Most "why doesn't this type-check" confusion comes from misdiagnosing which
of these two is happening. When in doubt, hover the expression in your
editor to see what got *inferred* before worrying about assignability.

## How to use this repo day to day

```bash
npm run verify                         # everything
npx vitest run modules/03-generics-fundamentals   # one module's runtime tests
npx vitest run --typecheck modules/03-generics-fundamentals  # one module's type tests
npx tsc --noEmit                       # whole-repo type errors only
```

Open the repo in an editor with TypeScript language support (VS Code works
out of the box). Hovering over variables to see inferred types is at least
as important as reading the prose — the whole point of this repo is to
build an intuition for what the checker is thinking.
