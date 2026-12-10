import type { IconName } from '../Icon/Icon';
export type ToastLevel = 'info' | 'success' | 'warning' | 'error';
export interface ToastInit {
    message: string;
    level?: ToastLevel;
    /** 操作を表すアイコン。省くと level のアイコンを出す */
    icon?: IconName;
    action?: {
        label: string;
        run: () => void;
    };
    /** action を押さずに消えたとき。閉じるボタン・時間切れ・新しい通知に押し出されたときに呼ぶ */
    onExpire?: () => void;
}
export interface ToastItem extends ToastInit {
    id: number;
}
export declare function createToaster(): {
    items: import("solid-js").SourceAccessor<ToastItem[]>;
    show: (t: ToastInit) => number;
    dismiss: (id: number, acted?: boolean) => void;
};
export type Toaster = ReturnType<typeof createToaster>;
