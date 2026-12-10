import { type Accessor } from 'solid-js';
/** 部品を描いている窓。タブを別のウィンドウに出しても、処理は本体の窓の JS が受け持ち、DOM だけをそちらに置く。 */
export interface Host {
    win: Window;
    doc: Document;
    /** 本体の窓か。外のページの WebView など、本体の窓にしか置けないものがある。 */
    main: boolean;
}
export declare const MAIN_HOST: Host;
type Install = (h: Host) => (() => void) | void;
/** 開いている窓。先頭は本体の窓。 */
export declare const openHosts: Accessor<readonly Host[]>;
/** 窓 win の Host。開いていなければ undefined。 */
export declare const hostOf: (win: Window | null | undefined) => Host | undefined;
/** 別のウィンドウを加える。窓を閉じたときと中身が作り直されたときは、返す関数で外す。 */
export declare function addHost(h: Host): () => void;
/** 開いているすべての窓と、これから開く窓に f を当てる。f が返す関数は、窓を外したときと、返す関数を呼んだときに呼ぶ。 */
export declare function eachHost(f: Install): () => void;
export declare const HostProvider: import("solid-js").Context<Accessor<Host>>;
/** タブの画面は窓のあいだを動くので、いまの窓を返す関数で受け取る。 */
export declare const useHost: () => Accessor<Host>;
export interface WindowEventOptions {
    capture?: boolean;
    passive?: boolean;
    /** false のあいだは外す */
    when?: () => boolean;
    /** 置いた所の窓でなく、開いているすべての窓で受ける */
    every?: boolean;
}
/** 置いた所の窓で type を受ける。タブがほかの窓に移ると付け直す。 */
export declare function useWindowEvent<K extends keyof WindowEventMap>(type: K, fn: (e: WindowEventMap[K]) => void, o?: WindowEventOptions): void;
/** 置いた所の窓の document で type を受ける。タブがほかの窓に移ると付け直す。 */
export declare function useDocumentEvent<K extends keyof DocumentEventMap>(type: K, fn: (e: DocumentEventMap[K]) => void, o?: Omit<WindowEventOptions, 'every'>): void;
export {};
