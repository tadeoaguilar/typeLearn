// Module 07 — Exercise

// TODO 1: Implement Nullable<T> — every property's value type becomes
// `T[K] | null`, modifiers (readonly/optional) unchanged.
export type Nullable<T> = unknown; // <-- replace

// TODO 2: Implement Mutable<T> — strips `readonly` from every property.
export type Mutable<T> = unknown; // <-- replace

// TODO 3: Implement OmitByType<T, Excluded> using key remapping with `as` —
// drops every property whose value type is assignable to `Excluded`.
export type OmitByType<T, Excluded> = unknown; // <-- replace

// TODO 4: Implement PickByType<T, Included> — the opposite of OmitByType:
// keeps only properties whose value type is assignable to `Included`.
export type PickByType<T, Included> = unknown; // <-- replace
