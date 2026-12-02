import { type JSX } from '@solidjs/web';
export interface DialogProps {
    open: boolean;
    onClose: () => void;
    title: string;
    description?: string;
    /** 右下に並べるボタン。主要な操作を右端に置く */
    actions?: JSX.Element;
    /** 確認を求めるダイアログのとき */
    alert?: boolean;
    class?: string;
    children?: JSX.Element;
}
export declare function Dialog(props: DialogProps): JSX.Element;
export interface ConfirmDialogProps {
    open: boolean;
    /** 閉じたとき。確定して閉じたときは onConfirm のあとに 'confirm' で呼ぶ */
    onClose: (reason: 'confirm' | 'cancel') => void;
    onConfirm: () => void;
    title: string;
    description: string;
    confirmLabel: string;
    /** 元に戻せない削除など */
    danger?: boolean;
    children?: JSX.Element;
}
export declare function ConfirmDialog(props: ConfirmDialogProps): JSX.Element;
