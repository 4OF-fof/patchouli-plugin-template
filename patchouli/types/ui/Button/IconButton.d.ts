import type { JSX } from '@solidjs/web';
import { type IconName } from '../Icon/Icon';
export interface IconButtonProps extends Omit<JSX.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
    icon: IconName;
    /** aria-label とツールチップに出す名前 */
    label: string;
    /** ツールチップで名前に添えるショートカット。「Ctrl \」のように書く */
    keys?: string;
    /** 押した状態を持つボタンのとき */
    pressed?: boolean;
    /** 押した状態を、背景でなくアイコンの塗りで示す。ピン留めのように、表示の切り替えでなく項目の状態を表すとき */
    fill?: boolean;
    size?: 'md' | 'sm';
}
export declare function IconButton(props: IconButtonProps): JSX.Element;
