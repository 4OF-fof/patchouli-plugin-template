export declare const isNode: (v: unknown) => v is Node;
export declare const isElement: (v: unknown) => v is Element;
export declare const isHTMLElement: (v: unknown) => v is HTMLElement;
/** tag の HTML 要素か。tag は小文字で書く */
export declare const isTag: <K extends keyof HTMLElementTagNameMap>(v: unknown, tag: K) => v is HTMLElementTagNameMap[K];
/** node がいまある窓 */
export declare const winOf: (node: Node) => Window & typeof globalThis;
/**
 * el が文書に付いてから fn を呼ぶ。ref の中ではまだ付いていないので、いまの描き直しを終えてから呼ぶ。
 * 描き直しを終えても付いていなければ呼ばない
 */
export declare function onConnected(el: Element, fn: () => void): void;
/** node がいまある窓の、次の描画の前に fn を呼ぶ。返す関数で取り消す */
export declare function requestFrame(node: Node, fn: (time: number) => void): () => void;
