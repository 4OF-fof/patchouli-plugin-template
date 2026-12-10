import { type Accessor } from 'solid-js';
/** 層。上の層から順に受ける。page はタブの画面、app は窓全体の操作、overlay は画面に重ねたもの、frame は外郭。 */
export type KeyRank = 'app' | 'page' | 'overlay' | 'frame';
export interface KeyOptions {
    /** 既定は page */
    rank?: KeyRank;
    /** 受けるか。既定は、page の層では置いた所の画面を操作しているあいだ（useActive）、ほかの層では常に受ける */
    active?: () => boolean;
    /** 層の要素。フォーカスがこの中にあるときは、この層より上の層に先に渡さず、中の要素が使わなかったキーだけを受ける */
    root?: () => Element | undefined;
    /** root の中で起きたキーだけを受ける */
    inside?: boolean;
    /** root の中で起きたキーを、root の外の層に渡さない */
    contain?: boolean;
    /** 開いているすべての窓のキーを受ける。既定は置いた所の窓だけ */
    every?: boolean;
    /** 入力欄など、フォーカスのある要素がそのキーを使うときも受ける。既定は overlay と frame の層だけ受ける */
    typing?: boolean;
}
/** keydown と keyup を受ける。処理したら true を返す。 */
export type KeyHandler = (e: KeyboardEvent) => boolean | void;
/** キーと、keydown で呼ぶ関数。キーは「Ctrl Shift P」のように半角スペースで区切り、矢印は ← → ↑ ↓ と書く。false を返すと処理しなかったことにする。 */
export type KeyMap = Record<string, (e: KeyboardEvent) => false | void>;
/** keys（「Ctrl Shift P」の形）が e と一致するか。修飾キーは過不足なく一致させる。 */
export declare function matchesKeys(keys: string, e: KeyboardEvent): boolean;
/** フォーカスのある要素 target が key を自分で使うか。入力欄はすべてのキーを、スライダーや一覧は矢印などの移動のキーを使う。 */
export declare function isTyping(target: EventTarget | null, key?: string): boolean;
/** いま押している修飾キー。どの窓で押したものも数え、窓からフォーカスが外れたら離したとみなす。 */
export declare const heldKeys: Accessor<{
    ctrl: boolean;
    shift: boolean;
    alt: boolean;
}>;
/** 窓全体で受けるキー操作の層を置く。置いた部品がなくなると外す。 */
export declare function useKeys(keys: KeyMap | KeyHandler, o?: KeyOptions): void;
