import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://newnomad.de',
  trailingSlash: 'always',
  integrations: [sitemap()],
  redirects: {
    '/home/': '/',
    '/onepager_new/': '/',
    '/test-vorlage/': '/',
    '/landingpage/': '/',
    '/sample-page/': '/',
    '/wir/': '/ueber-uns/',
    '/conzeptstudio/': '/leistungen/',
    '/store/': '/',
  },
});
