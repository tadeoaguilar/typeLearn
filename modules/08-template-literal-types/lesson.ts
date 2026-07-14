// Module 08 — Template Literal Types

// ---------------------------------------------------------------------------
// The basic shape
// ---------------------------------------------------------------------------

type Greeting = `Hello, ${string}!`;
const ok: Greeting = "Hello, Ada!";
// const bad: Greeting = "Hi, Ada!"; // Error: doesn't match the pattern
console.log(ok);

// ---------------------------------------------------------------------------
// Unions multiply out
// ---------------------------------------------------------------------------

type Corner = `${"top" | "bottom"}-${"left" | "right"}`;
// "top-left" | "top-right" | "bottom-left" | "bottom-right"
const corner: Corner = "bottom-right";
console.log(corner);

// ---------------------------------------------------------------------------
// Intrinsic string manipulation types
// ---------------------------------------------------------------------------

type UpperHi = Uppercase<"hi">; // "HI"
type LowerHi = Lowercase<"HI">; // "hi"
type CapHi = Capitalize<"hi">; // "Hi"
type UncapHi = Uncapitalize<"Hi">; // "hi"
const upperHi: UpperHi = "HI";
const capHi: CapHi = "Hi";
const lowerHi: LowerHi = "hi";
const uncapHi: UncapHi = "hi";
console.log(upperHi, capHi, lowerHi, uncapHi);

// ---------------------------------------------------------------------------
// Combined with mapped types: generating getter names
// ---------------------------------------------------------------------------

type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};

interface Person {
  name: string;
  age: number;
}
type PersonGetters = Getters<Person>;

const personGetters: PersonGetters = {
  getName: () => "Ada",
  getAge: () => 30,
};
console.log(personGetters.getName(), personGetters.getAge());

// ---------------------------------------------------------------------------
// Pattern matching with infer inside a template literal
// ---------------------------------------------------------------------------

type ExtractParam<T extends string> = T extends `${string}:${infer Param}`
  ? Param
  : never;

type P = ExtractParam<"/users/:id">; // "id"
const p: P = "id";
console.log(p);
