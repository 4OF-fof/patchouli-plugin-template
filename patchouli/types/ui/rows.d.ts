import { type Accessor } from 'solid-js';
export interface VisibleRowsOptions<K> {
    /** スクロールする枠 */
    scroll: () => HTMLElement | undefined;
    count: () => number;
    /** i 番の行の上端の位置。count を渡すと末尾の位置。i について増えていく値にする */
    offset: (i: number) => number;
    /** i 番の行を見分ける値。先頭に見えている行を保つのに使う */
    key: (i: number) => K;
    /** key の行のいまの番号。was は覚えたときの番号。行がなくなっていれば -1 */
    find: (key: K, was: number) => number;
    /**
     * 一覧の中身。変わったら、スクロールしていなくても先頭の行を覚え直す。
     * 行の幅や高さが変わっただけでは覚え直さない。並べ直すたびに段の頭の行で覚え直すと、少しずつ前へずれていく
     */
    items?: () => unknown;
    /** 見えている範囲を測る前に呼ぶ。行の高さなどを測る */
    measure?: () => void;
    /** 行の位置が定まったか。定まるまでは先頭から first 行を描き、先頭の行を覚えない。省くと末尾の位置が 0 より大きいとき */
    ready?: () => boolean;
    /** 見えている所の上下に、この画面数分だけ描いておく。省くと 1 */
    ahead?: number;
    /** 行の位置が定まる前に描く行の数。省くと 40 */
    first?: number;
}
export interface VisibleRows {
    /** 描く行の範囲。終わりの番号は含まない */
    range: Accessor<readonly [number, number]>;
    /** 行を並べる要素に渡す ref */
    list: (el: HTMLElement) => void;
    /** 0 番の行の上端にある要素に渡す ref。list の要素の上端と違うときだけ渡す */
    origin: (el: HTMLElement) => void;
    /** 見えている範囲を測り直す。スクロールと大きさの変化では自動で呼ぶ */
    update: () => void;
    /** 覚えた先頭の行を、覚えたときと同じ位置に戻す。行の位置を変えたあとに呼ぶ */
    restore: () => void;
    /**
     * これから行の位置が変わるので、スクロールするまで先頭の行を同じ位置に保つ。
     * 描いた行の高さを測り直して位置が変わったときも、そのたびに戻す
     */
    hold: () => void;
    /** 見えている所の上端の、0 番の行の上端からの位置 */
    visibleTop: () => number;
}
export declare function useVisibleRows<K>(o: VisibleRowsOptions<K>): VisibleRows;
