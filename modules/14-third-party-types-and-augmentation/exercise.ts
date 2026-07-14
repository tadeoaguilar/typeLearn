// Module 14 — Exercise

import { notify, type NotifierOptions } from "./notifier-lib";

// TODO 1: Merge a new optional `retries?: number` property into
// NotifierOptions (declared in notifier-lib.d.ts, which you don't edit).
// See README for the exact pattern.

// TODO 2: Implement notifyWithRetries — calls notify(options), and if
// options.retries is set, appends ` (retries: N)` to the result.
export function notifyWithRetries(options: NotifierOptions): string {
  throw new Error("not implemented");
}

// TODO 3: Augment NodeJS.ProcessEnv (from @types/node) with a new property
// APP_ENV, typed as "development" | "production" | "test" (all optional,
// since the variable might not be set at all).

// TODO 4: Implement getAppEnv — reads process.env.APP_ENV and returns it if
// it's one of the three valid values, otherwise defaults to "development".
export function getAppEnv(): "development" | "production" | "test" {
  throw new Error("not implemented");
}
