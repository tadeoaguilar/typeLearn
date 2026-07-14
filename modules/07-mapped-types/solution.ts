// Module 07 — Reference solution.
// Try the exercise yourself before reading this.

export type Nullable<T> = { [K in keyof T]: T[K] | null };

export type Mutable<T> = { -readonly [K in keyof T]: T[K] };

export type OmitByType<T, Excluded> = {
  [K in keyof T as T[K] extends Excluded ? never : K]: T[K];
};

export type PickByType<T, Included> = {
  [K in keyof T as T[K] extends Included ? K : never]: T[K];
};
