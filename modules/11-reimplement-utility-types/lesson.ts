// Module 11 — Reimplement the Built-in Utility Types
//
// Named My* here to avoid shadowing the real global utility types — but
// these are exactly how the real ones are defined (see README).

// ---------------------------------------------------------------------------
// Partial / Required
// ---------------------------------------------------------------------------

type MyPartial<T> = { [P in keyof T]?: T[P] };
type MyRequired<T> = { [P in keyof T]-?: T[P] };

interface Draft {
  title: string;
  content?: string;
}

const partialDraft: MyPartial<Draft> = {}; // everything optional
const requiredDraft: MyRequired<Draft> = { title: "Hi", content: "Body" }; // content now mandatory
console.log(partialDraft, requiredDraft);

// ---------------------------------------------------------------------------
// Pick / Omit
// ---------------------------------------------------------------------------

type MyPick<T, K extends keyof T> = { [P in K]: T[P] };
type MyOmit<T, K extends PropertyKey> = MyPick<T, Exclude<keyof T, K>>;

interface Article {
  id: number;
  title: string;
  body: string;
  authorId: number;
}

type ArticlePreview = MyPick<Article, "id" | "title">;
type ArticleWithoutBody = MyOmit<Article, "body">;

const preview: ArticlePreview = { id: 1, title: "Hello" };
const withoutBody: ArticleWithoutBody = { id: 1, title: "Hello", authorId: 7 };
console.log(preview, withoutBody);

// ---------------------------------------------------------------------------
// Record
// ---------------------------------------------------------------------------

type MyRecord<K extends PropertyKey, V> = { [P in K]: V };

type Scores = MyRecord<"math" | "science", number>;
const scores: Scores = { math: 90, science: 85 };
console.log(scores);

// ---------------------------------------------------------------------------
// ReturnType / Parameters
// ---------------------------------------------------------------------------

type MyReturnType<T extends (...args: never[]) => unknown> = T extends (
  ...args: never[]
) => infer R
  ? R
  : never;

type MyParameters<T extends (...args: never[]) => unknown> = T extends (
  ...args: infer P
) => unknown
  ? P
  : never;

function createArticle(title: string, body: string): Article {
  return { id: 1, title, body, authorId: 1 };
}

type CreateArticleReturn = MyReturnType<typeof createArticle>; // Article
type CreateArticleParams = MyParameters<typeof createArticle>; // [string, string]

const newArticle: CreateArticleReturn = createArticle("Title", "Body");
const args: CreateArticleParams = ["Title", "Body"];
console.log(newArticle, args);
