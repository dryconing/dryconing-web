import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// PREVIEW=1 genera una versión de demostración con rutas relativas (vista previa).
const demo = process.env.PREVIEW === '1';

export default defineConfig({
  site: 'https://dryconing.cl',
  trailingSlash: 'always',
  integrations: demo ? [] : [sitemap()],
  build: {
    format: demo ? 'file' : 'directory',
    inlineStylesheets: demo ? 'always' : 'auto',
  },
  // La URL antigua /obris/ (con error) pasa a /obras/
  redirects: demo ? {} : { '/obris': '/obras/' },
});
