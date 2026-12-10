# headlamp-ui-improve

Headlamp の書体、ナビゲーション、一覧表、操作ボタンを整えるプラグインです。Headlamp が読み込むプラグイン ID は `headlamp-sidebar` です。v0.3.0 は Headlamp v0.46.0 で動作を確認しています。

## インストール

[Release v0.3.0](https://github.com/y1wtt/headlamp-ui-improve/releases/tag/v0.3.0) から `headlamp-ui-improve-0.3.0.tar.gz` をダウンロードし、Headlamp のプラグインディレクトリで展開します。展開先は `headlamp-sidebar/main.js` と `headlamp-sidebar/package.json` です。プラグインの再読み込みまたは Headlamp の再起動で反映されます。

## ビルド

```sh
npm ci
npm run build
```

`dist/` に JavaScript、プラグインのマニフェスト、同梱素材のライセンスが生成されます。対象画面と変更内容は [UI.md](UI.md) にまとめています。
