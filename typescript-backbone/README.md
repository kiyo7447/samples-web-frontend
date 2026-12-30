# TypeScript + Backbone.js のサンプル

Backbone.jsをTypeScriptから使う、アドレス帳を題材にしたサンプルです。

## 構成

`TypeScriptBackbone/` の主なファイルは次のとおりです。

- `addressbooks.ts`: アドレス帳のモデルなど
- `app.ts`: 時刻の表示
- `index.html`: 画面

## 環境

- TypeScript 7 / Backbone.js 1.6 / Backbone.localStorage 2.1 / Underscore.js 1.13 / jQuery 4.1
- .NET Framework 4.8（Webプロジェクト）

## 開き方

Webサーバー経由で `TypeScriptBackbone/index.html` を開きます。データはブラウザーのlocalStorageに保存されます。名前をダブルクリックすると変更できます。

複数のタブで開くと、1つのタブの変更がほかのタブにも反映されます。変更の入力中にほかのタブが同じ名前を変更したときは、上書きせずにメッセージを表示します。

`TypeScriptBackbone.sln` をVisual Studioで開きます。

## TypeScriptのコンパイル

`.js` はコンパイル済みです。`.ts` を変更したときは、Node.jsを入れて次のコマンドでコンパイルします。型定義も一緒に入ります。

```shell
cd TypeScriptBackbone
npm install
npm run build
```
