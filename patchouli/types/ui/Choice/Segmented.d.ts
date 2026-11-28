export interface ChoiceOption<T extends string> {
    value: T;
    label: string;
}
export interface SegmentedProps<T extends string> {
    /** 2〜4 個。それより多いときは Select */
    options: ChoiceOption<T>[];
    value: T;
    onChange: (value: T) => void;
    label: string;
    class?: string;
}
export declare function Segmented<T extends string>(props: SegmentedProps<T>): import("@solidjs/web").JSX.Element;
