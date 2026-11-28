/**
 * 動きを減らす設定か。target の属するウィンドウで見る。省くといまのウィンドウで見る。
 * ウィンドウがなければ動かせないので true を返す。
 */
export declare function reduced(target?: Element | Window | null): boolean;
