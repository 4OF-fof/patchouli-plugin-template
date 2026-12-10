import type { JSX } from '@solidjs/web';
import { type IconName } from '../Icon/Icon';
export interface ButtonProps extends JSX.ButtonHTMLAttributes<HTMLButtonElement> {
    /** primary は 1 つの領域に 1 つだけ置く */
    variant?: 'primary' | 'outline' | 'quiet' | 'danger';
    /** sm は帯の中に置く */
    size?: 'md' | 'sm';
    icon?: IconName;
    /** 押した処理の最中。幅と色を変えずに押せなくし、--delay-busy を過ぎても続くときだけ文字の所にスピナーを重ねる */
    busy?: boolean;
}
export declare function Button(props: ButtonProps): JSX.Element;
