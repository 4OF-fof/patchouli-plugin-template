import { type Accessor } from 'solid-js';
import type { JSX } from '@solidjs/web';
/** 閉じる動きのために中身を残しているあいだ true。Dialog・Popover・Toast などは、true になったら閉じる動きをする */
export declare const useLeaving: () => Accessor<boolean>;
/** 一覧の項目ごとに閉じる動きを伝えるとき（通知など）に、Presence を使わずに置く */
export declare const LeavingProvider: import("solid-js").Context<Accessor<boolean>>;
export interface PresenceList<T> {
    /** 出している項目。外れた項目も、閉じる動きのあいだは元の位置に残す。加わった項目は後ろに足す */
    items: Accessor<T[]>;
    /** 外れて、閉じる動きのために残しているか */
    leaving: (item: T) => boolean;
}
/**
 * source から外れた項目を、閉じる動き（`--dur-out`）のあいだ残す。動きを減らす設定では待たない。
 * 項目は key で見分け、同じ値の項目は元の位置のまま新しい項目に替える。外れている間に戻った項目は、そのまま残す。
 */
export declare function createPresence<T>(source: Accessor<readonly T[]>, key: (item: T) => unknown): PresenceList<T>;
type When<T> = T | undefined | null | false;
type PresenceProps<T> = {
    when: When<T>;
    keyed: true;
    children: (v: NonNullable<T>) => JSX.Element;
} | {
    when: When<T>;
    keyed?: false;
    children: (v: Accessor<NonNullable<T>>) => JSX.Element;
};
/**
 * Show と同じく when のあいだ中身を出す。when が外れても、閉じる動き（`--dur-out`）が終わるまで中身を残す。
 * 残しているあいだ、中の部品には useLeaving で閉じたことを伝える。
 */
export declare function Presence<T>(props: PresenceProps<T>): JSX.Element;
export {};
