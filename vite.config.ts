import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';
import {syncSitemap} from './scripts/sync-sitemap.mjs';

function autoSyncSitemapPlugin(): Plugin {
  const rootDir = __dirname;
  const blogPostsPath = path.join(rootDir, 'src', 'data', 'blogPosts.ts');
  let lastMtimeMs = 0;

  const syncIfNeeded = (force = false) => {
    try {
      const stat = fs.statSync(blogPostsPath);
      if (!force && stat.mtimeMs === lastMtimeMs) {
        return;
      }
      lastMtimeMs = stat.mtimeMs;
      syncSitemap({rootDir, write: true});
    } catch (error) {
      console.warn('[sitemap] Aviso ao sincronizar public/sitemap.xml:', error);
    }
  };

  return {
    name: 'auto-sync-sitemap',
    buildStart() {
      syncIfNeeded(true);
    },
    configureServer(server) {
      syncIfNeeded(true);
      server.middlewares.use((req, res, next) => {
        if (req.url === '/sitemap.xml' || req.url?.startsWith('/sitemap.xml?')) {
          try {
            const result = syncSitemap({rootDir, write: true});
            lastMtimeMs = fs.statSync(blogPostsPath).mtimeMs;
            res.setHeader('Content-Type', 'application/xml; charset=utf-8');
            res.setHeader('Cache-Control', 'no-cache');
            res.end(result.xml);
            return;
          } catch (error) {
            console.warn('[sitemap] Erro ao gerar /sitemap.xml no dev server:', error);
          }
        }
        next();
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [autoSyncSitemapPlugin(), react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
