import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Weiterleitungen alter WordPress-Adressen stehen in public/.htaccess (echte 301 auf dem Apache-Server).
export default defineConfig({
  site: 'https://newnomad.de',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !['/404/', '/kontakt/danke/', '/start-b/'].some((end) => page.endsWith(end)) && !page.includes('/labor/') })],
});
