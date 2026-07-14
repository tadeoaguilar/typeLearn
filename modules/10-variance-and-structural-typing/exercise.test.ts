import { describe, expect, it } from "vitest";
import {
  Animal,
  Dog,
  createProductId,
  createUserId,
  getUser,
  type Box,
  type ProductId,
  type StrictHandler,
  type UserId,
} from "./exercise";

describe("Brand / createUserId / createProductId", () => {
  it("produces a value that behaves like a string at runtime", () => {
    const userId = createUserId("user_123");
    expect(userId).toBe("user_123");
    expect(getUser(userId)).toBe("user_123");
  });

  it("rejects a plain, unbranded string", () => {
    // @ts-expect-error a plain string is not a branded UserId
    getUser("user_123");
  });

  it("rejects a differently-branded id, even though both are strings", () => {
    const productId: ProductId = createProductId("prod_456");
    // @ts-expect-error ProductId is not assignable to UserId
    getUser(productId);
  });
});

describe("Box<T> variance", () => {
  it("Box<Dog> is assignable to Box<Animal> once T is marked `out`", () => {
    const dogBox: Box<Dog> = { value: new Dog() };
    const animalBox: Box<Animal> = dogBox;
    expect(animalBox.value).toBeInstanceOf(Animal);
  });
});

describe("StrictHandler bivariance fix", () => {
  it("rejects a Dog-only handler where an Animal handler is required", () => {
    const dogOnlyHandler = (dog: Dog) => dog.bark();
    // @ts-expect-error dogOnlyHandler can't safely handle every Animal
    const handler: StrictHandler<Animal> = { handle: dogOnlyHandler };
  });
});
