/**
 * 重ねたものを閉じて、フォーカスを開いた元に戻す前に呼ぶ。
 * Enter の keydown で閉じたとき、ボタンは続く keypress で押されるので、戻した先のボタンを同じ Enter で押させない。
 */
export declare function spendEnter(): void;
