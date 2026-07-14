// Module 10 — Reference solution.
// Try the exercise yourself before reading this.

export class Animal {
  move(): void {}
}
export class Dog extends Animal {
  bark(): void {}
}

export type Brand<T, B extends string> = T & { readonly __brand: B };

export type UserId = Brand<string, "UserId">;
export type ProductId = Brand<string, "ProductId">;

export function createUserId(id: string): UserId {
  return id as UserId;
}
export function createProductId(id: string): ProductId {
  return id as ProductId;
}

export function getUser(id: UserId): string {
  return id;
}

export interface Box<out T> {
  readonly value: T;
}

export interface StrictHandler<T> {
  handle: (value: T) => void;
}
