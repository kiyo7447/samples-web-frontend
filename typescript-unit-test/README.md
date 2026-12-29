# TypeScript 単体テストのサンプル

tsUnitを使った、TypeScriptの単体テストのサンプルです。

## 構成

`TypeScriptUnitTest/` の主なファイルは次のとおりです。

- `Calculations.ts`: テスト対象
- `CalculationsTests.ts`: テストコード
- `index.html`: 実行用のページ

## 環境

- .NET Framework 4.5.1（Webプロジェクト）
- TypeScript / tsUnit

## 開き方

ブラウザーで `TypeScriptUnitTest/index.html` を開くと、テストを実行して結果を表示します。

`TypeScriptUnitTest.sln` をVisual Studioで開きます。

## TypeScriptのコンパイル

`.js` はコンパイル済みです。`.ts` を変更したときは、TypeScript 6でコンパイルします。

```shell
npx -p typescript@6 tsc -p TypeScriptUnitTest
```

`ignoreDeprecations` の指定はTypeScript 6用です。5以前では `tsconfig.json` から削除してください。
