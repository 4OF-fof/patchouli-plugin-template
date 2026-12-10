export interface CommitOptions {
    /** 確定している値。打っているあいだに変わっても欄は書き換えない */
    value: string;
    /** 確定先の ID。変わったら打っていた値を捨てて、新しい value を出す。idle の欄は、前の確定先に確定してから出す */
    target?: string;
    /**
     * value と違う値を確定したときに呼ぶ。1 行の欄は Enter と離れたときに確定する。
     * そのあと欄を value に合わせる。Promise を返すと、終わるまで確定した値を出しておく
     */
    onCommit: (value: string, target: string | undefined) => unknown;
    /** 空にしたら確定せずに元に戻す */
    required?: boolean;
    /** 確定する前に値を整える。1 行の欄は前後の空白を除いてから渡す */
    clean?: (value: string) => string;
    /** 欄の文字が変わるたびに呼ぶ。打ったときと、value に合わせたとき */
    onText?: (text: string) => void;
    /** 手が止まってからこの ms たったら確定する。片付くときにも確定し、Esc では元に戻さない */
    idle?: number;
    /** 外の合図で確定する。確定する関数を渡して登録し、返す関数で外す */
    commitOn?: (commit: () => void) => () => void;
    /** Enter で確定したあと。省くとフォーカスを外す。1 行の欄のみ */
    onEnter?: () => void;
}
export declare const COMMIT_KEYS: readonly ["value", "target", "onCommit", "required", "clean", "onText", "idle", "commitOn", "onEnter"];
type Field = HTMLInputElement | HTMLTextAreaElement;
/** 確定型の欄の動き。打っているあいだは value で書き換えず、確定したら欄を value に合わせる */
export declare function useCommit(o: CommitOptions, multiline: boolean): {
    ref: (e: Field) => void;
    onInput: (e: InputEvent & {
        currentTarget: Field;
    }) => void;
    onKeyDown: (e: KeyboardEvent & {
        currentTarget: Field;
    }) => void;
    onBlur: () => void;
};
export {};
