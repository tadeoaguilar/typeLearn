// Module 07 — Mapped Types

interface User {
  readonly id: number;
  name: string;
  email?: string;
}

// ---------------------------------------------------------------------------
// The basic shape: iterate keyof T
// ---------------------------------------------------------------------------

type Optional<T> = { [K in keyof T]?: T[K] };
type OptionalUser = Optional<User>;
const optionalUser: OptionalUser = {}; // every field optional now
console.log(optionalUser);

// ---------------------------------------------------------------------------
// Adding / removing modifiers with +/-
// ---------------------------------------------------------------------------

type ReadonlyAll<T> = { readonly [K in keyof T]: T[K] };
type Mutable<T> = { -readonly [K in keyof T]: T[K] };
type Concrete<T> = { [K in keyof T]-?: T[K] };

const mutableUser: Mutable<User> = { id: 1, name: "Ada" };
mutableUser.id = 2; // ok now — readonly was stripped
console.log(mutableUser);

const concreteUser: Concrete<User> = { id: 1, name: "Ada", email: "a@example.com" };
// email is required here — Concrete<User> stripped the `?`
console.log(concreteUser);

// ---------------------------------------------------------------------------
// Homomorphic mapped types preserve structure automatically
// ---------------------------------------------------------------------------

// Optional<T> above didn't need to say "and keep readonly where it was" —
// homomorphic mapping does that for free. Only `?` changed; `id` is still
// readonly inside OptionalUser.
// const oops: OptionalUser = { id: undefined }; // still fine to omit
// optionalUser.id = 99; // Error: id is still readonly, inherited from User

// ---------------------------------------------------------------------------
// Key remapping with `as` — filtering keys by value type
// ---------------------------------------------------------------------------

type OmitByType<T, Excluded> = {
  [K in keyof T as T[K] extends Excluded ? never : K]: T[K];
};

interface Mixed {
  id: number;
  name: string;
  active: boolean;
}

type OnlyStrings = OmitByType<Mixed, number | boolean>; // { name: string }
const onlyStrings: OnlyStrings = { name: "hello" };
console.log(onlyStrings);

// The opposite: keep only keys whose value matches
type PickByType<T, Included> = {
  [K in keyof T as T[K] extends Included ? K : never]: T[K];
};

type OnlyNumbers = PickByType<Mixed, number>; // { id: number }
const onlyNumbers: OnlyNumbers = { id: 1 };
console.log(onlyNumbers);
