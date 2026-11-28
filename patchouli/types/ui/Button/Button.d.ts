import type { JSX } from '@solidjs/web';
import { type IconName } from '../Icon/Icon';
export interface ButtonProps extends JSX.ButtonHTMLAttributes<HTMLButtonElement> {
    /** primary は 1 つの領域に 1 つだけ置く */
    variant?: 'primary' | 'outline' | 'quiet' | 'danger';
    /** sm は帯の中に置く */
    size?: 'md' | 'sm';
    icon?: IconName;
}
export declare function Button(props: ButtonProps): JSX.Element;
