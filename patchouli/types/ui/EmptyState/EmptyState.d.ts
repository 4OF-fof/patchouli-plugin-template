import type { JSX } from '@solidjs/web';
import { type IconName } from '../Icon/Icon';
export interface EmptyStateProps {
    icon?: IconName;
    /** 何がないかを「プロジェクトはまだありません」のように 1 文で書く */
    text: string;
    /** 作成などの Button を 1 つ。絞り込みの解除は面なしのボタンにする */
    action?: JSX.Element;
    class?: string;
    ref?: (el: HTMLDivElement) => void;
}
export declare function EmptyState(props: EmptyStateProps): JSX.Element;
