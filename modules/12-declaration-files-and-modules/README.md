# 12 — Declaration Files & Modules

## `.d.ts` files: types with no implementation

A `.d.ts` file contains only *type information* — `declare` statements with
no function bodies, no runtime values. It compiles to nothing; its only job
is to tell the checker what some *other*, already-existing piece of code
looks like.

This module ships `legacy-math.js` — plain, untyped JavaScript — right next
to a hand-written `legacy-math.d.ts`. TypeScript automatically pairs a
`.d.ts` file with a same-named `.js` file in the same folder: when you
`import { add } from "./legacy-math"`, the checker reads types from
`legacy-math.d.ts` while the actual code that runs at runtime is
`legacy-math.js`. Open both files — this is exactly the situation you're in
whenever you depend on an older/untyped JS library that ships (or that the
community ships via `@types/*`) hand-written types instead of being
authored in TypeScript. Module 14 covers the `@types/*` ecosystem
specifically; this module is about the file mechanics underneath it.

## Ambient module declarations

Sometimes there's no file to pair a `.d.ts` with at all — e.g. you're
declaring types for a module loaded by a bundler-specific mechanism (CSS
imports, `*.svg` imports) that has no JS/TS file backing it. `declare
module` describes a module by import specifier instead of by file location:

```ts
declare module "*.svg" {
  const src: string;
  export default src;
}
```

Anywhere in the project, `import icon from "./logo.svg"` now type-checks as
`icon: string`, even though `logo.svg` obviously isn't a `.ts` file.

**Gotcha:** wildcard module specifiers (containing `*`) are only recognized
when declared inside an actual `.d.ts` file — the identical declaration
written in a regular `.ts` module is a compile error
(`TS2664: Invalid module name in augmentation`). See `svg-module.d.ts` in
this module for a working version, and `lesson.ts` for where it's used.

## `declare global` — augmenting global scope

A `.ts` file with at least one top-level `import`/`export` is a **module**;
its declarations are local to that file. A `.ts` file with *no*
`import`/`export` is treated as a global **script**, and its declarations
leak into the entire program. `declare global { ... }` lets a module opt
back into affecting the global scope — used for augmenting built-ins:

```ts
export {}; // marks this file as a module so `declare global` is legal here

declare global {
  interface Array<T> {
    last(): T | undefined;
  }
}
```

This only declares the *type* — `Array.prototype.last` still doesn't exist
at runtime unless something actually assigns it
(`Array.prototype.last = function () { ... }`, executed somewhere). It's a
common beginner trap: adding an ambient declaration doesn't create the
feature, it just tells the checker to assume it's there.

## Ambient namespaces

Before ES modules were standard, libraries shipped as a single global
variable with properties hanging off it. Their type declarations use
`declare namespace` to describe that shape without any module system
involved — you'll still see this style in some older `@types/*` packages:

```ts
declare namespace MyOldLib {
  interface Options {
    verbose?: boolean;
  }
  function run(options?: Options): void;
}

// used without any import, as a bare global:
MyOldLib.run({ verbose: true });
```

## Module resolution, briefly

When you write `import { add } from "./legacy-math"`, TypeScript needs to
turn that specifier into an actual file. With relative specifiers
(starting with `./` or `../`) it tries, in order, roughly:
`./legacy-math.ts`, `./legacy-math.tsx`, `./legacy-math.d.ts`, then
(if the file is a directory) an `index` file inside it. Bare specifiers
(`"react"`, `"lodash"`) instead search `node_modules`, preferring a
package's own bundled types (a `"types"` field in its `package.json`) and
falling back to a separately-installed `@types/<package>` (module 14). The
exact algorithm is controlled by the `moduleResolution` compiler option —
module 13 covers that flag directly.

## What to do

This module's "exercise" is a `.d.ts` file, not a `.ts` file: open
`exercise-lib.js` (plain, working JS — don't modify it) and
`exercise-lib.d.ts` (currently full of `unknown` placeholders), and write
the correct declarations for the two exported functions so
`exercise.test.ts` passes both at runtime and at the type level:

```bash
npx vitest run modules/12-declaration-files-and-modules
npx vitest run --typecheck modules/12-declaration-files-and-modules
```
