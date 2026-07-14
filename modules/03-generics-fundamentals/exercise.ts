// Module 03 — Exercise

// TODO 1: Implement a generic function that wraps a single value in an array.
// wrapInArray(5) -> [5], with return type number[]
// wrapInArray("x") -> ["x"], with return type string[]
export function wrapInArray<T>(value: T): T[] {
  throw new Error("not implemented");
}

// TODO 2: Implement a generic function returning the last element of an
// array, or undefined if it's empty.
export function last<T>(arr: T[]): T | undefined {
  throw new Error("not implemented");
}

// TODO 3: Define a generic interface KeyValuePair<K, V> with `key: K` and
// `value: V`, then implement makePair to construct one.
export interface KeyValuePair<K, V> {
  // TODO: add key and value fields
}
export function makePair<K, V>(key: K, value: V): KeyValuePair<K, V> {
  throw new Error("not implemented");
}

// TODO 4: Implement a generic Stack<T> class with push, pop, peek, and a
// `size` getter. `peek` returns the top item without removing it (or
// undefined if empty).
export class Stack<T> {
  push(item: T): void {
    throw new Error("not implemented");
  }
  pop(): T | undefined {
    throw new Error("not implemented");
  }
  peek(): T | undefined {
    throw new Error("not implemented");
  }
  get size(): number {
    throw new Error("not implemented");
  }
}

// TODO 5: Implement a generic mapArray<T, U>(arr, fn) using Array#map.
export function mapArray<T, U>(arr: T[], fn: (item: T) => U): U[] {
  throw new Error("not implemented");
}
