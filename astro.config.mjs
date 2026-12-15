import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const basePath = process.env.BASE_PATH || '/';

export default defineConfig({
  output: 'static',
  base: basePath,
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
