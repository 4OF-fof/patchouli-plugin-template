import { type Accessor } from 'solid-js';
/**
 * 待ちを 1 つ持つ。返す関数は、置いた所の窓で読む時間のトークン wait だけ待ってから f を呼ぶ。
 * 呼び直すと前の待ちをやめる。cancel と、部品を外したときにも止める。
 */
export declare function useDelay(): ((wait: `--delay-${string}`, f: () => void) => void) & {
    cancel: () => void;
};
/**
 * flag が wait のあいだ続けて true だったときだけ true を返す。すぐ終わる待ちで、待っていることの表示をちらつかせないために使う。
 * wait は ms か、置いた所の窓で読む時間のトークン（`--delay-busy` など）。
 */
export declare function useDelayed(flag: Accessor<boolean>, wait: number | `--${string}`): Accessor<boolean>;
