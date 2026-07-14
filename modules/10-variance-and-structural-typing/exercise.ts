// Module 10 — Exercise

export class Animal {
  move(): void {}
}
export class Dog extends Animal {
  bark(): void {}
}

// TODO 1: Implement Brand<T, B> — intersects T with an object carrying a
// readonly `__brand` tag of literal type B. (See README for the pattern.)
export type Brand<T, B extends string> = unknown; // <-- replace

export type UserId = Brand<string, "UserId">;
export type ProductId = Brand<string, "ProductId">;

// TODO 2: Implement createUserId / createProductId. At runtime these are
// just strings — the brand only exists for the compiler — so the body is a
// single assertion.
export function createUserId(id: string): UserId {
  throw new Error("not implemented");
}
export function createProductId(id: string): ProductId {
  throw new Error("not implemented");
}

// TODO 3: Implement getUser — accepts only a branded UserId, returns it as
// a plain string.
export function getUser(id: UserId): string {
  throw new Error("not implemented");
}

// TODO 4: Add the correct variance annotation (`out`) to this interface's
// type parameter so that Box<Dog> is assignable to Box<Animal>.
export interface Box<T> {
  readonly value: T;
}

// TODO 5: This interface uses method syntax, which is checked bivariantly
// and hides a real type error (see README's "bivariance gotcha"). Change
// `handle(value: T): void` to property syntax (`handle: (value: T) => void`)
// so the exercise.test.ts assertion correctly gets rejected.
export interface StrictHandler<T> {
  handle(value: T): void;
}
