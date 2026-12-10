declare const ORDER: readonly ["toast", "tooltip"];
export type OnTopRank = (typeof ORDER)[number];
/** data-on-top に渡す値 */
export declare const onTop: (rank: OnTopRank) => "tooltip" | "toast";
export {};
