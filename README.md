# patchouli-plugin-template

何もしない Patchouli のプラグイン。GitHub のリリースからインストールする流れを確かめるために使う。

## 中身

| ファイル                        | 役目                                                                  |
| ------------------------------- | --------------------------------------------------------------------- |
| `plugin.json`                   | id・名前・版。`types` は設定のない `page` だけ                        |
| `script.ts`                     | 空のモジュールを export するスクリプト                                |
| `patchouli/`                    | SDK（型・ビルドの道具・WIT）。書き換えない                            |
| `.github/workflows/release.yml` | 既定のブランチに新しい版が入ると、タグとリリースを作って zip を付ける |

## リリースの出し方

`plugin.json` の `version` を上げて、既定のブランチに push する。このリポジトリの版は Patchouli 本体の版と同じにする。本体のリポジトリで `node scripts/plugin-template.ts` を実行すると、SDK を `patchouli/` にコピーし、`version` を本体の版に書き換える。

- `v<version>` のタグがまだなければ、ワークフローがビルドし、そのタグでリリースを作って zip を付ける。あれば何もしない
- 版に `-` を含むもの（`0.0.1-alpha-wit` など）はプレリリースとして出す
- `Cargo.toml` を足すと、WASM もビルドする
- タグは手で打たない

## 手元で作る

```bash
pnpm install
pnpm run zip   # template-<版>.zip ができる
```

## アプリで入れる

「プラグイン」の「プラグインを追加」に、このリポジトリの URL を入力する。最新のリリースの zip を取得し、権限を確認してからインストールする。
