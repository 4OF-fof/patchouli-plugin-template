import type { ChoiceOption } from './Segmented';
export interface SelectProps<T extends string> {
    /** 5 個以上か、名前が長いとき。既定の値の名前には「（既定）」を添える */
    options: ChoiceOption<T>[];
    value: T;
    onChange: (value: T) => void;
    label: string;
    disabled?: boolean;
    class?: string;
    /** 一覧を開いたときに呼ぶ。選択肢を取り直すときに使う */
    onOpen?: () => void;
}
export declare function Select<T extends string>(props: SelectProps<T>): import("@solidjs/web").JSX.Element;
