<script lang="ts">
  import { onMount } from "svelte";

  let date = $state("");
  let error = $state("");

  onMount(async () => {
    try {
      const res = await fetch("/api/date");
      if (res.ok) {
        date = await res.text();
      } else {
        error = `APIの呼び出しに失敗しました（${res.status}）。`;
      }
    } catch {
      // 通信できないときは、応答がなく、fetchが例外になる。
      error = "APIに接続できませんでした。";
    }
  });
</script>

<main>
  <h1>Svelte + Node.js API! Kiyotaka Abe</h1>
  <h2>
    Deployed with
    <a href="https://vercel.com/docs" target="_blank" rel="noreferrer noopener">
      Vercel
    </a>
    !
  </h2>
  <p>
    <a
      href="https://github.com/vercel/vercel/tree/main/examples/svelte"
      target="_blank"
      rel="noreferrer noopener">
      This project
    </a>
    is a
    <a href="https://svelte.dev/">Svelte</a>
    app with three directories,
    <code>/public</code>
    for static assets,
    <code>/src</code>
    for components and content, and
    <code>/api</code>
    which contains a serverless
    <a href="https://nodejs.org/en/">Node.js</a>
    function. See
    <a href="/api/date">
      <code>api/date</code>
      for the Date API with Node.js
    </a>
    .
  </p>
  <br />
  <h2>The date according to Node.js is:</h2>
  <p>{error || date || 'Loading date...'}</p>
</main>
