import type { JSX } from '@solidjs/web';
export interface ListProps {
    label: string;
    /** 複数の行を選べる一覧のとき */
    multiple?: boolean;
    class?: string;
    children: JSX.Element;
}
/** ↑ ↓ で行を移る一覧。Tab では一覧に 1 回だけ止まり、選択中の行か先頭の行にフォーカスする。 */
export declare function List(props: ListProps): JSX.Element;
/** 一覧の上に置く列の見出し。一覧の行と同じ部品で列をそろえる。 */
export declare function ListHead(props: {
    class?: string;
    children: JSX.Element;
}): JSX.Element;
export interface ListRowProps {
    selected?: boolean;
    /** クリックと Space。Ctrl や Shift との組み合わせは event で見る */
    onSelect?: (e: MouseEvent | KeyboardEvent) => void;
    /** ダブルクリックと Enter */
    onOpen?: () => void;
    class?: string;
    children: JSX.Element;
}
export declare function ListRow(props: ListRowProps): JSX.Element;
/** 行の先頭の 28px のサムネイル。画像のない項目は種類のアイコンを入れる */
export declare function ListThumb(props: {
    children: JSX.Element;
}): JSX.Element;
export declare function ListName(props: {
    children: JSX.Element;
}): JSX.Element;
/** メタ情報の列。width をそろえて列にする */
export declare function ListCell(props: {
    width?: number;
    align?: 'start' | 'end';
    children?: JSX.Element;
}): JSX.Element;
