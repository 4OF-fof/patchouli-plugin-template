import { type Accessor } from 'solid-js';
/** 置いた所の画面を、いま操作しているか。タブの画面では、操作しているタブのときだけ true。 */
export declare const ActiveProvider: import("solid-js").Context<Accessor<boolean>>;
export declare const useActive: () => Accessor<boolean>;
/** 置いた所の画面が、いま見えているか。分割したときは、操作していないペインも見えている。 */
export declare const ShownProvider: import("solid-js").Context<Accessor<boolean>>;
export declare const useShown: () => Accessor<boolean>;
/** 置いた所の画面が、一度でも見えたか。裏のタブで開いた画面で、大きさや再生を見えてから決めるものを待つのに使う。 */
export declare const SeenProvider: import("solid-js").Context<Accessor<boolean>>;
export declare const useSeen: () => Accessor<boolean>;
