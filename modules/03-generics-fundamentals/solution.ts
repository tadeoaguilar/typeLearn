// Module 03 — Reference solution.
// Try the exercise yourself before reading this.

export function wrapInArray<T>(value: T): T[] {
  return [value];
}

export function last<T>(arr: T[]): T | undefined {
  return arr[arr.length - 1];
}

export interface KeyValuePair<K, V> {
  key: K;
  value: V;
}
export function makePair<K, V>(key: K, value: V): KeyValuePair<K, V> {
  return { key, value };
}

export class Stack<T> {
  #items: T[] = [];

  push(item: T): void {
    this.#items.push(item);
  }

  pop(): T | undefined {
    return this.#items.pop();
  }

  peek(): T | undefined {
    return this.#items.at(-1);
  }

  get size(): number {
    return this.#items.length;
  }
}

export function mapArray<T, U>(arr: T[], fn: (item: T) => U): U[] {
  return arr.map(fn);
}
