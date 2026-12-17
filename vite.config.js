import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Keeps `app.html` as the Vite source entry while outputting a ready-to-serve
 * static `index.html` + `assets/` at both `dist/` and the repository root
 * so GitHub Pages works immediately whether deploying from `main` or Actions.
 */
function githubPagesRootSync() {
  return {
    name: 'github-pages-root-sync',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url === '/' || req.url === '/index.html') {
          req.url = '/app.html';
        }
        next();
      });
    },
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const distAppHtml = path.join(distDir, 'app.html');
      const distIndexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(distAppHtml)) {
        fs.renameSync(distAppHtml, distIndexHtml);
      }
      if (fs.existsSync(distIndexHtml)) {
        fs.copyFileSync(distIndexHtml, path.resolve(__dirname, 'index.html'));
      }
      const distAssets = path.join(distDir, 'assets');
      const rootAssets = path.resolve(__dirname, 'assets');
      if (fs.existsSync(distAssets)) {
        fs.rmSync(rootAssets, { recursive: true, force: true });
        fs.cpSync(distAssets, rootAssets, { recursive: true });
      }
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), githubPagesRootSync()],
  build: {
    rollupOptions: {
      input: path.resolve(__dirname, 'app.html'),
      output: {
        manualChunks: {
          three: ['three'],
          react: ['react', 'react-dom'],
        },
      },
    },
  },
});
