import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Weiterleitungen alter WordPress-Adressen stehen in public/.htaccess (echte 301 auf dem Apache-Server).
export default defineConfig({
  site: 'https://newnomad.de',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.endsWith('/404/') && !page.endsWith('/kontakt/danke/') && !page.includes('/labor/') && !page.includes('/entwurf/') })],
});
