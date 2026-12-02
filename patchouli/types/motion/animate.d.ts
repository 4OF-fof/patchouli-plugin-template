import type { Timing } from './tokens';
export type Value = string | number;
/** プロパティごとの始めと終わりの値。プロパティ名は Web Animations と同じく camelCase で書く。 */
export type Frames = Record<string, readonly [Value, Value]>;
export interface AnimateOptions extends Timing {
    /** 動きの種類の名前。stopAll で同じ種類の動きをまとめて止めるときに使う */
    tag?: string;
}
export interface Motion {
    /** 動き始めてからの時間（ms）。ほかの動きと時刻を合わせるときに読み書きする */
    currentTime: number;
    /** 最後まで動いたら true、途中で止めたら false で解決する */
    readonly finished: Promise<boolean>;
    /** 止めて、動かす前の姿に戻す */
    stop(): void;
}
/**
 * el を frames の始めの値から終わりの値まで動かす。同じ el の同じプロパティを動かしている動きは止める。
 * 動きを減らす設定では動かさず、すぐに終える（finished は true で解決する）。
 */
export declare function animate(el: Element, frames: Frames, options: AnimateOptions): Motion;
/** root（subtree なら root の中の要素も）で動いている、tag の種類の動きを止める。 */
export declare function stopAll(root: Element, tag: string, subtree?: boolean): void;
/** frames の始めと終わりを入れ替える。 */
export declare function reverse(frames: Frames): Frames;
