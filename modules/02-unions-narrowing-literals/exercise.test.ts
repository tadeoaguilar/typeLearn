import { describe, expect, expectTypeOf, it } from "vitest";
import {
  canEdit,
  describePayment,
  isCardPayment,
  roles,
  type CardPayment,
  type PaymentMethod,
  type Role,
} from "./exercise";

describe("PaymentMethod discriminated union", () => {
  it("accepts all three variants", () => {
    const card: PaymentMethod = { kind: "card", last4: "4242" };
    const cash: PaymentMethod = { kind: "cash" };
    const wire: PaymentMethod = { kind: "wire", iban: "DE89..." };
    expect(card.kind).toBe("card");
    expect(cash.kind).toBe("cash");
    expect(wire.kind).toBe("wire");
  });
});

describe("describePayment", () => {
  it("describes a card payment", () => {
    expect(describePayment({ kind: "card", last4: "1234" })).toBe(
      "Card ending in 1234",
    );
  });

  it("describes a cash payment", () => {
    expect(describePayment({ kind: "cash" })).toBe("Cash");
  });

  it("describes a wire payment", () => {
    expect(describePayment({ kind: "wire", iban: "DE89370400440532013000" })).toBe(
      "Wire to DE89370400440532013000",
    );
  });
});

describe("isCardPayment", () => {
  it("narrows to CardPayment when true", () => {
    const method: PaymentMethod = { kind: "card", last4: "9999" };
    if (isCardPayment(method)) {
      expectTypeOf(method).toEqualTypeOf<CardPayment>();
      expect(method.last4).toBe("9999");
    } else {
      throw new Error("expected isCardPayment to return true");
    }
  });

  it("returns false for non-card payments", () => {
    expect(isCardPayment({ kind: "cash" })).toBe(false);
    expect(isCardPayment({ kind: "wire", iban: "x" })).toBe(false);
  });
});

describe("Role derived from `as const` array", () => {
  it("Role is exactly the union of the roles array's elements", () => {
    expectTypeOf<Role>().toEqualTypeOf<"admin" | "editor" | "viewer">();
  });

  it("roles array still holds its runtime values", () => {
    expect(roles).toEqual(["admin", "editor", "viewer"]);
  });
});

describe("canEdit", () => {
  it("allows admin and editor", () => {
    expect(canEdit("admin")).toBe(true);
    expect(canEdit("editor")).toBe(true);
  });

  it("disallows viewer", () => {
    expect(canEdit("viewer")).toBe(false);
  });
});
