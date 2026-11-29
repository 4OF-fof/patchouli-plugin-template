import { type JSX } from '@solidjs/web';
import type { ToastInit, ToastItem } from './toaster';
export interface ToastProps {
    toast: ToastInit;
    /** acted は action を押して消したとき */
    onDismiss: (acted?: boolean) => void;
}
/** 通知 1 つ。外のページより前に出す。 */
export declare function Toast(props: ToastProps): JSX.Element;
export interface ToastAreaProps {
    toasts: ToastItem[];
    onDismiss: (id: number, acted?: boolean) => void;
    /**
     * 帯の下の本体。その上端の中央に、その幅に収めて出す。別のウィンドウの要素なら、その窓に出す。
     * 通知が増えたときと、前の本体がなくなったか隠れたときに読み直す。省くと窓の上端の中央に、帯の高さだけ下げて出す
     */
    anchor?: Element;
    /** 閉じるボタンを押すまで残す知らせ。列の先頭に並べる */
    children?: JSX.Element;
}
/** 通知を並べる層。warning と error 以外は時間で閉じ、カーソルを合わせている間とフォーカスがある間は閉じるのを待つ。 */
export declare function ToastArea(props: ToastAreaProps): JSX.Element;
