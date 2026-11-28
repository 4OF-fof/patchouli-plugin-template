export interface TextListProps {
    values: string[];
    onChange: (values: string[]) => void;
    /** 1 行の名前。読み上げと削除のボタンに使う。 */
    name: string;
    /** 足せないもの（空・重複のほか）。 */
    reject?: (value: string) => boolean;
    class?: string;
}
/** 文字を 1 行に 1 つずつ並べ、書き換え・追加・削除ができる一覧。Enter か離れたときに確定する。 */
export declare function TextList(props: TextListProps): import("@solidjs/web").JSX.Element;
