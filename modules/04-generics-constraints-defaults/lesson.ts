// Module 04 — Generic Constraints & Defaults

// ---------------------------------------------------------------------------
// extends constraints
// ---------------------------------------------------------------------------

function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}
console.log(longest("abc", "de"));
console.log(longest([1, 2], [1, 2, 3]));
// console.log(longest(3, 4)); // Error: number has no .length

// ---------------------------------------------------------------------------
// keyof constraints — safe property access
// ---------------------------------------------------------------------------

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { id: 1, name: "Ada", active: true };
const userName = getProperty(user, "name"); // inferred: string
const userActive = getProperty(user, "active"); // inferred: boolean
console.log(userName, userActive);
// getProperty(user, "email"); // Error: "email" is not a key of typeof user

// ---------------------------------------------------------------------------
// Default type parameters
// ---------------------------------------------------------------------------

interface ApiResponse<T = unknown> {
  data: T;
  status: number;
}

interface User {
  id: number;
  name: string;
}

const loose: ApiResponse = { data: "anything", status: 200 }; // T defaults to unknown
const strict: ApiResponse<User> = { data: { id: 1, name: "Ada" }, status: 200 };
console.log(loose, strict);

// ---------------------------------------------------------------------------
// Constraint + default together
// ---------------------------------------------------------------------------

interface Container<T extends object = Record<string, never>> {
  value: T;
}

const emptyContainer: Container = { value: {} };
const userContainer: Container<User> = { value: { id: 1, name: "Ada" } };
console.log(emptyContainer, userContainer);

// ---------------------------------------------------------------------------
// Constraints shape what's inferable, not just what's checkable
// ---------------------------------------------------------------------------

// Because K is constrained to `keyof T`, the compiler can compute the exact
// return type `T[K]` — this only works *because* of the constraint. Without
// `K extends keyof T`, `key: string` would make `obj[key]` a type error,
// since plain object types have no index signature.
function setProperty<T, K extends keyof T>(obj: T, key: K, value: T[K]): T {
  return { ...obj, [key]: value };
}
const updatedUser = setProperty(user, "name", "Grace"); // value must be string here
console.log(updatedUser);
// setProperty(user, "name", 42); // Error: 42 is not assignable to string
