import type { Align, Side } from '../Popover/place';
/** 選んだ項目のすべてに付いているか、一部にだけ付いているか */
export type TagState = 'on' | 'off' | 'mixed';
export interface TagPickerProps {
    open: boolean;
    onClose: () => void;
    anchor?: Element;
    /** 右クリックした位置など、要素のない場所に出すとき */
    at?: {
        x: number;
        y: number;
    };
    side?: Side;
    align?: Align;
    /** すべてのタグ。名前順に並べておく */
    tags: string[];
    /** 検索欄が空のときに先に出す */
    recent?: string[];
    /** AI が提案するタグ。まだないタグも含む。取得中は null で、省くと「おすすめ」の段を出さない */
    suggested?: string[] | null;
    state: (tag: string) => TagState;
    onToggle: (tag: string, on: boolean) => void;
    /** 検索欄の文字とタグを比べる前に表記をそろえる。省くと小文字にするだけ */
    fold?: (s: string) => string;
}
/** タグを付け外しするポップオーバー。欄に入力した名前のタグがなければ作成できる。 */
export declare function TagPicker(props: TagPickerProps): import("@solidjs/web").JSX.Element;
