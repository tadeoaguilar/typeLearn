// Module 10 — Variance & Structural Typing

class Animal {
  move(): void {
    console.log("moving");
  }
}
class Dog extends Animal {
  bark(): void {
    console.log("woof");
  }
}

// ---------------------------------------------------------------------------
// Covariance: arrays and return types
// ---------------------------------------------------------------------------

function countAll(animals: Animal[]): number {
  return animals.length;
}
const dogs: Dog[] = [new Dog(), new Dog()];
countAll(dogs); // ok — Dog[] is assignable to Animal[]

function makeAnimal(): Animal {
  return new Animal();
}
function makeDog(): Dog {
  return new Dog();
}
let animalFactory: () => Animal = makeAnimal;
animalFactory = makeDog; // still ok — () => Dog assignable to () => Animal
console.log(animalFactory());

// ---------------------------------------------------------------------------
// Contravariance: function parameters
// ---------------------------------------------------------------------------

type Handler<T> = (value: T) => void;

const handleAnimal: Handler<Animal> = (a) => a.move();
const handleDog: Handler<Dog> = handleAnimal; // ok — see README for why
handleDog(new Dog());

// ---------------------------------------------------------------------------
// Method-shorthand bivariance gotcha
// ---------------------------------------------------------------------------

interface StrictHandler<T> {
  handle: (value: T) => void; // property syntax: checked contravariantly
}
interface LooseHandler<T> {
  handle(value: T): void; // method syntax: checked bivariantly
}

const dogOnlyHandler = (dog: Dog) => dog.bark();

// Uncomment to see the correctly-rejected case: dogOnlyHandler can't safely
// handle every Animal (only Dogs), so property-syntax rejects it:
// const strict: StrictHandler<Animal> = { handle: dogOnlyHandler }; // Error

// This compiles even though it has the exact same problem as the rejected
// line above — method syntax skips the strict contravariant check:
const loose: LooseHandler<Animal> = { handle: dogOnlyHandler };
// Unsound in practice: this type-checks, but calling loose.handle(new Animal())
// would crash trying to call .bark() on a plain Animal.
loose.handle(new Dog()); // fine at runtime, only because we happened to pass a Dog

// ---------------------------------------------------------------------------
// Explicit variance annotations
// ---------------------------------------------------------------------------

interface Box<out T> {
  readonly value: T;
}
const dogBox: Box<Dog> = { value: new Dog() };
const animalBox: Box<Animal> = dogBox; // ok — Box is declared covariant in T
console.log(animalBox.value);

// ---------------------------------------------------------------------------
// Structural typing's dark side + branding
// ---------------------------------------------------------------------------

function getUserUnbranded(id: string) {
  return id;
}
function getProductUnbranded(id: string) {
  return id;
}
const rawProductId = "prod_456";
getUserUnbranded(rawProductId); // compiles! both are just `string` — probably a bug

type Brand<T, B extends string> = T & { readonly __brand: B };
type UserId = Brand<string, "UserId">;
type ProductId = Brand<string, "ProductId">;

function createUserId(id: string): UserId {
  return id as UserId;
}
function createProductId(id: string): ProductId {
  return id as ProductId;
}
function getUser(id: UserId) {
  return id;
}

const userId = createUserId("user_123");
const productId = createProductId("prod_456");
getUser(userId); // ok
// getUser("user_123");  // Error: plain string isn't branded
// getUser(productId);   // Error: wrong brand
console.log(productId);
