# Nuxt のサンプル

Vercelにそのままデプロイできる、[Nuxt](https://nuxt.com/) 4の最小構成です。

## 構成

- `app/pages/index.vue`: 画面
- `app/layouts/default.vue`: 共通のレイアウト
- `app/components/Logo.vue`: ロゴのアニメーション
- `public/`: そのまま配信するファイル
- `nuxt.config.ts`: 設定

## 使い方

```shell
npm install
npm run dev
```

`npm run build` は、静的なHTMLを `.output/public` に生成します。

`package.json` の `overrides` は、Nuxt 4.7.1が間接的に使う `tar` と `minimatch` を、脆弱性の修正版に差し替えるための指定です。Nuxt側が対応したら削除できます。
