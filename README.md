# patchouli-plugin-template

Patchouli のプラグインを作るためのテンプレート。このリポジトリをコピーして、自分のプラグインにする。仕様は Patchouli のリポジトリの [docs/plugins](https://github.com/4OF-fof/patchouli/tree/master/docs/plugins) にある。

| ファイル                        | 役目                                                              |
| ------------------------------- | ----------------------------------------------------------------- |
| `plugin.json`                   | ID・名前・バージョン・`types` など（`manifest.md`）               |
| `script.ts`                     | スクリプト。画面への描画（`script.md`）                           |
| `patchouli/`                    | SDK（`@patchouli/plugin`）。`package.json` から `link:./patchouli` で依存し、`tsconfig.json` は SDK の `tsconfig.base.json` を `extends` で受け取る。書き換えない |
| `.github/workflows/release.yml` | 既定のブランチに新しいバージョンが入ると、リリースを作って ZIP を付ける |

## 作り方

1. このリポジトリをコピーする。
2. 必要なツールをインストールする。
   - Node 22.18 以上
   - pnpm
   - Rust と `rustup target add wasm32-wasip2`（WASM を使う場合）
3. `plugin.json` の `id`・`name`・`version`・`description` を書き換え、`types` に使う機能を書く。
4. スクリプトは `script.ts` に書く。WASM を使う場合は `Cargo.toml` と `src/lib.rs` を足す（`wasm.md`）。スクリプトを使わない場合は `script.ts` を消す。
5. ビルドする。

   ```bash
   pnpm install
   pnpm run build
   ```

   - `dist/` に `plugin.json`・`plugin.wasm`・`script.js` が出力される

6. アプリで動作確認する。設定の「開発者モード」を有効にし、「開発用プラグインのフォルダ」にこのフォルダを登録して「再読み込み」を押す。直下の `dist/` が読み込まれる。
   - プラグインの詳細画面の「ログ」に `host::log` の出力と、WASM・スクリプトの失敗が表示される
7. パッケージを作る。

   ```bash
   pnpm run zip
   ```

   - `<id>-<version>.zip` が出力される。アプリの「プラグイン」画面の「プラグインを追加」から選んでインストールできる
   - GitHub のリリースに ZIP を付けると、「プラグインを追加」にリポジトリの URL を入力してインストールできる。タグは `v<version>` にする。このリポジトリのワークフロー（`release.yml`）を使うと、`plugin.json` の `version` を上げて既定のブランチに push するだけでリリースが作られる

## SDK の更新

1. 最新のテンプレートの `patchouli/` を、自分のプラグインの `patchouli/` に置き換える。
2. `package.json` の `solid-js`・`@solidjs/web`・`@solidjs/compiler` のバージョンをテンプレートにそろえ、`pnpm install` する。
3. WIT のバージョン（`patchouli/wit/plugin.wit` の `package patchouli:plugin@…`）が変わっていれば、`src/lib.rs` の `include` の `@…` を合わせる。
4. ビルドし直す。

- SDK のバージョンは WIT のバージョンと同じで、`script.js` にも書き込まれる。アプリは同じマイナーバージョン（`1.0` 以降は同じメジャーバージョン）で、アプリのバージョン以下の SDK でビルドしたものを読み込む

## このリポジトリのリリース

このリポジトリのバージョンは Patchouli 本体のバージョンと同じにする。本体のリポジトリで `node scripts/plugin-sdk.ts` を実行すると、SDK を `patchouli/` にコピーし、`plugin.json` の `version` を本体のバージョンに書き換える。それを既定のブランチに push する。

- `v<version>` のタグがまだなければ、ワークフローがビルドし、そのタグでリリースを作って ZIP を付ける。あれば何もしない
- バージョンに `-` を含むもの（`0.0.1-alpha-wit` など）はプレリリースとして出す
- `Cargo.toml` を足すと、WASM もビルドする
- タグは手で打たない
