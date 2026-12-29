import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig, type Plugin } from 'vite';

// Viteは画面だけを配信する。手元でもAPIを試せるように、
// 開発サーバーで /api/date を受けて api/date.ts を実行する（Vercel上では使われない）
function localApi(): Plugin {
  return {
    name: 'local-api',
    configureServer(server) {
      server.middlewares.use('/api/date', async (req, res, next) => {
        try {
          const { default: handler } = await server.ssrLoadModule('/api/date.ts');
          handler(req, res);
        } catch (e) {
          next(e);
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [svelte(), localApi()],
});
