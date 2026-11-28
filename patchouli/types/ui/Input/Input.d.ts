import type { JSX } from '@solidjs/web';
import { type IconName } from '../Icon/Icon';
interface FieldProps {
    /** 欄の上に出す名前。省くときは aria-label を付ける */
    label?: string;
    /** 正しい値を「名前を入力してください」のように書く */
    error?: string;
    class?: string;
    id?: string;
}
export interface InputProps extends FieldProps, Omit<JSX.InputHTMLAttributes<HTMLInputElement>, 'value' | 'onInput' | 'class' | 'id'> {
    value: string;
    onInput: (value: string) => void;
    /** 検索と絞り込みの欄は search */
    icon?: IconName;
}
export declare function Input(props: InputProps): JSX.Element;
export interface TextAreaProps extends FieldProps, Omit<JSX.TextareaHTMLAttributes<HTMLTextAreaElement>, 'value' | 'onInput' | 'class' | 'id'> {
    value: string;
    onInput: (value: string) => void;
}
export declare function TextArea(props: TextAreaProps): JSX.Element;
export {};
