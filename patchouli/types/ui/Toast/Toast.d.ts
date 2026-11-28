import type { ToastInit, ToastItem } from './toaster';
export interface ToastProps {
    toast: ToastInit;
    /** acted は action を押して消したとき */
    onDismiss: (acted?: boolean) => void;
}
/** 通知 1 つ。外のページより前に出す。 */
export declare function Toast(props: ToastProps): import("@solidjs/web").JSX.Element;
export interface ToastAreaProps {
    toasts: ToastItem[];
    onDismiss: (id: number, acted?: boolean) => void;
    /** 帯の下の本体。上端の中央に出す。省くと窓の上端の中央 */
    anchor?: Element;
}
/** 通知を並べる層。warning と error 以外は時間で閉じ、カーソルを合わせている間とフォーカスがある間は閉じるのを待つ。 */
export declare function ToastArea(props: ToastAreaProps): import("@solidjs/web").JSX.Element;
