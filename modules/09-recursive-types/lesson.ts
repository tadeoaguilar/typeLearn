// Module 09 — Recursive Types

// ---------------------------------------------------------------------------
// Recursive mapped types: DeepPartial
// ---------------------------------------------------------------------------

type DeepPartial<T> = T extends object ? { [K in keyof T]?: DeepPartial<T[K]> } : T;

interface Config {
  server: { host: string; port: number };
  debug: boolean;
}

const partialConfig: DeepPartial<Config> = {
  server: { host: "localhost" }, // port omitted — fine, it's deeply optional
};
console.log(partialConfig);

// ---------------------------------------------------------------------------
// A genuinely self-referential type: JSON
// ---------------------------------------------------------------------------

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

const doc: Json = {
  name: "Ada",
  active: true,
  tags: ["scientist", "programmer"],
  address: { city: "London", zip: null },
};
console.log(doc);

// ---------------------------------------------------------------------------
// Tuple-to-union
// ---------------------------------------------------------------------------

type TupleToUnion<T extends readonly unknown[]> = T[number];

type Colors = TupleToUnion<["red", "green", "blue"]>; // "red" | "green" | "blue"
const color: Colors = "green";
console.log(color);

// ---------------------------------------------------------------------------
// Recursive template literal types
// ---------------------------------------------------------------------------

type ExtractRouteParams<T extends string> =
  T extends `${string}:${infer Param}/${infer Rest}`
    ? Param | ExtractRouteParams<Rest>
    : T extends `${string}:${infer Param}`
      ? Param
      : never;

type Params = ExtractRouteParams<"/users/:id/posts/:postId">;
// "id" | "postId"
const param: Params = "postId";
console.log(param);
