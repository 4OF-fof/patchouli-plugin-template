import { type Accessor } from 'solid-js';
export interface Size {
    w: number;
    h: number;
}
export interface ResizeOptions {
    /**
     * true なら、通知を受けたフレームの描く前に呼ぶ。要素の style を直に書き換えて位置を合わせるだけの処理に使う。
     * Solid の値を書き換えると、開いたばかりの画面の描画などほかの描き直しも同じフレームに入り、測り切れずにエラーになる。
     * 省くと次のフレームに回す
     */
    sameFrame?: boolean;
}
export interface ResizeWatch {
    observe(el: Element): void;
    unobserve(el: Element): void;
}
/** observe した要素の大きさが変わったら、変わった要素と通知を fn に渡す。置いた所が片付くと止める。 */
export declare function useResize(fn: (changed: ReadonlyMap<Element, ResizeObserverEntry>) => void, o?: ResizeOptions): ResizeWatch;
/** el の内側の大きさ。描かれていないあいだは前の値のまま。測るまでは undefined。 */
export declare function useSize(el: () => Element | null | undefined): Accessor<Size | undefined>;
/** 縦横比 ratio（幅 / 高さ）を保って box に収まる大きさ。幅は max より広げない。 */
export declare function contain(box: Size, ratio: number, max?: number): Size;
