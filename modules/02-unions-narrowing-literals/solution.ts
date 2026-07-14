// Module 02 — Reference solution.
// Try the exercise yourself before reading this.

export interface CardPayment {
  kind: "card";
  last4: string;
}
export interface CashPayment {
  kind: "cash";
}
export interface WirePayment {
  kind: "wire";
  iban: string;
}
export type PaymentMethod = CardPayment | CashPayment | WirePayment;

function assertNever(x: never): never {
  throw new Error(`Unhandled case: ${JSON.stringify(x)}`);
}

export function describePayment(method: PaymentMethod): string {
  switch (method.kind) {
    case "card":
      return `Card ending in ${method.last4}`;
    case "cash":
      return "Cash";
    case "wire":
      return `Wire to ${method.iban}`;
    default:
      return assertNever(method);
  }
}

export function isCardPayment(method: PaymentMethod): method is CardPayment {
  return method.kind === "card";
}

export const roles = ["admin", "editor", "viewer"] as const;
export type Role = (typeof roles)[number];

export function canEdit(role: Role): boolean {
  return role === "admin" || role === "editor";
}
