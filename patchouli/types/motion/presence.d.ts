import { type Accessor } from 'solid-js';
import type { JSX } from '@solidjs/web';
/** Presence が中の部品に渡すもの。一覧の項目ごとに渡すとき（通知など）は、LeavingProvider で置く */
export interface Leave {
    /** 閉じる動きのために中身を残しているあいだ true */
    leaving: Accessor<boolean>;
    /** 外す前に until を待つよう登録する。返す関数で登録を外す */
    wait: (until: () => Promise<unknown>) => () => void;
}
export declare const LeavingProvider: import("solid-js").Context<Leave>;
/**
 * 閉じる動きをする部品（Dialog・Popover・Toast など）が呼ぶ。Presence が外すとき、el の動きが終わるまで残させる。
 * 残しているあいだ true を返すので、閉じる動きはこれを見て始める。
 */
export declare function useLeave(el: () => Element | undefined): Accessor<boolean>;
export interface PresenceList<T> {
    /** 出している項目。外れた項目も、閉じる動きのあいだは元の位置に残す。加わった項目は後ろに足す */
    items: Accessor<T[]>;
    /** 外れて、閉じる動きのために残しているか */
    leaving: (item: T) => boolean;
    /** 項目ごとに LeavingProvider で渡すもの */
    leave: (item: T) => Leave;
}
/**
 * source から外れた項目を、中の部品が useLeave で登録した閉じる動きが終わるまで残す。登録がなければすぐに外す。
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
 * Show と同じく when のあいだ中身を出す。when が外れても、中の部品が useLeave で登録した閉じる動きが終わるまで中身を残す。
 */
export declare function Presence<T>(props: PresenceProps<T>): JSX.Element;
export {};
