import { type Frames } from './animate';
declare const FROM: {
    /** 下から少しせり上げる。画面やタブの中身 */
    rise: (r: number) => Frames;
    /** 上から下ろす。通知 */
    drop: (r: number) => Frames;
};
/**
 * 要素を出す動きを 1 度だけ付ける。隠していた要素を見せ直したときに繰り返さないよう、CSS でなく Web Animations で動かす。
 * ずれは `--rise` で決める。動きを減らす設定では動かさない。
 */
export declare function enter(el: Element | undefined, how: keyof typeof FROM): void;
export {};
