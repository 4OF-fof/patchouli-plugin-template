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
export interface NameDialogProps {
    open: boolean;
    onClose: () => void;
    /** 決めたとき。前後の空白を除いた名前を渡し、そのあとで onClose を呼ぶ */
    onConfirm: (name: string) => void;
    /** 開いたときの名前。名前の変更では今の名前 */
    name: string;
    /** 作るときの見出し（「フォルダを作成」など）。あれば最初の名前のままでも決められる。省くと名前の変更になる */
    create?: string;
    placeholder?: string;
    /** 前後の空白を除いた名前を確かめる。文を返すと欄に出し、決められなくする */
    check?: (name: string) => string | undefined;
}
/** 名前を入れて作る・変えるダイアログ。空の名前と、変更では今と同じ名前には決められない */
export declare function NameDialog(props: NameDialogProps): JSX.Element;
