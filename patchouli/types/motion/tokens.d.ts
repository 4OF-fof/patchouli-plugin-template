/** el で読んだトークン（CSS 変数）の値。 */
export declare function token(el: Element, name: `--${string}`): string;
/** CSS の時間を ms の数にする。本番のビルドは 200ms を .2s に縮めるので、単位を見て読む。 */
export declare function ms(value: string): number;
/** 時間のトークン（`--dur`・`--delay-tooltip` など）を el で読み、ms の数にする。 */
export declare function msOf(el: Element, name: `--${string}`): number;
export interface Timing {
    duration: number;
    easing: string;
}
/** 動きの長さ（省くと `--dur`）とイージング（`--ease`）を el で読む。 */
export declare function timing(el: Element, dur?: `--dur${string}`): Timing;
/** 外れた要素を、閉じる動き（`--dur-out`）のあいだ残す時間。動きを減らす設定では待たない。 */
export declare function leaveMs(el?: Element): number;
