import type { JSX } from '@solidjs/web';
import { type IconRef } from '../Icon/Icon';
import type { Align, Side } from '../Popover/place';
export interface MenuAction {
    label: string;
    icon?: IconRef;
    /** 「Ctrl Shift P」のように半角スペースで区切る */
    keys?: string;
    danger?: boolean;
    disabled?: boolean;
    /** オンとオフを持つ項目のとき */
    checked?: boolean;
    onSelect: () => void;
    /** 項目にフォーカスしたときと外れたとき。選ぶ前に結果を見せる */
    onPreview?: (shown: boolean) => void;
}
export interface MenuGroup {
    label: string;
    icon?: IconRef;
    disabled?: boolean;
    items: MenuEntry[];
    /** あれば、この項目自体も選べる。サブメニューはカーソルを合わせるか → キーで開く */
    onSelect?: () => void;
    checked?: boolean;
}
/** サブメニューの代わりに、検索欄のある一覧などを項目の横に開く */
export interface MenuPanel {
    label: string;
    icon?: IconRef;
    disabled?: boolean;
    /** 開くたびに作り直す中身。選び終えたら done でメニューごと閉じる */
    panel: (done: () => void) => JSX.Element;
}
export type MenuEntry = MenuAction | MenuGroup | MenuPanel | 'separator';
export interface MenuProps {
    open: boolean;
    /** 閉じたとき。項目を選んで閉じたときは、その項目を渡す。項目の onSelect はこのあとに呼ぶ */
    onClose: (chosen?: MenuAction | MenuGroup) => void;
    label: string;
    items: MenuEntry[];
    anchor?: Element;
    at?: {
        x: number;
        y: number;
    };
    side?: Side;
    align?: Align;
    /** 項目の前に置く、何の操作かを示す要約。選べる項目ではないので、支援技術には label で伝える */
    head?: JSX.Element;
}
export declare function Menu(props: MenuProps): JSX.Element;
