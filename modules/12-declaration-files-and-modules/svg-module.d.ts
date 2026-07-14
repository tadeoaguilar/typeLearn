// Wildcard ambient module declarations (module specifiers containing `*`)
// are only recognized when declared in an actual `.d.ts` file — the same
// declaration inline in a regular `.ts` module produces
// "TS2664: Invalid module name in augmentation". See lesson.ts for where
// this gets used.
declare module "*.svg" {
  const src: string;
  export default src;
}
