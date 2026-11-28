import { type JSX } from '@solidjs/web';
import { type Align, type Side } from './place';
/** モーダルのダイアログの中では、ダイアログの外の要素を操作できない。中で開くポップオーバーはその場に置く。 */
export declare const InLayer: import("solid-js").Context<boolean>;
export interface PopoverProps extends Omit<JSX.HTMLAttributes<HTMLDivElement>, 'popover' | 'ref' | 'children' | 'onKeyDown'> {
    open: boolean;
    onClose: () => void;
    /** 横に出す要素。押すと開閉するボタンなら、そのボタンを押して閉じたときにすぐ開き直さない */
    anchor?: Element;
    /** anchor を押して閉じたときも、その click を anchor に届ける。anchor が開閉でなく別の操作をするとき */
    passAnchorClick?: boolean;
    /** 右クリックした位置など、要素のない場所に出すとき */
    at?: {
        x: number;
        y: number;
    };
    side?: Side;
    align?: Align;
    gap?: number;
    /** manual は、ほかのポップオーバーを開いても、Esc や外側のクリックでも閉じない */
    mode?: 'auto' | 'manual';
    /** 親のポップオーバーの中に置いて入れ子にする。入れ子のものは親と同時に開いていられる */
    inline?: boolean;
    onOpen?: (el: HTMLDivElement) => void;
    onKeyDown?: (e: KeyboardEvent) => void;
    ref?: (el: HTMLDivElement) => void;
    children: JSX.Element;
}
export declare function Popover(props: PopoverProps): JSX.Element;
