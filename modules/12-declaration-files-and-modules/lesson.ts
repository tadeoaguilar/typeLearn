// Module 12 — Declaration Files & Modules
//
// Note: a few snippets below are commented out because they declare a type
// with no matching runtime implementation (that's the point of the
// illustration) — calling them for real would compile but crash. This file
// is meant to be read and type-checked, not necessarily executed line by
// line the way lesson.ts usually is.

// ---------------------------------------------------------------------------
// .d.ts files: importing typed functions backed by plain JS
// ---------------------------------------------------------------------------

import { add, multiply } from "./legacy-math";

console.log(add(2, 3)); // fully type-checked, even though the impl is plain JS
console.log(multiply(2, 3));
// add("2", "3"); // Error: legacy-math.d.ts says these params are numbers

// ---------------------------------------------------------------------------
// Ambient module declarations — describing a module with no backing file
// ---------------------------------------------------------------------------

// See svg-module.d.ts: it declares `declare module "*.svg"`, which only
// works from an actual .d.ts file (the same declaration written inline in
// this .ts file would be a compile error — TS2664 — try it and see).
// With that declaration in place, anywhere in this project
// `import icon from "./logo.svg"` type-checks as `icon: string`, even
// though logo.svg is never compiled by tsc.

// ---------------------------------------------------------------------------
// declare global — augmenting global scope from inside a module
// ---------------------------------------------------------------------------

declare global {
  interface Array<T> {
    last(): T | undefined;
  }
}
// This only declares the TYPE. Array.prototype.last doesn't exist at
// runtime unless something assigns it — uncommenting the next two lines
// would compile but throw "last is not a function":
//
// Array.prototype.last = function () { return this.at(-1); };
// console.log([1, 2, 3].last());

// ---------------------------------------------------------------------------
// Ambient namespaces — the pre-ES-modules style
// ---------------------------------------------------------------------------

declare namespace MyOldLib {
  interface Options {
    verbose?: boolean;
  }
  function run(options?: Options): void;
}
// Also type-only here (no real MyOldLib exists at runtime in this repo):
// MyOldLib.run({ verbose: true });

// A type-level check that the ambient namespace shape is at least
// self-consistent (this doesn't execute anything):
function acceptsOptions(options: MyOldLib.Options): void {
  console.log(options.verbose);
}
acceptsOptions({ verbose: true });
