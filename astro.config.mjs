import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://rkv-07.github.io',
  base: '/RKV-07',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
