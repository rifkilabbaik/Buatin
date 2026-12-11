import path from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

const direktoriIni = path.dirname(fileURLToPath(import.meta.url));
const akarMonorepo = path.resolve(direktoriIni, '../..');
const folderBersama = path.resolve(akarMonorepo, 'shared/src');

export function buatKonfigurasiVite({ akarAplikasi, manifest }) {
  const basis = process.env.BASE_PATH || './';

  return {
    root: akarAplikasi,
    base: basis,
    resolve: {
      alias: {
        '@bersama': folderBersama,
      },
    },
    server: {
      fs: {
        allow: [akarMonorepo],
      },
    },
    build: {
      outDir: path.resolve(akarAplikasi, 'dist'),
      emptyOutDir: true,
      target: 'es2020',
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/@fontsource')) return 'font-lokal';
            if (
              id.includes('node_modules/@heroicons') ||
              id.includes('node_modules/lucide-react') ||
              id.includes('node_modules/@phosphor-icons') ||
              id.includes('node_modules/@tabler/icons-react')
            ) {
              return 'ikon-lokal';
            }
            if (id.includes('node_modules/react')) return 'vendor-react';
            return undefined;
          },
        },
      },
    },
    plugins: [
      react(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: [
          'favicon.svg',
          'ikon-192.png',
          'ikon-512.png',
          'ikon-maskable-192.png',
          'ikon-maskable-512.png',
        ],
        manifest: {
          lang: 'id',
          dir: 'ltr',
          display: 'standalone',
          orientation: 'any',
          start_url: './',
          scope: './',
          ...manifest,
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,svg,png,ico,woff,woff2}'],
          maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
        },
      }),
    ],
  };
}
