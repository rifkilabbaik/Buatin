import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { buatKonfigurasiVite } from '../../shared/vite/konfigurasiDasar.js';

const akarAplikasi = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(
  buatKonfigurasiVite({
    akarAplikasi,
    manifest: {
      name: 'Buatin',
      short_name: 'Buatin',
      description:
        'Perancang antarmuka dan mockup layar HP serta desktop yang cepat, ringan, dan berjalan offline.',
      theme_color: '#2563EB',
      background_color: '#F4F6FB',
      icons: [
        {
          src: 'ikon-192.png',
          sizes: '192x192',
          type: 'image/png',
          purpose: 'any',
        },
        {
          src: 'ikon-512.png',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'any',
        },
        {
          src: 'ikon-maskable-192.png',
          sizes: '192x192',
          type: 'image/png',
          purpose: 'maskable',
        },
        {
          src: 'ikon-maskable-512.png',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'maskable',
        },
      ],
    },
  }),
);
