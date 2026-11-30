import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  output: 'static',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'it', 'pt'],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
  redirects: {
    '/cv': '/en/cv',
    '/cv/it': '/it/cv',
    '/cv/pt': '/pt/cv',
  },
  server: {
    allowedHosts: ['goadingly-unspared-tera.ngrok-free.dev'],
  },
  vite: {
    plugins: [tailwindcss()],
    preview: {
      allowedHosts: ['goadingly-unspared-tera.ngrok-free.dev'],
    },
  },
});
