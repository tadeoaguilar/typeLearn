// Module 06 — infer and Distribution

// ---------------------------------------------------------------------------
// The basic mechanic
// ---------------------------------------------------------------------------

type ElementType<T> = T extends (infer U)[] ? U : T;

type ElemA = ElementType<string[]>; // string
type ElemB = ElementType<number>; // number, unchanged
const elemA: ElemA = "x";
const elemB: ElemB = 5;
console.log(elemA, elemB);

// ---------------------------------------------------------------------------
// The classic example: rebuilding ReturnType's mechanism
// ---------------------------------------------------------------------------

type MyReturnType<T extends (...args: never[]) => unknown> = T extends (
  ...args: never[]
) => infer R
  ? R
  : never;

function greet() {
  return { message: "hi" };
}
type Greeting = MyReturnType<typeof greet>; // { message: string }
const greeting: Greeting = { message: "hello" };
console.log(greeting);

// ---------------------------------------------------------------------------
// Unwrapping a Promise
// ---------------------------------------------------------------------------

type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;

type UnwrappedString = UnwrapPromise<Promise<string>>; // string
type UnwrappedNumber = UnwrapPromise<number>; // number, unchanged
const unwrappedString: UnwrappedString = "done";
const unwrappedNumber: UnwrappedNumber = 42;
console.log(unwrappedString, unwrappedNumber);

// ---------------------------------------------------------------------------
// Multiple infer sites: destructuring tuples at the type level
// ---------------------------------------------------------------------------

type Head<T extends unknown[]> = T extends [infer H, ...unknown[]] ? H : never;
type Tail<T extends unknown[]> = T extends [unknown, ...infer R] ? R : never;

type H = Head<[1, 2, 3]>; // 1
type R = Tail<[1, 2, 3]>; // [2, 3]
const h: H = 1;
const r: R = [2, 3];
console.log(h, r);

// ---------------------------------------------------------------------------
// infer + distribution
// ---------------------------------------------------------------------------

type UnwrapPromise2<T> = T extends Promise<infer U> ? U : T;
type Result = UnwrapPromise2<Promise<string> | Promise<number> | boolean>;
// string | number | boolean
const result: Result = true;
console.log(result);
