# Svelte + サーバーレス関数のサンプル

[Svelte](https://svelte.dev/) 5の画面から、Vercelの[サーバーレス関数](https://vercel.com/docs/functions)を呼び出すサンプルです。

## 構成

- `src/App.svelte`: 画面
- `api/date.ts`: 現在の日時を返すAPI（`/api/date`）
- `vite.config.ts`: 開発サーバーの設定

## 使い方

```shell
npm install
npm run dev
```

- `npm run build`: `dist/` に出力
- `npm run check`: 型の検査

## Abe Memo

以前は `npm run dev` でAPIが動きませんでした。`api/` の関数を実行するのはVercelで、開発サーバーは画面だけを配信していたためです。現在は `vite.config.ts` の `localApi` が `/api/date` を処理するため、手元でも動きます。APIを増やしたときは、`localApi` にも追加するか、`npx vercel dev` を使ってください。
