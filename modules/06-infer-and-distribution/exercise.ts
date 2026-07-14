// Module 06 — Exercise
//
// Pure type-level exercises — implement each type alias.

// TODO 1: Implement ElementType<T> — the element type of an array, or T
// itself if T isn't an array.
export type ElementType<T> = unknown; // <-- replace

// TODO 2: Implement UnwrapPromise<T> — unwraps one level of Promise, or
// returns T unchanged if it isn't a Promise. (Distributes automatically
// over unions — try it with a union in the test file.)
export type UnwrapPromise<T> = unknown; // <-- replace

// TODO 3: Implement Head<T> and Tail<T> for tuple types, using infer to
// destructure the first element / the rest.
export type Head<T extends unknown[]> = unknown; // <-- replace
export type Tail<T extends unknown[]> = unknown; // <-- replace

// TODO 4: Implement Last<T> — the last element of a tuple type. Hint: infer
// the "everything except the last element" part as a rest pattern too, even
// though you won't use it.
export type Last<T extends unknown[]> = unknown; // <-- replace
