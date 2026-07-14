// Module 11 — Exercise
//
// Reimplement each utility type from scratch. Don't import the real ones.

// TODO 1: Partial<T> and Required<T>
export type MyPartial<T> = unknown; // <-- replace
export type MyRequired<T> = unknown; // <-- replace

// TODO 2: Pick<T, K> and Omit<T, K>
export type MyPick<T, K extends keyof T> = unknown; // <-- replace
export type MyOmit<T, K extends PropertyKey> = unknown; // <-- replace

// TODO 3: Record<K, V>
export type MyRecord<K extends PropertyKey, V> = unknown; // <-- replace

// TODO 4: ReturnType<T> and Parameters<T>
export type MyReturnType<T extends (...args: never[]) => unknown> = unknown; // <-- replace
export type MyParameters<T extends (...args: never[]) => unknown> = unknown; // <-- replace
