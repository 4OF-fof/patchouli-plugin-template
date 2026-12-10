import { type Component } from 'solid-js';
type Glyph = Component<{
    size: number;
    strokeWidth: number;
    class?: string;
    'aria-hidden': 'true';
}>;
declare const ICONS: Record<"box" | "chevron" | "chevronDown" | "chevronUp" | "back" | "forward" | "sidebar" | "pin" | "peek" | "play" | "pause" | "repeat" | "skipBack" | "skipForward" | "volume" | "muted" | "fullscreen" | "unfullscreen" | "search" | "home" | "folder" | "group" | "project" | "collection" | "smartFolder" | "hash" | "settings" | "info" | "success" | "warning" | "error" | "close" | "plus" | "minus" | "more" | "external" | "newTab" | "list" | "tree" | "collapse" | "links" | "theme" | "keyboard" | "plugin" | "library" | "book" | "note" | "newNote" | "unknownFile" | "fileArchive" | "globe" | "image" | "imageOff" | "import" | "grid" | "sync" | "reload" | "undo" | "goBack" | "goForward" | "stop" | "audio" | "video" | "file" | "lock" | "check" | "calendar" | "grip" | "handle" | "expand" | "bold" | "italic" | "strike" | "code" | "link" | "h1" | "h2" | "h3" | "bullets" | "numbers" | "tasks" | "quote" | "codeBlock" | "table" | "rule" | "diagram" | "math" | "copy" | "duplicate" | "export" | "move" | "merge" | "rename" | "sparkles" | "tag" | "trash" | "filter" | "sliders" | "save" | "subfolders" | "sort" | "splitRight" | "splitDown" | "workspace", Glyph>;
export type IconName = keyof typeof ICONS;
export declare const ICON_NAMES: ("box" | "chevron" | "chevronDown" | "chevronUp" | "back" | "forward" | "sidebar" | "pin" | "peek" | "play" | "pause" | "repeat" | "skipBack" | "skipForward" | "volume" | "muted" | "fullscreen" | "unfullscreen" | "search" | "home" | "folder" | "group" | "project" | "collection" | "smartFolder" | "hash" | "settings" | "info" | "success" | "warning" | "error" | "close" | "plus" | "minus" | "more" | "external" | "newTab" | "list" | "tree" | "collapse" | "links" | "theme" | "keyboard" | "plugin" | "library" | "book" | "note" | "newNote" | "unknownFile" | "fileArchive" | "globe" | "image" | "imageOff" | "import" | "grid" | "sync" | "reload" | "undo" | "goBack" | "goForward" | "stop" | "audio" | "video" | "file" | "lock" | "check" | "calendar" | "grip" | "handle" | "expand" | "bold" | "italic" | "strike" | "code" | "link" | "h1" | "h2" | "h3" | "bullets" | "numbers" | "tasks" | "quote" | "codeBlock" | "table" | "rule" | "diagram" | "math" | "copy" | "duplicate" | "export" | "move" | "merge" | "rename" | "sparkles" | "tag" | "trash" | "filter" | "sliders" | "save" | "subfolders" | "sort" | "splitRight" | "splitDown" | "workspace")[];
/** プラグインが用意したアイコン。src の SVG の形だけを使い、文字色で塗る */
export interface IconImage {
    src: string;
}
/** 本体のアイコン名か、プラグインが用意したアイコン */
export type IconRef = IconName | IconImage;
export interface IconProps {
    name: IconRef;
    size?: number;
    class?: string;
    /** 文字と横に並べる。字面の高さに合わせて少し下げる */
    withText?: boolean;
}
export declare function Icon(props: IconProps): import("@solidjs/web").JSX.Element;
export {};
