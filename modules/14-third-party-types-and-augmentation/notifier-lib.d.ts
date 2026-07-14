// Pretend this shipped inside an installed package — you don't own this
// file and shouldn't edit it. See exercise.ts for how to extend it anyway.
export interface NotifierOptions {
  channel: string;
}

export declare function notify(options: NotifierOptions): string;
