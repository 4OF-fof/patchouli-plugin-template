export interface DragOptions {
    /** この距離（px）動かしたら始める。0 なら押したときに始める。省くと 4 */
    slop?: number;
    /** 始めたとき。false を返すと運ばない */
    start?: (e: PointerEvent) => boolean | void;
    move?: (e: PointerEvent) => void;
    /** 終わったとき。離したときは pointerup、やめたとき（pointercancel・Esc・窓の外で離した）は undefined。始めていなければ呼ばない */
    end?: (up: PointerEvent | undefined) => void;
    /** move を 1 フレームに 1 回にまとめる。離す前に最後の動きを渡す */
    perFrame?: boolean;
    /** Esc でやめる。動かしたあとなら、離したときの click も捨てる */
    escape?: boolean;
}
/**
 * 続く click を 1 回だけ捨てる。ドラッグを終えたときや、開いた元のボタンを押して一覧を閉じたときに使う。
 * 呼んだ部品が消えても捨てる。within を渡すと、その要素の中の click だけを捨てる。click の前に次の操作を始めたら何もしない
 */
export declare function swallowClick(win: Window, within?: Element): void;
/** pointerdown から呼ぶ。主ボタンだけを扱う */
export declare function startDrag(e: PointerEvent, o: DragOptions): void;
