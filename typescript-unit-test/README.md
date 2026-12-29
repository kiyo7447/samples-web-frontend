# TypeScript 単体テストのサンプル

tsUnitを使った、TypeScriptの単体テストのサンプルです。

## 構成

`TypeScriptUnitTest/` の主なファイルは次のとおりです。

- `Calculations.ts`: テスト対象
- `CalculationsTests.ts`: テストコード
- `index.html`: 実行用のページ

## 環境

- TypeScript 7 / tsUnit 1.8（開発が終了しているため、現在のTypeScriptで動くように一部を変更）
- .NET Framework 4.8（Webプロジェクト）

## 開き方

ブラウザーで `TypeScriptUnitTest/index.html` を開くと、テストを実行して結果を表示します。

`TypeScriptUnitTest.sln` をVisual Studioで開きます。

## TypeScriptのコンパイル

`.js` はコンパイル済みです。`.ts` を変更したときは、Node.jsを入れて次のコマンドでコンパイルします。型定義も一緒に入ります。

```shell
cd TypeScriptUnitTest
npm install
npm run build
```
