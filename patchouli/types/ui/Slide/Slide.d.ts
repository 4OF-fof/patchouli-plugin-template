import type { JSX } from '@solidjs/web';
export interface SlideProps {
    open: boolean;
    /** 出てくる側の端 */
    from: 'left' | 'right';
    children: JSX.Element;
}
/**
 * 開け閉めで、端から滑らせて出し入れする列。幅を広げながら中身を押し出し、横の page を寄せる。描き始めは動かさない。
 * 横の page の一覧は毎フレーム並べ直さず、開け閉めのあとの幅で 1 回だけ並べ直して、要素を前の位置から動かす（reflow）。
 * 動いている途中で逆にすると、その位置から戻す。
 */
export declare function Slide(props: SlideProps): JSX.Element;
