import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["modules/**/*.test.ts"],
    typecheck: {
      enabled: true,
      include: ["modules/**/*.test.ts"],
      tsconfig: "./tsconfig.json",
    },
  },
});
