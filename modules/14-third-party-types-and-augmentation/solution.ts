// Module 14 — Reference solution.
// Try the exercise yourself before reading this.

import { notify, type NotifierOptions } from "./notifier-lib";

declare module "./notifier-lib" {
  interface NotifierOptions {
    retries?: number;
  }
}

export function notifyWithRetries(options: NotifierOptions): string {
  const base = notify(options);
  return options.retries !== undefined ? `${base} (retries: ${options.retries})` : base;
}

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      APP_ENV?: "development" | "production" | "test";
    }
  }
}

export function getAppEnv(): "development" | "production" | "test" {
  const value = process.env.APP_ENV;
  if (value === "development" || value === "production" || value === "test") {
    return value;
  }
  return "development";
}
