import type { JSX } from '@solidjs/web';
import { type IconName } from '../Icon/Icon';
import { type CommitOptions } from './commit';
export type { CommitOptions } from './commit';
interface FieldProps {
    /** 欄の上に出す名前。省くときは aria-label を付ける */
    label?: string;
    /** 正しい値を「名前を入力してください」のように書く */
    error?: string;
    class?: string;
    id?: string;
}
/** 打つたびに value を書き換える欄 */
interface Typed {
    value: string;
    onInput: (value: string) => void;
}
/** 欄が受け持つので、確定型の欄には渡せないもの */
type Owned = 'onInput' | 'onKeyDown' | 'onBlur';
/** 確定型の欄。打っているあいだは value で書き換えず、確定したときに onCommit を呼ぶ */
type Committed = CommitOptions & {
    [K in Owned]?: never;
};
type InputAttrs = Omit<JSX.InputHTMLAttributes<HTMLInputElement>, 'value' | 'onInput' | 'class' | 'id'>;
type AreaAttrs = Omit<JSX.TextareaHTMLAttributes<HTMLTextAreaElement>, 'value' | 'onInput' | 'class' | 'id'>;
export type CommitInputProps = CommitOptions & Omit<JSX.InputHTMLAttributes<HTMLInputElement>, keyof CommitOptions | Owned>;
/** 枠のない確定型の 1 行の欄。見出しや一覧の行のように、置く所の見た目で書き換えたい値に使う。 */
export declare function CommitInput(props: CommitInputProps): JSX.Element;
export type CommitTextAreaProps = CommitOptions & Omit<JSX.TextareaHTMLAttributes<HTMLTextAreaElement>, keyof CommitOptions | Owned>;
/** 枠のない確定型の複数行の欄。Enter は改行にし、離れたときと idle で確定する。 */
export declare function CommitTextArea(props: CommitTextAreaProps): JSX.Element;
export type InputProps = FieldProps & {
    /** 検索と絞り込みの欄は search */
    icon?: IconName;
} & ((InputAttrs & Typed) | (Omit<InputAttrs, keyof Committed> & Committed));
export declare function Input(props: InputProps): JSX.Element;
export type TextAreaProps = FieldProps & ((AreaAttrs & Typed) | (Omit<AreaAttrs, keyof Committed> & Committed));
export declare function TextArea(props: TextAreaProps): JSX.Element;
