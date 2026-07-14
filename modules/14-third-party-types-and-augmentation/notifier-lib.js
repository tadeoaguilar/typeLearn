// A stand-in for an installed third-party package that already ships its
// own types (notifier-lib.d.ts, right next to this file) — you don't edit
// either of these two files; the exercise is in exercise.ts.
export function notify(options) {
  return `[${options.channel}] notified`;
}
