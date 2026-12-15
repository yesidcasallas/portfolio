// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Dominio canónico. Los demás dominios redirigen (301) aquí: ver vercel.json.
export default defineConfig({
  site: 'https://yesidcasallas.com',
  // URLs sin barra final: /proyectos (Vercel sirve proyectos.html gracias a cleanUrls)
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap()],
  markdown: {
    // Dos temas de resaltado; global.css elige uno según data-theme
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: false,
    },
  },
});
