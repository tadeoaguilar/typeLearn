// Module 13 — tsconfig & Tooling
//
// This file compiles under the repo's actual root tsconfig.json — so the
// noUncheckedIndexedAccess / exactOptionalPropertyTypes behavior below is
// the real, live behavior of every other module in this repo too.

// ---------------------------------------------------------------------------
// noUncheckedIndexedAccess — live in this repo's tsconfig.json
// ---------------------------------------------------------------------------

function firstChar(strings: string[]): string | undefined {
  const first = strings[0]; // type: string | undefined, NOT string
  return first?.[0];
  // Without noUncheckedIndexedAccess, `first` would just be `string`, and
  // `strings[0][0]` would compile directly — even though strings could be [].
}
console.log(firstChar(["abc"]), firstChar([]));

// Same story for Record / index signatures:
const scoresByName: Record<string, number> = { ada: 100 };
const score = scoresByName["grace"]; // type: number | undefined, not number
console.log(score ?? "no score recorded");

// ---------------------------------------------------------------------------
// exactOptionalPropertyTypes — this repo leaves it OFF
// ---------------------------------------------------------------------------

interface Settings {
  timeout?: number;
}

// This compiles today. If exactOptionalPropertyTypes were turned on, this
// specific line would become a compile error: an optional property means
// "present with a number, or absent" — writing `undefined` explicitly is
// neither, unless the property type said `timeout?: number | undefined`.
const settings: Settings = { timeout: undefined };
console.log(settings);

// ---------------------------------------------------------------------------
// Flags this file does NOT demonstrate live (they're always-on here, and
// turning them off would require a separate tsconfig) — try these yourself:
// ---------------------------------------------------------------------------

// noImplicitAny: save this as a standalone file and run
//   npx tsc --noEmit file.ts --noImplicitAny false
// then add it back (or omit the flag) and watch this start erroring:
//
// function double(x) { return x * 2; }

// strictNullChecks: same idea with --strictNullChecks false —
//
// function greetLoud(name: string) { return name.toUpperCase(); }
// greetLoud(null); // only an error with strictNullChecks on
