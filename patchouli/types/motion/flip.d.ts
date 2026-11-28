import { type Frames, type Motion } from './animate';
import type { Timing } from './tokens';
/** origin の左上からの位置と大きさ */
export interface Box {
    x: number;
    y: number;
    w: number;
    h: number;
}
/** 要素とそれを見分ける値の組。並べ直す前と後で同じ値の要素を対応させる */
export type Keyed<K> = Iterable<readonly [K, Element]>;
/**
 * 要素のいまの位置と大きさを origin からの位置で覚える。並べ直す前に呼ぶ。
 * FLIP で動いている途中なら、その途中の姿を覚えて動きを止める。
 */
export declare function measure<K>(items: Keyed<K>, origin: Element): Map<K, Box>;
export interface FlipOptions extends Timing {
    /** 覚えていない要素（加わった要素）を出す動き。省くと動かさない */
    appear?: Frames;
    /** この動きと同じ時刻から動かす */
    clock?: Motion;
}
/** 並べ直したあとに呼び、要素を before で覚えた位置から今の位置へ動かす。大きさの違いは拡大と縮小で埋める。 */
export declare function flip<K>(items: Keyed<K>, origin: Element, before: ReadonlyMap<K, Box>, options: FlipOptions): void;
