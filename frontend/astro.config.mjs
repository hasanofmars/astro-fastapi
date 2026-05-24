import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/postcss';

export default defineConfig({
  site: process.env.SITE_URL || 'https://www.example.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'never',
  build: { format: 'file' },
  vite: {
    css: {
      postcss: {
        plugins: [tailwindcss()],
      },
    },
  },
  output: 'static',
  compressHTML: true,
  scopedStyleStrategy: 'attribute',
  integrations: [],
  image: {
    service: {
      config: {
        jpeg: { mozjpeg: true },
        webp: { effort: 4 },
        avif: { effort: 4, chromaSubsampling: '4:2:0' },
      },
    },
  },
});
