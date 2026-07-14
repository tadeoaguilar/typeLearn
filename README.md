# typeLearn — TypeScript, Zero to Hero

A hands-on curriculum for going from "I know JavaScript" to "I actually
understand TypeScript's type system" — generics, conditional types, `infer`,
mapped types, template literal types, variance, and recursive types, plus
enough real-world tooling to use it all in a real project.

## How this repo works

Every module in `modules/` follows the same loop:

1. **Read** `README.md` — the concept, the mental model, common pitfalls.
2. **Read** `lesson.ts` — annotated, runnable examples. Open it in an editor
   with TS language support so you can hover types and see what the compiler
   infers.
3. **Do** `exercise.ts` — fill in the `TODO`s. Some exercises expect you to
   make a line of code produce a type error on purpose (marked with
   `@ts-expect-error`) — that's testing that your types correctly *reject*
   bad input, not just accept good input.
4. **Check** by running `npm run verify -- <module-path>` (or just
   `npm run verify` for everything). Tests mix normal runtime `expect()`
   checks with `expectTypeOf()`/`assertType()` checks that only fail during
   type-checking — see "Two kinds of test" below.
5. **Compare** against `solution.ts` once your tests pass, or once you're
   stuck. Solutions are meant to be read, not just used as an answer key —
   there's often a comment explaining *why* the type is shaped that way.

Don't skip modules. Type-level programming compounds: mapped types lean on
generics, template literal types lean on mapped types, the capstone leans on
nearly everything.

## Setup

```bash
npm install
npm run verify   # typecheck + run tests + run type-level tests
```

**On a fresh clone, `npm run verify` is expected to fail.** Every
`exercise.ts` starts with unfilled `TODO`s, so its tests are red by design —
that redness is your progress bar. A module is "done" when its own tests go
green, e.g. `npx vitest run modules/03-generics-fundamentals`.

## Two kinds of test

TypeScript exercises need to check two different things: does the code
*run* correctly, and does it have the *type* you intended? This repo keeps
them separate but runs them from the same test file:

- `npm run typecheck` — `tsc --noEmit` across the whole repo. Catches plain
  type errors in any file, including `lesson.ts`/`solution.ts`.
- `npm test` — `vitest run`. Executes runtime `expect()` assertions.
- `npm run test:types` — `vitest run --typecheck`. Type-checks test files and
  evaluates `expectTypeOf()`/`assertType()` calls. These calls compile away
  to nothing at runtime, so this is the *only* command that enforces them —
  `npm test` alone will not catch a wrong inferred type.
- `npm run verify` — runs all three. Use this one.

## Module map

| # | Module | What you'll learn |
|---|--------|--------------------|
| 00 | [mental-model-and-setup](modules/00-mental-model-and-setup) | Structural typing, compile-time vs runtime, how `tsc` actually checks your code |
| 01 | [primitives-functions-objects](modules/01-primitives-functions-objects) | Types vs interfaces, optional/default/rest params, overload signatures |
| 02 | [unions-narrowing-literals](modules/02-unions-narrowing-literals) | Discriminated unions, exhaustiveness checking, control-flow narrowing |
| 03 | [generics-fundamentals](modules/03-generics-fundamentals) | Generic functions & interfaces, why generics beat `any` |
| 04 | [generics-constraints-defaults](modules/04-generics-constraints-defaults) | `extends` constraints, default type params, inference in practice |
| 05 | [conditional-types](modules/05-conditional-types) | `T extends U ? X : Y`, distribution basics |
| 06 | [infer-and-distribution](modules/06-infer-and-distribution) | The `infer` keyword — the mechanism behind most advanced library types |
| 07 | [mapped-types](modules/07-mapped-types) | Homomorphic mapped types, key remapping with `as`, `+/-readonly`/`?` |
| 08 | [template-literal-types](modules/08-template-literal-types) | String manipulation at the type level |
| 09 | [recursive-types](modules/09-recursive-types) | Recursive conditional/mapped types: deep partial, tuple-to-union, JSON |
| 10 | [variance-and-structural-typing](modules/10-variance-and-structural-typing) | Covariance/contravariance, bivariance gotchas, branding for nominal typing |
| 11 | [reimplement-utility-types](modules/11-reimplement-utility-types) | Build `Partial`, `Pick`, `Omit`, `Record`, `ReturnType` from scratch |
| 12 | [declaration-files-and-modules](modules/12-declaration-files-and-modules) | `.d.ts` files, ambient namespaces, module resolution |
| 13 | [tsconfig-and-tooling](modules/13-tsconfig-and-tooling) | Strictness flags one at a time, ESLint + `typescript-eslint` |
| 14 | [third-party-types-and-augmentation](modules/14-third-party-types-and-augmentation) | `@types`, declaration merging, module augmentation |
| 15 | [capstone-type-safe-validator](modules/15-capstone-type-safe-validator) | Build a tiny Zod-like schema validator combining everything above |

## Prerequisites

Comfort with modern JavaScript (functions, objects, arrays, destructuring,
modules). No prior TypeScript required — module 01 is a fast warm-up, not a
full basics course, so the curriculum can spend most of its time on the type
system itself.
