// @ts-check
import js from "@eslint/js";
import tseslint from "typescript-eslint";

// Flat config (ESLint 9+). See modules/13-tsconfig-and-tooling for a walkthrough
// of why these specific rules are enabled.
export default tseslint.config(
  js.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      // Exercises intentionally contain unused TODO placeholders and empty
      // "fill this interface in" stubs; keep these warnings rather than
      // errors so the scaffold isn't red before you start.
      "@typescript-eslint/no-unused-vars": "warn",
      "@typescript-eslint/no-empty-object-type": "warn",
      // expectTypeOf(obj.method) is a standard type-testing idiom in this
      // repo's test files — it never actually calls the method unbound, it
      // just reads its type, so the usual "unbound method" risk doesn't apply.
      "@typescript-eslint/unbound-method": "off",
    },
  },
  {
    // Plain vendored JS in module 12 (untyped by design) and this config
    // file itself aren't part of tsconfig.json's program, so type-aware
    // rules can't run on them — fall back to syntax-only linting.
    files: ["**/*.js"],
    ...tseslint.configs.disableTypeChecked,
  },
  {
    // Module 12 deliberately teaches `declare namespace` (the pre-ES-modules
    // ambient style), and module 14 uses `namespace NodeJS` to augment
    // @types/node's ProcessEnv — the only way to do that augmentation is
    // through a namespace, so the rule steering people away from it doesn't apply.
    files: [
      "modules/12-declaration-files-and-modules/lesson.ts",
      "modules/14-third-party-types-and-augmentation/lesson.ts",
      "modules/14-third-party-types-and-augmentation/solution.ts",
      "modules/14-third-party-types-and-augmentation/exercise.ts",
    ],
    rules: {
      "@typescript-eslint/no-namespace": "off",
    },
  },
  {
    ignores: ["node_modules/**"],
  },
);
