# 10 — Variance & Structural Typing

"Variance" is the answer to: given `Dog` is assignable to `Animal`, when is
`Container<Dog>` assignable to `Container<Animal>`? The answer depends on
*where* `T` is used inside `Container`.

## Covariance: outputs preserve the direction

If `T` only appears in "output" positions (return types, readonly
properties, array elements), the relationship matches the original: `Dog`
more specific than `Animal` ⇒ `Container<Dog>` more specific than
`Container<Animal>`.

```ts
class Animal { move(): void {} }
class Dog extends Animal { bark(): void {} }

function countAll(animals: Animal[]): number {
  return animals.length;
}

const dogs: Dog[] = [new Dog(), new Dog()];
countAll(dogs); // ok — Dog[] is assignable to Animal[]: arrays are covariant
```

Function *return types* work the same way: a `() => Dog` is assignable to
`() => Animal`, because anything expecting "a function that gives me an
Animal" is satisfied by "a function that gives me a (more specific) Dog."

## Contravariance: inputs flip the direction

If `T` appears in an "input" position (a function parameter), the
relationship *flips*:

```ts
type Handler<T> = (value: T) => void;

const handleAnimal: Handler<Animal> = (a) => console.log(a.move());
const handleDog: Handler<Dog> = handleAnimal; // ok!
```

This feels backwards until you think about *what the function needs to be
able to handle*. `handleAnimal` promises to deal with any `Animal` — which
means it can definitely deal with a `Dog` too (a `Dog` *is* an `Animal`).
So it's safe to use `handleAnimal` anywhere a `Handler<Dog>` is expected.
The reverse isn't safe: a function that only knows how to `.bark()` (a
`Handler<Dog>`) can't stand in for something that promises to handle *any*
`Animal`.

## The method-shorthand bivariance gotcha

TypeScript checks function-typed **properties** contravariantly (as above,
and correctly), but function-typed **methods** (shorthand syntax) are
checked **bivariantly** — loosely, in both directions — for backward
compatibility with older JS callback patterns. This is a known, deliberate
unsoundness:

```ts
interface StrictHandler<T> {
  handle: (value: T) => void; // property syntax — checked contravariantly (strict)
}
interface LooseHandler<T> {
  handle(value: T): void; // method syntax — checked bivariantly (loose)
}

const dogOnlyHandler = (dog: Dog) => dog.bark();

// let strict: StrictHandler<Animal> = { handle: dogOnlyHandler }; // Error (correctly rejected:
//   dogOnlyHandler can't safely handle every Animal, only Dogs)
let loose: LooseHandler<Animal> = { handle: dogOnlyHandler }; // compiles — this is the gotcha.
// Unsound: loose.handle(new Animal()) would type-check but crash calling .bark() on a plain Animal.
```

**Practical takeaway:** prefer property-style function types
(`handle: (value: T) => void`) over method-style (`handle(value: T): void`)
on generic interfaces/classes when you want the compiler to actually catch
parameter-type mistakes.

## Explicit variance annotations (`in` / `out`)

Since TS 4.7, you can annotate a type parameter's intended variance
directly, which improves error messages and catches accidental
variance violations in complex generic types:

```ts
interface Box<out T> {   // T only ever appears in output position
  readonly value: T;
}
```

This is opt-in documentation/enforcement, not something you need most of
the time — but it's a precise way to say "this generic is covariant in T,"
and the compiler will error if your definition doesn't actually match.

## Structural typing's dark side: accidental interchangeability

Because TypeScript is structural (module 00), two differently-named types
with the same shape are freely interchangeable — including when that's
*not* what you want:

```ts
function getUser(id: string) { /* ... */ }
function getProduct(id: string) { /* ... */ }

const userId = "user_123";
const productId = "prod_456";
getUser(productId); // compiles! both are just `string`
```

## Branding: opting into nominal typing where you need it

Add a fake, compile-time-only "tag" property to force the compiler to tell
these apart, even though they're both strings at runtime:

```ts
type Brand<T, B extends string> = T & { readonly __brand: B };

type UserId = Brand<string, "UserId">;
type ProductId = Brand<string, "ProductId">;

function createUserId(id: string): UserId {
  return id as UserId; // the one place you're allowed to assert the brand
}

function getUser(id: UserId) { /* ... */ }

const userId = createUserId("user_123");
getUser(userId); // ok
// getUser("user_123"); // Error: plain string isn't branded as UserId
// getUser(productId);  // Error: wrong brand entirely
```

The `__brand` property never exists at runtime — it's purely there to make
two structurally-identical types unequal to the type checker.

## What to do

Fill in `exercise.ts`, then:

```bash
npx vitest run modules/10-variance-and-structural-typing
npx vitest run --typecheck modules/10-variance-and-structural-typing
```
