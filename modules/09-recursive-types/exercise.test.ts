import { describe, expectTypeOf, it } from "vitest";
import type {
  DeepPartial,
  DeepReadonly,
  ExtractRouteParams,
  TupleToUnion,
} from "./exercise";

interface Config {
  server: { host: string; port: number };
  debug: boolean;
}

describe("DeepPartial", () => {
  it("makes every nested property optional", () => {
    expectTypeOf<DeepPartial<Config>>().toEqualTypeOf<{
      server?: { host?: string; port?: number };
      debug?: boolean;
    }>();
  });

  it("allows a partially-filled nested object", () => {
    const partial: DeepPartial<Config> = { server: { host: "localhost" } };
    expectTypeOf(partial).toEqualTypeOf<DeepPartial<Config>>();
  });

  it("leaves primitives unchanged (recursion base case)", () => {
    expectTypeOf<DeepPartial<string>>().toEqualTypeOf<string>();
  });
});

describe("DeepReadonly", () => {
  it("makes every nested property readonly", () => {
    const readonlyConfig: DeepReadonly<Config> = {
      server: { host: "localhost", port: 8080 },
      debug: false,
    };
    // @ts-expect-error debug is readonly at the top level
    readonlyConfig.debug = true;
    // @ts-expect-error host is readonly at the nested level too
    readonlyConfig.server.host = "elsewhere";
  });
});

describe("TupleToUnion", () => {
  it("unions a tuple's element types", () => {
    expectTypeOf<TupleToUnion<["red", "green", "blue"]>>().toEqualTypeOf<
      "red" | "green" | "blue"
    >();
  });
});

describe("ExtractRouteParams", () => {
  it("extracts a single param", () => {
    expectTypeOf<ExtractRouteParams<"/users/:id">>().toEqualTypeOf<"id">();
  });

  it("extracts multiple params recursively", () => {
    expectTypeOf<
      ExtractRouteParams<"/users/:id/posts/:postId">
    >().toEqualTypeOf<"id" | "postId">();
  });

  it("returns never when there are no params", () => {
    expectTypeOf<ExtractRouteParams<"/health">>().toEqualTypeOf<never>();
  });
});
