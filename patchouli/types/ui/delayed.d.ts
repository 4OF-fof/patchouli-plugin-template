import { type Accessor } from 'solid-js';
/**
 * flag が wait のあいだ続けて true だったときだけ true を返す。すぐ終わる待ちで、待っていることの表示をちらつかせないために使う。
 * wait は ms か、置いた所の窓で読む時間のトークン（`--delay-busy` など）。
 */
export declare function useDelayed(flag: Accessor<boolean>, wait: number | `--${string}`): Accessor<boolean>;
