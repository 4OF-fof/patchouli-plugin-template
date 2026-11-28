/**
 * 列の開け閉めで横の幅が変わるあいだの一覧の動き。毎フレーム並べ直すと、段の分かれ目で要素が飛んでがたつく。
 * そこで一覧は開け閉めのあとの幅で 1 回だけ並べ直し、要素は前の位置から新しい位置へ動かす（FLIP）。
 * 一覧の枠に data-reflow を付ける。要素は枠の直下の要素どうしを対応させる。
 * 並べ直すと要素を作り直す一覧と、幅を JS で決める一覧は、onReflow で要素の対応と止めた幅の受け取り方を登録する。
 */
import type { Motion } from './animate';
import { type Keyed } from './flip';
import type { Timing } from './tokens';
export interface ReflowTarget {
    /** 一覧の幅を止めたとき（width）と、戻したとき（undefined）に呼ぶ */
    lock?: (width: number | undefined) => void;
    /** 前後で対応させる要素と、それを見分ける値。省くと枠の直下の要素どうしを対応させる */
    items?: () => Keyed<unknown>;
}
/** data-reflow を付けた一覧の枠について、要素の対応と止めた幅の受け取り方を登録する。 */
export declare function onReflow(root: Element, target: ReflowTarget): void;
export interface Reflow {
    /** 開け閉めのあとの姿にしたところで呼ぶ。一覧の幅を測る */
    measure(): void;
    /** 一覧を測った幅で止めて並べ直し、要素を前の位置から動かす。clock と同じ時刻から動かす */
    play(timing: Timing, clock: Motion): void;
    /** 止めた幅を戻す */
    end(): void;
}
/** scope の中の見えている一覧について、要素のいまの位置を覚える。前の動きが残っていれば、その途中の位置から動かす。 */
export declare function reflow(scope: Element[]): Reflow;
