# Svelte Example

This directory is a brief example of a [Svelte](https://svelte.dev/) app with [Serverless Functions](https://vercel.com/docs/v2/serverless-functions/introduction) that can be deployed with Vercel and zero configuration.

## Deploy Your Own

Deploy your own Svelte project, along with Serverless Functions, with Vercel.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/import/project?template=https://github.com/vercel/vercel/tree/main/examples/svelte)

_Live Example: https://svelte.now-examples.now.sh_

### How We Created This Example

To get started with Svelte, along with [Serverless Functions](https://vercel.com/docs/v2/serverless-functions/introduction), deployed with Vercel, you can use [degit](https://github.com/Rich-Harris/degit) to initialize the project:

```shell
$ npx degit sveltejs/template my-svelte-project
```

# Abe Memo

## `npm run dev` で API が機能しない理由

`npm run dev` は、`public/` の静的ファイルだけを配信します。`api/` のサーバーレス関数を実行するのはVercelなので、手元では [Vercel CLI](https://vercel.com/docs/cli) を使います。

```shell
npx vercel dev
```

## TypeScript の導入

`scripts/setupTypeScript.js` を実行すると、TypeScript用の構成に変換されます。元に戻す機能はないため、先にコミットしてください。

```shell
node scripts/setupTypeScript.js
npm install
```
