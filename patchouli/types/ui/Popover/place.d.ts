export type Side = 'top' | 'bottom' | 'left' | 'right';
export type Align = 'start' | 'center' | 'end';
export interface Box {
    x: number;
    y: number;
    width: number;
    height: number;
}
export interface PlaceOptions {
    side?: Side;
    align?: Align;
    gap?: number;
}
/** target の side 側に size の箱を置く位置。入らないときは反対側に出し、窓の内側に寄せる。 */
export declare function place(size: {
    width: number;
    height: number;
}, target: Box, view: {
    width: number;
    height: number;
}, o?: PlaceOptions): {
    left: number;
    top: number;
    side: Side;
};
