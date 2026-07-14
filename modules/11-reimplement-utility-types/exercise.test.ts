import { describe, expectTypeOf, it } from "vitest";
import type {
  MyOmit,
  MyParameters,
  MyPartial,
  MyPick,
  MyRecord,
  MyRequired,
  MyReturnType,
} from "./exercise";

interface Article {
  id: number;
  title: string;
  body: string;
  authorId?: number;
}

describe("MyPartial / MyRequired", () => {
  it("MyPartial makes every property optional", () => {
    expectTypeOf<MyPartial<Article>>().toEqualTypeOf<{
      id?: number;
      title?: string;
      body?: string;
      authorId?: number;
    }>();
  });

  it("MyRequired makes every property mandatory", () => {
    expectTypeOf<MyRequired<Article>>().toEqualTypeOf<{
      id: number;
      title: string;
      body: string;
      authorId: number;
    }>();
  });
});

describe("MyPick / MyOmit", () => {
  it("MyPick keeps only the listed keys", () => {
    expectTypeOf<MyPick<Article, "id" | "title">>().toEqualTypeOf<{
      id: number;
      title: string;
    }>();
  });

  it("MyOmit drops the listed keys", () => {
    expectTypeOf<MyOmit<Article, "body" | "authorId">>().toEqualTypeOf<{
      id: number;
      title: string;
    }>();
  });
});

describe("MyRecord", () => {
  it("maps every key in the union to the same value type", () => {
    expectTypeOf<MyRecord<"math" | "science", number>>().toEqualTypeOf<{
      math: number;
      science: number;
    }>();
  });
});

describe("MyReturnType / MyParameters", () => {
  function createArticle(title: string, body: string): Article {
    return { id: 1, title, body };
  }

  it("MyReturnType extracts the function's return type", () => {
    expectTypeOf<MyReturnType<typeof createArticle>>().toEqualTypeOf<Article>();
  });

  it("MyParameters extracts the function's parameter tuple", () => {
    expectTypeOf<MyParameters<typeof createArticle>>().toEqualTypeOf<
      [string, string]
    >();
  });
});
