/**
 * 出し入れの形。最前面の層（dialog・popover）に出すものは CSS の型（layer）で、それ以外はこれで出し入れする。
 * - `rise`・`drop`：その場で `--rise` だけずらして出す。rise は下から、drop は上から。閉じるときは同じ側へ半分だけずらす
 * - `edge-*`：置いた枠（offsetParent）のその端の外から入れ、閉じるときは同じ端の外へ出す
 * - `expand`：transform-origin の位置から広げ、閉じるときはそこへ縮める
 * - `fade`：フェードだけ
 */
export type Way = 'rise' | 'drop' | 'edge-top' | 'edge-bottom' | 'edge-left' | 'edge-right' | 'expand' | 'fade';
/**
 * el を way の形で出す。長さは `--dur`。閉じる途中に呼んだときはその姿から戻す。
 * 隠していた要素を見せ直したときに繰り返さないよう、CSS でなく Web Animations で動かす。
 */
export declare function enter(el: Element | undefined, way: Way): void;
/**
 * el を way の形で閉じる。長さは `--dur-out`。閉じ終えたら、外すか enter で出し直すまで隠したままにする。
 * Presence の中では、useLeave が知らせる leaving を見て呼ぶ。
 */
export declare function leave(el: Element | undefined, way: Way): void;
