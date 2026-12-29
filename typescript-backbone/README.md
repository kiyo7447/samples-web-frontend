# TypeScript + Backbone.js のサンプル

Backbone.jsをTypeScriptから使う、アドレス帳を題材にしたサンプルです。

## 構成

`TypeScriptBackbone/` の主なファイルは次のとおりです。

- `addressbooks.ts`: アドレス帳のモデルなど
- `app.ts`: アプリケーションの処理
- `index.html`: 画面

## 環境

- .NET Framework 4.5.1（Webプロジェクト）
- TypeScript / Backbone.js / Underscore.js / jQuery

## 開き方

Webサーバー経由で `TypeScriptBackbone/index.html` を開きます。データはブラウザーのlocalStorageに保存されます。名前をダブルクリックすると変更できます。

`TypeScriptBackbone.sln` をVisual Studioで開きます。

## TypeScriptのコンパイル

`.js` はコンパイル済みです。`.ts` を変更したときは、TypeScript 6でコンパイルします。

```shell
npx -p typescript@6 tsc -p TypeScriptBackbone
```

`ignoreDeprecations` の指定はTypeScript 6用です。5以前では `tsconfig.json` から削除してください。
