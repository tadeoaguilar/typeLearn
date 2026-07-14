// Module 03 — Generics Fundamentals

// ---------------------------------------------------------------------------
// any vs unknown vs generic
// ---------------------------------------------------------------------------

// `any` here is the exact bad practice this comparison exists to demonstrate.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function firstAny(arr: any[]): any {
  return arr[0];
}
// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
const anyResult = firstAny([1, 2, 3]);
// eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
console.log(anyResult.toFixed(2)); // compiles, even if arr held strings — unsafe

function firstUnknown(arr: unknown[]): unknown {
  return arr[0];
}
const unknownResult = firstUnknown([1, 2, 3]);
// console.log(unknownResult.toFixed(2)); // Error: unknownResult is `unknown`

function first<T>(arr: T[]): T | undefined {
  return arr[0];
}
const genericResult = first([1, 2, 3]); // inferred: number | undefined
console.log(genericResult?.toFixed(2)); // safe AND informative

// ---------------------------------------------------------------------------
// Generic functions, interfaces, classes, type aliases
// ---------------------------------------------------------------------------

function pair<A, B>(a: A, b: B): [A, B] {
  return [a, b];
}
const p = pair("age", 30); // [string, number]
console.log(p);

interface Box<T> {
  value: T;
}
const numberBox: Box<number> = { value: 42 };
const stringBox: Box<string> = { value: "hi" };
console.log(numberBox, stringBox);

class Stack<T> {
  #items: T[] = [];

  push(item: T): void {
    this.#items.push(item);
  }

  pop(): T | undefined {
    return this.#items.pop();
  }

  get size(): number {
    return this.#items.length;
  }
}
const numberStack = new Stack<number>();
numberStack.push(1);
numberStack.push(2);
console.log(numberStack.pop(), numberStack.size);

type Nullable<T> = T | null;
const maybeName: Nullable<string> = null;
console.log(maybeName);

// ---------------------------------------------------------------------------
// Inference vs explicit instantiation
// ---------------------------------------------------------------------------

const inferredFromArgs = first([1, 2, 3]); // T inferred as number
const explicitBecauseEmpty = first<string>([]); // nothing to infer from — say it
console.log(inferredFromArgs, explicitBecauseEmpty);

// ---------------------------------------------------------------------------
// Multiple type parameters, inference through callbacks
// ---------------------------------------------------------------------------

function mapArray<T, U>(arr: T[], fn: (item: T) => U): U[] {
  return arr.map(fn);
}

const lengths = mapArray(["a", "bb", "ccc"], (s) => s.length);
// T inferred as string (from the array), U inferred as number (from fn's return)
console.log(lengths); // number[]
