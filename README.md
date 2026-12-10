# patchouli-plugin-template

Patchouli のプラグインを作るためのテンプレート。このリポジトリをコピーして、自分のプラグインにする。仕様は Patchouli のリポジトリの [docs/plugins](https://github.com/4OF-fof/patchouli/tree/master/docs/plugins) にある。

| ファイル                        | 役目                                                              |
| ------------------------------- | ----------------------------------------------------------------- |
| `plugin.json`                   | ID・名前・バージョン・`types` など（`manifest.md`）               |
| `script.ts`                     | スクリプト。画面への描画（`script.md`）                           |
| `patchouli/`                    | SDK（`@patchouli/plugin`）。`package.json` から `link:./patchouli` で依存し、`tsconfig.json` は SDK の `tsconfig.base.json` を `extends` で受け取る。書き換えない |
| `.github/workflows/release.yml` | `master` に新しいバージョンが入ると、リリースを作って ZIP を付ける |
| `.github/workflows/version.yml` | `master` への PR の元のブランチと、バージョンが上がっているかを確かめる |
| `.github/rulesets/`             | `master` と `v*` のタグの保護ルール                               |
| `scripts/`                      | バージョンの確認（`check-version.sh`）と、保護ルールを GitHub に入れるスクリプト（`apply-rulesets.sh`） |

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
   - GitHub のリリースに ZIP を付けると、「プラグインを追加」にリポジトリの URL を入力してインストールできる。タグは `v<version>` にする。このリポジトリのワークフロー（`release.yml`）を使うと、`version` を上げた変更を `master` に入れるだけでリリースが作られる（「ブランチとリリース」）

## SDK の更新

1. 最新のテンプレートの `patchouli/` を、自分のプラグインの `patchouli/` に置き換える。
2. `package.json` の `solid-js`・`@solidjs/web`・`@solidjs/compiler` のバージョンをテンプレートにそろえ、`pnpm install` する。
3. WIT のバージョン（`patchouli/wit/plugin.wit` の `package patchouli:plugin@…`）が変わっていれば、`src/lib.rs` の `include` の `@…` を合わせる。
4. ビルドし直す。

- SDK のバージョンは WIT のバージョンと同じで、`script.js` にも書き込まれる。アプリは同じマイナーバージョン（`1.0` 以降は同じメジャーバージョン）で、アプリのバージョン以下の SDK でビルドしたものを読み込む

## ブランチとリリース

作業は `dev` にコミットし、リリースするときに `dev` から `master` への PR を出す。

- `master` は PR でだけ更新する。PR の元は `dev` か `hotfix/*` にし、マージコミットでマージする
- PR では `plugin.json` の `version` を `master` より上げておく。上がっていないと `version` の check が失敗する
- `master` に入ると `release.yml` がビルドし、`v<version>` のタグでリリースを作って ZIP を付ける
- バージョンに `-` を含むもの（`0.0.1-alpha-wit` など）はプレリリースとして出す
- `Cargo.toml` を足すと WASM もビルドする
- タグはワークフローが打つ。`v*` のタグは消すことも書き換えることもできない
- hotfix を `master` にマージしたら `master` を `dev` にマージし直す
- 保護ルールは `.github/rulesets/*.json` にある。`gh` でログインして `scripts/apply-rulesets.sh` を実行すると GitHub に入る

このリポジトリのバージョンは Patchouli 本体のバージョンと同じにする。本体のリポジトリで `node scripts/plugin-sdk.ts` を実行すると、SDK を `patchouli/` にコピーし、`plugin.json` の `version` を本体のバージョンに書き換える。それを `dev` にコミットし、本体のリリースに合わせて `master` に入れる。
