# 13 — tsconfig & Tooling

Every module so far has been compiled under one fixed `tsconfig.json` (the
root one). This module is about *that file itself* — what each strictness
flag actually does, one at a time — plus the ESLint setup sitting next to
it.

This repo's root `tsconfig.json`:

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "noFallthroughCasesInSwitch": true,
    "exactOptionalPropertyTypes": false
  }
}
```

`strict: true` is itself a bundle of several flags turned on at once
(`noImplicitAny`, `strictNullChecks`, `strictFunctionTypes`,
`strictBindCallApply`, `strictPropertyInitialization`,
`noImplicitThis`, `alwaysStrict`, `useUnknownInCatchVariables`). Below,
each of the ones worth understanding individually — plus two flags outside
`strict` that this repo turns on explicitly.

## `noImplicitAny` (part of `strict`)

Without it, a parameter or variable TypeScript can't infer a type for
silently becomes `any` instead of raising an error:

```ts
function double(x) { // implicit any — no error without noImplicitAny
  return x * 2;
}
```

With it on (the default here), that's a compile error demanding an
annotation. This is usually the single highest-value flag in the entire
list — it's the difference between "TypeScript checks this file" and
"TypeScript checks this file wherever it feels like it."

## `strictNullChecks` (part of `strict`)

Without it, `null` and `undefined` are silently assignable to *everything*
— `string` secretly means "string, or maybe null, who knows." With it on, a
type only includes `null`/`undefined` if you say so (`string | null`), and
the compiler forces you to narrow before use — this is what makes `?.` and
`??` actually meaningful rather than decorative.

## `strictFunctionTypes` (part of `strict`)

Makes function **parameter** types checked contravariantly instead of
bivariantly for property-style function types — see module 10 for the full
story. Note it does *not* cover method-shorthand syntax; that stays
bivariant regardless of this flag, which is exactly the gotcha module 10
walks through.

## `noUncheckedIndexedAccess` (this repo turns it on; not part of `strict`)

Without it, indexing into an array or a `Record` gives you `T`, full stop —
even though `arr[999]` on a 3-element array is `undefined` at runtime. With
it on, `arr[i]` has type `T | undefined`, forcing you to handle the missing
case:

```ts
function firstChar(s: string[]): string {
  return s[0][0]; // Error without the flag "fixed": s[0] is `string | undefined`
}
```

This repo's `lesson.ts`/`exercise.ts` exercise this flag directly, since
it's live in the root config you're already compiling under.

## `exactOptionalPropertyTypes` (this repo turns it off)

Without it (the current state here), an optional property `x?: string`
means `x: string | undefined`, and explicitly writing `{ x: undefined }` is
indistinguishable from omitting `x` entirely. With it turned on, those two
become different: `x?: string` means "present with a string, or entirely
absent" — assigning `{ x: undefined }` becomes a compile error, because
that's not "absent," it's "present but undefined," which needs
`x?: string | undefined` to say explicitly. This repo leaves it off because
it's a meaningfully stricter contract that's easy to violate by accident
with plain object spreads (`{ ...defaults, x: obj.x }` where `obj.x` might
be `undefined`) — worth knowing about, opt in deliberately once you
understand the tradeoff.

## `noImplicitOverride` / `noFallthroughCasesInSwitch` (this repo turns both on)

- `noImplicitOverride` requires the `override` keyword when a subclass
  method overrides a base class method — catches typos in method names that
  were *meant* to override something but instead silently added a new
  method.
- `noFallthroughCasesInSwitch` errors on a `switch` case that falls through
  to the next case without `break`/`return` — almost always a missing
  `break`, not intentional fallthrough.

## ESLint

`eslint.config.js` at the repo root uses the flat-config format (ESLint 9+)
with `typescript-eslint`'s `recommendedTypeChecked` preset — "type-checked"
meaning some rules actually use the TypeScript type checker (via
`languageOptions.parserOptions.projectService`), not just syntax, so they
catch things plain ESLint can't (e.g. floating promises, unsafe `any`
usage in strict contexts). Run it:

```bash
npm run lint
```

TypeScript and ESLint are complementary, not overlapping: `tsc` verifies
your program is *type-correct*; ESLint (here) mostly enforces *style and
common-mistake* rules on top, some of which happen to use type information
to be more precise.

## What to do

Fill in `exercise.ts`, then:

```bash
npx vitest run modules/13-tsconfig-and-tooling
npx vitest run --typecheck modules/13-tsconfig-and-tooling
npm run lint
```
