# AngularJS + TypeScript のサンプル集

AngularJSの機能を、1機能1ページで試したサンプル集です。一部はTypeScriptで書いています。

## 構成

- `AngularJS/`: 画面側のサンプル
  - `index.html`: 全サンプルの目次
  - `basic01`〜`basic03`: 単方向・双方向データバインディング、コントローラー
  - `router.html`、`http.html`、`promise.html`: ルーティング、HTTP通信、Promise
  - `validation.html`、`customFilter.html`、`storage.html`、`cookies.html` など
- `AngularJSServer/`: ASP.NET製のサーバー側プロジェクト
- `AngularJSServer.Tests/`: サーバー側のテスト

## 環境

- .NET Framework 4.5.1
- AngularJS / TypeScript / ASP.NET MVC / ASP.NET Web API

## 開き方

画面側は、Webサーバー経由で `AngularJS/index.html` を開くと試せます。`router.html` の「ServerAccess」だけは、サーバー側（`AngularJSServer`）の起動とSQL Server LocalDBが必要です。

Visual Studioを使う場合は次のとおりです。

`AngularJS.sln`（画面側）または `AngularJSServer.sln`（サーバー側）をVisual Studioで開きます。

## TypeScriptのコンパイル

`.js` はコンパイル済みです。`.ts` を変更したときは、TypeScript 6でコンパイルします。

```shell
npx -p typescript@6 tsc -p AngularJS
```

`ignoreDeprecations` の指定はTypeScript 6用です。5以前では `tsconfig.json` から削除してください。
