# Web 画面系のサンプル集

Webフロントエンドの技術を試したサンプルを、1つにまとめたリポジトリです。

## 構成

| フォルダ | 内容 | 統合元 |
|---|---|---|
| [`angularjs-aspnet-mvc`](./angularjs-aspnet-mvc) | AngularJSとASP.NET MVC 5を組み合わせたハイブリッドルーティング | [samples-angularjs-aspnet-mvc](https://github.com/kiyo7447/samples-angularjs-aspnet-mvc) |
| [`angularjs`](./angularjs) | AngularJSの機能を1機能1ページで試したサンプル集（一部TypeScript） | [samples-angularjs-typescript](https://github.com/kiyo7447/samples-angularjs-typescript) |
| [`bootstrap-angularjs-responsive`](./bootstrap-angularjs-responsive) | BootstrapとAngularJSによるレスポンシブWebデザイン | [samples-bootstrap-angularjs-responsive](https://github.com/kiyo7447/samples-bootstrap-angularjs-responsive) |
| [`bootstrap-responsive`](./bootstrap-responsive) | Bootstrapの使い方を段階的に試したHTML | [samples-bootstrap-responsive](https://github.com/kiyo7447/samples-bootstrap-responsive) |
| [`less`](./less) | CSSプリプロセッサーLESS | [samples-less](https://github.com/kiyo7447/samples-less) |
| [`typescript-backbone`](./typescript-backbone) | TypeScriptとBackbone.jsによるアドレス帳 | [samples-typescript-backbone](https://github.com/kiyo7447/samples-typescript-backbone) |
| [`typescript-unit-test`](./typescript-unit-test) | tsUnitを使ったTypeScriptの単体テスト | [samples-typescript-unit-test](https://github.com/kiyo7447/samples-typescript-unit-test) |
| [`vercel-webapp`](./vercel-webapp) | VercelでのWebアプリ構成パターン（Next.js / Nuxt / Svelte） | [samples-vercel-webapp](https://github.com/kiyo7447/samples-vercel-webapp) |

## 試し方

次のフォルダは、ビルドせずにブラウザーで試せます。リポジトリのルートでWebサーバーを起動し、各ページを開いてください（例: `npx serve`）。TypeScriptのサンプルは、コンパイル済みの `.js` も含めています。

| フォルダ | 開くページ |
|---|---|
| `angularjs` | [`AngularJS/index.html`](./angularjs/AngularJS/index.html)（目次） |
| `bootstrap-angularjs-responsive` | [`index.html`](./bootstrap-angularjs-responsive/index.html) |
| `bootstrap-responsive` | [`www/index.html`](./bootstrap-responsive/www/index.html)（目次） |
| `less` | [`WebApplicationLessTest/default.html`](./less/WebApplicationLessTest/default.html) |
| `typescript-backbone` | [`TypeScriptBackbone/index.html`](./typescript-backbone/TypeScriptBackbone/index.html) |
| `typescript-unit-test` | [`TypeScriptUnitTest/index.html`](./typescript-unit-test/TypeScriptUnitTest/index.html) |

`angularjs-aspnet-mvc` と、`angularjs` のサーバー側はVisual Studio、`vercel-webapp` はNode.jsが必要です。環境や開き方は、各フォルダのREADMEを参照してください。

## 補足

- 多くは2014〜2017年に作成したもので、2026年12月に現行のライブラリへ更新しました。
- AngularJSは、最終版の1.8.3でも開発が終了しており、修正されない脆弱性があります。学習用としてご利用ください。ASP.NET MVC 5も、新規の開発ではASP.NET Coreが推奨されています。
- Windowsでクローンしたときに `Filename too long` と表示された場合は、`git config --global core.longpaths true` を設定するか、短いパスにクローンしてください。
- 統合元のコミット履歴を引き継いでいます。フォルダを移したため、コミットIDは統合元と異なります。
