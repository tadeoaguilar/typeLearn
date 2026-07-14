// Module 02 — Unions, Narrowing, Literals

// ---------------------------------------------------------------------------
// Union types and typeof narrowing
// ---------------------------------------------------------------------------

function printId(id: string | number): void {
  if (typeof id === "string") {
    console.log(id.toUpperCase()); // narrowed to string
  } else {
    console.log(id.toFixed(2)); // narrowed to number
  }
}
printId("abc");
printId(3.14159);

// ---------------------------------------------------------------------------
// Literal types and widening
// ---------------------------------------------------------------------------

type Direction = "up" | "down" | "left" | "right";

function move(direction: Direction) {
  console.log(`moving ${direction}`);
}

let widened = "up"; // inferred as `string` — widened, because `let` can be reassigned
widened = "sideways"; // legal at the type level: widened is just `string`
// move(widened); // Error: `string` is not assignable to `Direction`

const notWidened = "up"; // inferred as the literal type "up"
move(notWidened); // ok

// ---------------------------------------------------------------------------
// `in` narrowing and `instanceof` narrowing
// ---------------------------------------------------------------------------

interface Circle {
  radius: number;
}
interface Square {
  side: number;
}

function area1(shape: Circle | Square): number {
  if ("radius" in shape) {
    return Math.PI * shape.radius ** 2; // narrowed to Circle
  }
  return shape.side ** 2; // narrowed to Square
}
console.log(area1({ radius: 2 }));

class NetworkError extends Error {
  constructor(public statusCode: number) {
    super(`Network error ${statusCode}`);
  }
}
class ValidationError extends Error {
  constructor(public field: string) {
    super(`Invalid field ${field}`);
  }
}

function handle(error: NetworkError | ValidationError) {
  if (error instanceof NetworkError) {
    console.log(error.statusCode); // narrowed to NetworkError
  } else {
    console.log(error.field); // narrowed to ValidationError
  }
}
handle(new NetworkError(500));

// ---------------------------------------------------------------------------
// Custom type predicates
// ---------------------------------------------------------------------------

interface Cat {
  meow(): void;
}
interface Dog {
  bark(): void;
}

function isCat(animal: Cat | Dog): animal is Cat {
  return typeof (animal as Cat).meow === "function";
}

function speak(animal: Cat | Dog) {
  if (isCat(animal)) {
    animal.meow(); // narrowed to Cat by the predicate
  } else {
    animal.bark(); // narrowed to Dog
  }
}
speak({ meow: () => console.log("meow") });

// ---------------------------------------------------------------------------
// Discriminated unions + exhaustiveness checking
// ---------------------------------------------------------------------------

type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number }
  | { kind: "rectangle"; width: number; height: number };

function assertNever(x: never): never {
  throw new Error(`Unhandled case: ${JSON.stringify(x)}`);
}

function area2(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.side ** 2;
    case "rectangle":
      return shape.width * shape.height;
    default:
      // If you add a new Shape variant above and forget a case here,
      // `shape` in this branch stops being assignable to `never` and
      // this line fails to compile — that's the whole point.
      return assertNever(shape);
  }
}
console.log(area2({ kind: "rectangle", width: 3, height: 4 }));

// ---------------------------------------------------------------------------
// `as const`
// ---------------------------------------------------------------------------

const statuses = ["pending", "active", "done"] as const;
// type of statuses: readonly ["pending", "active", "done"]

type Status = (typeof statuses)[number];
// type Status = "pending" | "active" | "done"

function setStatus(status: Status) {
  console.log(status);
}
setStatus("active");
// setStatus("cancelled"); // Error: not one of the allowed literals
