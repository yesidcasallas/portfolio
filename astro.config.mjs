// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Dominio canónico. yesidcasallas.com y .org deberían redirigir (301) aquí.
export default defineConfig({
  site: 'https://www.yesidcasallas.online',
  integrations: [sitemap()],
});
