# AngularJS + ASP.NET MVC ハイブリッドルーティングのサンプル

AngularJSとASP.NET MVC 5のルーティングを組み合わせたWebアプリケーションです。AngularJS側のルーティングにはUI Routerを使用しています。

## 構成

`AngularJS+ASP.NETMVCWebApp/` の主なフォルダは次のとおりです。

- `App_Start/RouteConfig.cs`: 使用中のルート定義
- `Routing/`: `.cshtml` を直接表示する、別方式のルート（未使用）
- `Controllers/`: MVCのコントローラー
- `Views/`: 画面と、Jasmineのテスト実行ページ

## ルーティングの仕組み

1. URLを直接開くと、MVCが外枠（`Views/Home/None.cshtml`）を返します。
2. UI Routerが同じURLを `?ajax=true` 付きで取得し、外枠の中に表示します。
3. 以降のリンクは、UI Routerがページを再読み込みせずに切り替えます。
4. 同じ画面を別のURL（`/home`、`/home/index`、`/home/login`）で開くと、UI RouterのURL（`/`、`/login`）へ移動します。
5. 存在しないURLは、404の画面（`Views/Error/NotFound.cshtml`）を表示します。

## テスト

`/jasmine/run` を開くと、`Scripts/*.spec.js` を実行します。

## 環境

- .NET Framework 4.8 / ASP.NET MVC 5.3
- AngularJS 1.8.3（最終版）/ UI Router 1.1 / Bootstrap 5.3 / jQuery 3.8 / Jasmine 7.1

AngularJSはjQuery 4に対応していないため、jQueryは3系を使っています。

## 開き方

`AngularJS+ASP.NETMVC.sln` をVisual Studioで開きます。パッケージは、ビルド時にNuGetから復元されます。
