# 14 — Third-Party Types & Augmentation

## Where a package's types come from

When you `import` from an npm package, TypeScript looks for types in one
of three places, in order of how common they are today:

1. **Bundled types** — the package's own `package.json` has a `"types"` (or
   `"typings"`) field pointing at a `.d.ts` it ships itself. Most modern
   TS-authored packages do this; nothing extra to install.
2. **`@types/*`** — for packages that don't ship their own types (usually
   older, JS-only packages), the community maintains types separately in
   the [DefinitelyTyped](https://github.com/DefinitelyTyped/DefinitelyTyped)
   repo, published as `@types/<package-name>`. This repo's own `@types/node`
   dependency is exactly this — Node.js itself ships no types, so `@types/node`
   supplies them.
3. **Nothing** — no bundled types, no `@types/*` package published. This is
   where you write your own ambient declarations, either inline
   (`declare module "package-name" { ... }`) or as a project-local `.d.ts`
   — the same mechanics as module 12, just for someone else's package
   instead of your own file.

## Augmenting types you don't own

Sometimes a package (or Node.js itself) has types, and they're *almost*
right for how you're using it — you want to add a property, not replace the
whole thing. TypeScript's declaration merging (introduced with `interface`
in module 01) lets you do this without forking or patching the package:

```ts
// notifier-lib.d.ts (someone else's package, don't edit it):
export interface NotifierOptions {
  channel: string;
}

// your own file, anywhere in your project:
import "notifier-lib"; // ensures the module is loaded/resolved first
declare module "notifier-lib" {
  interface NotifierOptions {
    retries?: number; // merges into the original interface
  }
}
```

After this, `NotifierOptions` has *both* `channel` and `retries` everywhere
in your project — including inside `notifier-lib`'s own `.d.ts`, from its
perspective too. This works because TypeScript's `interface` merging isn't
scoped to a single file; declaring the "same" interface (same name, same
module) anywhere in the program adds to it.

## Augmenting a real, already-installed package: `@types/node`

This repo already depends on `@types/node` for `console`/`process`/etc.
A very common real pattern is teaching `process.env` about your app's own
environment variables — normally every `process.env.X` is `string |
undefined` (from `NodeJS.ProcessEnv`'s index signature), with no IDE
autocomplete or specific typing for the variables *your* app actually uses:

```ts
declare global {
  namespace NodeJS {
    interface ProcessEnv {
      APP_ENV?: "development" | "production" | "test";
    }
  }
}
export {}; // marks this file as a module so `declare global` is legal
```

Now `process.env.APP_ENV` is known specifically, anywhere in the project —
while every *other* environment variable is still the general
`string | undefined` the index signature provides.

## What to do

Fill in `exercise.ts`, then:

```bash
npx vitest run modules/14-third-party-types-and-augmentation
npx vitest run --typecheck modules/14-third-party-types-and-augmentation
```
