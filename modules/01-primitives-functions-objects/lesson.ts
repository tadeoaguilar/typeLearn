// Module 01 — Primitives, Functions, Objects

// ---------------------------------------------------------------------------
// Primitives, arrays, tuples
// ---------------------------------------------------------------------------

const n: number = 42;
const s: string = "hello";
const b: boolean = true;
const list: number[] = [1, 2, 3];
const alsoList: Array<number> = [1, 2, 3]; // same type, different syntax

// A tuple is a fixed-length array where each position has its own type.
const pair: [string, number] = ["age", 30];
// pair[0] is always `string`, pair[1] is always `number` — unlike number[]
// where every element has the same type.

// ---------------------------------------------------------------------------
// type vs interface
// ---------------------------------------------------------------------------

interface UserInterface {
  id: number;
  name: string;
}

type UserType = {
  id: number;
  name: string;
};

// Declaration merging: only interfaces do this.
interface Window {
  __customFlag?: boolean;
}
// A second `interface Window { ... }` anywhere else in scope would merge with
// this one automatically. A second `type UserType = ...` would instead be a
// compile error ("Duplicate identifier").

// extends (interface) vs & (type intersection)
interface Animal {
  name: string;
}
interface Dog extends Animal {
  breed: string;
}

type AnimalT = { name: string };
type DogT = AnimalT & { breed: string };

const rex: Dog = { name: "Rex", breed: "Lab" };
const rexT: DogT = { name: "Rex", breed: "Lab" };
console.log(rex, rexT);

// ---------------------------------------------------------------------------
// readonly properties
// ---------------------------------------------------------------------------

interface Config {
  readonly apiUrl: string;
}
declare const config: Config;
// config.apiUrl = "https://other"; // Error: cannot assign to readonly property

// ---------------------------------------------------------------------------
// optional vs default vs rest parameters
// ---------------------------------------------------------------------------

function greet(name: string, greeting?: string): string {
  // greeting: string | undefined — caller may omit it entirely
  return `${greeting ?? "Hello"}, ${name}`;
}
console.log(greet("Ada"));
console.log(greet("Ada", "Hi"));

function greetWithDefault(name: string, greeting = "Hello"): string {
  // greeting: string — TS infers the type from the default value
  return `${greeting}, ${name}`;
}
console.log(greetWithDefault("Grace"));

function sum(...nums: number[]): number {
  return nums.reduce((total, current) => total + current, 0);
}
console.log(sum(1, 2, 3, 4));

// ---------------------------------------------------------------------------
// function overloads
// ---------------------------------------------------------------------------

function parse(input: string): { kind: "string"; value: string };
function parse(input: number): { kind: "number"; value: number };
function parse(
  input: string | number,
): { kind: "string"; value: string } | { kind: "number"; value: number } {
  if (typeof input === "string") {
    return { kind: "string", value: input };
  }
  return { kind: "number", value: input };
}

const parsedFromString = parse("42"); // narrowed to { kind: "string"; value: string }
const parsedFromNumber = parse(42); // narrowed to { kind: "number"; value: number }
console.log(parsedFromString, parsedFromNumber);
