export interface SliderProps {
    value: number;
    min?: number;
    max?: number;
    step?: number;
    /** 段階から選ぶときの値。小さい順に並べる。つまみは段階の位置で止まり、min・max・step の代わりに使う */
    steps?: readonly number[];
    /** 動かしているあいだ */
    onInput: (value: number) => void;
    /** 動かし終えたとき */
    onChange?: (value: number) => void;
    label: string;
    class?: string;
}
export declare function Slider(props: SliderProps): import("@solidjs/web").JSX.Element;
