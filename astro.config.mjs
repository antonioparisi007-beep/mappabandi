// @ts-check
import { defineConfig } from 'astro/config';

// Dominio definitivo: da sostituire quando avremo scelto nome e dominio (.it).
const SITE_URL = process.env.PUBLIC_SITE_URL ?? 'https://unicabandi.pages.dev';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
  compressHTML: true,
});
