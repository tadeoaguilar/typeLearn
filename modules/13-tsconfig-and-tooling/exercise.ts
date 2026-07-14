// Module 13 — Exercise

// TODO 1: Implement safeGet — relies on noUncheckedIndexedAccess already
// making `arr[index]` type as `T | undefined`.
export function safeGet<T>(arr: readonly T[], index: number): T | undefined {
  throw new Error("not implemented");
}

// TODO 2: Implement getOrDefault using safeGet — returns `fallback` when the
// index is out of range.
export function getOrDefault<T>(arr: readonly T[], index: number, fallback: T): T {
  throw new Error("not implemented");
}

// TODO 3: Implement hasOwnKey — true if `key` is an OWN property of `obj`,
// even if its value is `undefined` (distinguishing "present but undefined"
// from "absent," which is exactly the distinction exactOptionalPropertyTypes
// enforces at the type level — this is the runtime equivalent).
export function hasOwnKey(obj: object, key: PropertyKey): boolean {
  throw new Error("not implemented");
}
