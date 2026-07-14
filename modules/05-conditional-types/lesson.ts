// Module 05 — Conditional Types

// ---------------------------------------------------------------------------
// Basic conditional types
// ---------------------------------------------------------------------------

type IsString<T> = T extends string ? true : false;

type A = IsString<"hi">; // true
type B = IsString<42>; // false
const a: A = true;
const b: B = false;
console.log(a, b);

// ---------------------------------------------------------------------------
// Distributive conditional types over unions
// ---------------------------------------------------------------------------

type ToArray<T> = T extends unknown ? T[] : never;

type Result = ToArray<string | number>;
// Distributes: ToArray<string> | ToArray<number> = string[] | number[]
const result: Result = ["a", "b"]; // valid: matches the string[] branch
console.log(result);

// This is exactly how the built-in Exclude/Extract are defined:
type MyExclude<T, U> = T extends U ? never : T;
type MyExtract<T, U> = T extends U ? T : never;

type WithoutA = MyExclude<"a" | "b" | "c", "a">; // "b" | "c"
type OnlyAB = MyExtract<"a" | "b" | "c", "a" | "b">; // "a" | "b"
const withoutA: WithoutA = "b";
const onlyAB: OnlyAB = "a";
console.log(withoutA, onlyAB);

// ---------------------------------------------------------------------------
// Turning distribution off with a tuple wrapper
// ---------------------------------------------------------------------------

type ToArrayNonDistributive<T> = [T] extends [unknown] ? T[] : never;

type Result2 = ToArrayNonDistributive<string | number>;
// Not distributed: (string | number)[], a single array type
const result2: Result2 = ["mixed", 1, 2, "ok"];
console.log(result2);

// ---------------------------------------------------------------------------
// Chained conditional types
// ---------------------------------------------------------------------------

type TypeName<T> = T extends string
  ? "string"
  : T extends number
    ? "number"
    : T extends boolean
      ? "boolean"
      : "object";

type T1 = TypeName<"x">; // "string"
type T2 = TypeName<42>; // "number"
type T3 = TypeName<{ a: 1 }>; // "object"
const t1: T1 = "string";
const t2: T2 = "number";
const t3: T3 = "object";
console.log(t1, t2, t3);
