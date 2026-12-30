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

- 画面側: AngularJS 1.8.3（最終版）/ UI Router 1.1 / Bootstrap 5.3 / D3.js 7 / TypeScript 7
- サーバー側: .NET Framework 4.8 / ASP.NET MVC 5.3 / ASP.NET Web API 5.3 / Entity Framework 6.5

サーバー側のパッケージは、Visual Studioでのビルド時にNuGetから復元されます。

商品のデータベースは、ないときだけ作り、最初の3件を登録します。モデル（`Product`）を変更したときは自動で作り直さないため、データベースを削除してから起動してください。

## 開き方

画面側は、Webサーバー経由で `AngularJS/index.html` を開くと試せます。`router.html` の「ServerAccess」だけは、サーバー側（`AngularJSServer`）の起動とSQL Server LocalDBが必要です。

Visual Studioを使う場合は次のとおりです。

`AngularJS.sln`（画面側）または `AngularJSServer.sln`（サーバー側）をVisual Studioで開きます。

## TypeScriptのコンパイル

`.js` はコンパイル済みです。`.ts` を変更したときは、Node.jsを入れて次のコマンドでコンパイルします。型定義も一緒に入ります。

```shell
cd AngularJS
npm install
npm run build
```
