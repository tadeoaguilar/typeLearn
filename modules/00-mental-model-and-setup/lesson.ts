// Module 00 — Mental Model & Setup
//
// This file has no exercises. Read it, run the commands mentioned in
// README.md, and hover over the variables in your editor.

// ---------------------------------------------------------------------------
// 1. Types are erased at runtime.
// ---------------------------------------------------------------------------

interface Point {
  x: number;
  y: number;
}

function describe(p: Point): string {
  // `p` behaves like a plain object at runtime — because it is one.
  // There is no `Point` anywhere in the compiled JavaScript.
  return `(${p.x}, ${p.y})`;
}

console.log(describe({ x: 1, y: 2 }));

// ---------------------------------------------------------------------------
// 2. Structural typing: shape matters, not declared ancestry.
// ---------------------------------------------------------------------------

class Vector {
  constructor(
    public x: number,
    public y: number,
  ) {}
}

// Vector never says "implements Point" — it doesn't need to.
// It has the right shape, so it's assignable.
const v: Point = new Vector(3, 4);
console.log(describe(v));

// A plain object literal works too, with zero ceremony:
const p2: Point = { x: 5, y: 6 };
console.log(describe(p2));

// ---------------------------------------------------------------------------
// 3. Excess property checks apply to object *literals*, not variables.
// ---------------------------------------------------------------------------

// This next line would be a compile error if uncommented, because TS applies
// extra scrutiny to fresh object literals assigned directly to a typed slot:
//
// const p3: Point = { x: 1, y: 2, z: 3 }; // Error: 'z' does not exist in type 'Point'

// But routing the same value through a variable first sidesteps the check,
// because now it's structural-assignability of a variable, not a literal:
const extra = { x: 1, y: 2, z: 3 };
const p3: Point = extra; // ok — extra properties on a variable are fine
console.log(describe(p3));

// ---------------------------------------------------------------------------
// 4. Inference vs. assignability — two different questions.
// ---------------------------------------------------------------------------

// Inference: "what type does this expression have, unannotated?"
const inferred = { x: 1, y: 2 }; // inferred as { x: number; y: number }

// Assignability: "does the inferred type satisfy the target type Point?"
function accept(p: Point) {
  return p;
}
accept(inferred); // ok — structurally compatible

// ---------------------------------------------------------------------------
// 5. `as` and `!` change what the *checker* believes, not runtime behavior.
// ---------------------------------------------------------------------------

function readNumberFromUnknownSource(): unknown {
  return "not actually a number"; // pretend this came from JSON.parse, etc.
}

const value = readNumberFromUnknownSource();

// Lying to the compiler compiles fine and then blows up at runtime.
// Uncomment to see it: the assertion silences the type error, but the
// multiplication below still fails at runtime because value is a string.
//
// const asNumber = value as number;
// console.log(asNumber * 2); // NaN at runtime, no compiler complaint

// The safe alternative is always to *check*, not assert:
if (typeof value === "number") {
  console.log(value * 2); // safe: narrowed by a real runtime check
} else {
  console.log("value was not a number:", value);
}
