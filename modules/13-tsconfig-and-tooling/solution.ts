// Module 13 — Reference solution.
// Try the exercise yourself before reading this.

export function safeGet<T>(arr: readonly T[], index: number): T | undefined {
  return arr[index];
}

export function getOrDefault<T>(arr: readonly T[], index: number, fallback: T): T {
  return safeGet(arr, index) ?? fallback;
}

export function hasOwnKey(obj: object, key: PropertyKey): boolean {
  return Object.hasOwn(obj, key);
}
