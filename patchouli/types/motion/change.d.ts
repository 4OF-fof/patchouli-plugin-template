import { type Accessor } from 'solid-js';
/**
 * source の値が変わったときだけ fn を呼ぶ。最初の値と、同じ値での呼び直しでは呼ばない。
 * 描き始めは動かさず、変わったときだけ動かすのに使う。
 */
export declare function onChange<T>(source: Accessor<T>, fn: (next: T, prev: T) => void, equals?: (a: T, b: T) => boolean): void;
