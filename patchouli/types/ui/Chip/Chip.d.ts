import type { JSX } from '@solidjs/web';
export interface ChipProps {
    /**
     * tag：タグ（「# 配色」）、candidate：候補のタグと「＋ 追加」、folder：フォルダ、warn：注意を促すもの（本体と同じ権限など）、
     * state：状態（漢字 2〜3 字）、permission：権限、error：エラーの状態、action：札と並べる操作（「絞り込みを解除」など）
     */
    kind: 'tag' | 'candidate' | 'folder' | 'warn' | 'state' | 'permission' | 'error' | 'action';
    /** 押せる札にする */
    onClick?: () => void;
    /** 外せる札にする。removeLabel は「「配色」を削除」のように書く */
    onRemove?: () => void;
    removeLabel?: string;
    class?: string;
    children: JSX.Element;
}
export declare function Chip(props: ChipProps): JSX.Element;
