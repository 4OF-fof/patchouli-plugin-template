export interface SwitchProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label: string;
    disabled?: boolean;
    class?: string;
}
export declare function Switch(props: SwitchProps): import("@solidjs/web").JSX.Element;
