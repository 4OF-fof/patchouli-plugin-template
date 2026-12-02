export interface MoveOptions {
    /** 端から先へ進むと反対の端に戻る */
    wrap?: boolean;
    /** いまの位置。省くとフォーカスのある項目 */
    at?: number;
    /** 先頭より前へ戻るときに移る要素（一覧の上の検索欄など） */
    before?: HTMLElement;
}
export interface RoveOptions extends MoveOptions {
    /** 移るキー。x は ← →、y は ↑ ↓、both は両方。省くと y */
    axis?: 'x' | 'y' | 'both';
    /** Home・End で端へ移る */
    edges?: boolean;
}
/** フォーカスを移し、見えるところまで送る */
export declare function focusInView(el: HTMLElement): void;
/**
 * items の中で、いまの項目から by だけ先（first・last なら端）の項目へフォーカスを移し、その項目を返す。
 * いまの項目がなければ、先へ進むときは先頭、戻るときは末尾に移る
 */
export declare function moveFocus(items: readonly HTMLElement[], by: number | 'first' | 'last', o?: MoveOptions): HTMLElement | undefined;
/** keydown から呼ぶ。移るキーなら moveFocus して既定の動きを止め、移った項目を返す。ほかのキーなら何もしない */
export declare function rove(e: KeyboardEvent, items: readonly HTMLElement[], o?: RoveOptions): HTMLElement | undefined;
