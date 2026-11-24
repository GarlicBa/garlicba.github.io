import { relative } from 'node:path';
import { defineConfig, normalizePath } from 'vite';

export default defineConfig({
  appType: 'mpa',
  server: {
    watch: {
      ignored: ['**/_site/**', '**/_preview/**', '**/.homepage-build-*/**', '**/dist/**'],
    },
  },
  plugins: [{
    name: 'reload-static-assets',
    handleHotUpdate({ file, server }) {
      const path = normalizePath(relative(server.config.root, file));
      if (/^(images|collections|assets\/(js|fonts))\//.test(path)) {
        server.ws.send({ type: 'full-reload' });
        return [];
      }
    },
  }],
});
