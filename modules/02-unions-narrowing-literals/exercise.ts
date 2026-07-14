// Module 02 — Exercise

// TODO 1: Define three interfaces and a discriminated union from them, all
// variants sharing a `kind` literal property:
//   CardPayment: { kind: "card"; last4: string }
//   CashPayment: { kind: "cash" }
//   WirePayment: { kind: "wire"; iban: string }
//   PaymentMethod = CardPayment | CashPayment | WirePayment
export interface CardPayment {
  kind: "card";
  last4: string;
}
// TODO: CashPayment, WirePayment
export type PaymentMethod = CardPayment; // <-- extend into the full union

// Same pattern as the lesson's assertNever — used for exhaustiveness checks.
function assertNever(x: never): never {
  throw new Error(`Unhandled case: ${JSON.stringify(x)}`);
}

// TODO 2: Implement describePayment using a switch over `method.kind` with an
// exhaustiveness-checked default branch (call assertNever in the default).
//   card -> `Card ending in ${last4}`
//   cash -> `Cash`
//   wire -> `Wire to ${iban}`
export function describePayment(method: PaymentMethod): string {
  throw new Error("not implemented");
}

// TODO 3: Turn this into a real type predicate (change the return type from
// `boolean` to `method is CardPayment`) and implement the check.
export function isCardPayment(method: PaymentMethod): boolean {
  throw new Error("not implemented");
}

// TODO 4: Use `as const` on this array, then derive a `Role` union type from
// it using an indexed access type: (typeof roles)[number].
export const roles = ["admin", "editor", "viewer"];
export type Role = unknown; // <-- replace with the derived union

// TODO 5: Implement canEdit — true for "admin" and "editor", false for "viewer".
export function canEdit(role: Role): boolean {
  throw new Error("not implemented");
}
