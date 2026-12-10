/** 重ねたものを開く直前に呼び、閉じたときにフォーカスを戻す要素を返す。マウスで押して開いたときは、押したボタンには戻さない。 */
export declare function openerOf(doc: Document): Element | null;
/** 矢印キーなどの起点にする要素。フォーカスのある要素か、マウスで押してフォーカスを手放したばかりの要素。 */
export declare function currentOf(doc: Document): Element | null;
