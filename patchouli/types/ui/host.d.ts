import { type Accessor } from 'solid-js';
/** 部品を描いている窓。タブを別のウィンドウに出しても、処理は本体の窓の JS が受け持ち、DOM だけをそちらに置く。 */
export interface Host {
    win: Window;
    doc: Document;
    /** 本体の窓か。外のページの WebView など、本体の窓にしか置けないものがある。 */
    main: boolean;
}
export declare const MAIN_HOST: Host;
export declare const HostProvider: import("solid-js").Context<Accessor<Host>>;
/** タブの画面は窓のあいだを動くので、いまの窓を返す関数で受け取る。 */
export declare const useHost: () => Accessor<Host>;
/**
 * ダイアログ・ポップオーバー・ツールチップ・通知など、本体の窓の top layer に出した要素を知らせる関数を登録する。
 * 画面の下に別の表示（外のページなど）を置く使う側が、その上に要素を出すために使う。
 */
export declare const setCover: (f: (el: HTMLElement) => void) => void;
export declare const coverLayer: (el: HTMLElement) => void;
