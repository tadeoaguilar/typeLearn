// Module 14 — Third-Party Types & Augmentation

import { notify, type NotifierOptions } from "./notifier-lib";

// ---------------------------------------------------------------------------
// Augmenting a module you don't own
// ---------------------------------------------------------------------------

// This merges into notifier-lib's own NotifierOptions interface, everywhere
// in the project — not just in this file.
declare module "./notifier-lib" {
  interface NotifierOptions {
    retries?: number;
  }
}

const options: NotifierOptions = { channel: "alerts", retries: 3 };
console.log(notify(options)); // "channel" from the original .d.ts
console.log(options.retries); // "retries" from our augmentation

// ---------------------------------------------------------------------------
// Augmenting a real installed package: @types/node's NodeJS.ProcessEnv
// ---------------------------------------------------------------------------

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      LESSON_DEMO_VAR?: string;
    }
  }
}

// Every other env var is still the general `string | undefined`:
console.log(process.env.LESSON_DEMO_VAR); // now specifically recognized
console.log(process.env.PATH); // still string | undefined, from the index signature
