import { afterEach, describe, expect, expectTypeOf, it } from "vitest";
import { getAppEnv, notifyWithRetries } from "./exercise";

describe("notifyWithRetries", () => {
  it("passes through to notify when retries is unset", () => {
    expect(notifyWithRetries({ channel: "alerts" })).toBe("[alerts] notified");
  });

  it("appends the retry count when retries is set", () => {
    expect(notifyWithRetries({ channel: "alerts", retries: 3 })).toBe(
      "[alerts] notified (retries: 3)",
    );
  });
});

describe("getAppEnv", () => {
  afterEach(() => {
    delete process.env.APP_ENV;
  });

  it("returns the configured value when valid", () => {
    process.env.APP_ENV = "production";
    expect(getAppEnv()).toBe("production");
  });

  it("defaults to development when unset", () => {
    delete process.env.APP_ENV;
    expect(getAppEnv()).toBe("development");
  });

  it("defaults to development when set to something invalid", () => {
    // Simulates a misconfigured .env file — bypass the type on purpose.
    (process.env as Record<string, string>).APP_ENV = "staging";
    expect(getAppEnv()).toBe("development");
  });

  it("has the correct return type", () => {
    expectTypeOf(getAppEnv()).toEqualTypeOf<"development" | "production" | "test">();
  });
});
