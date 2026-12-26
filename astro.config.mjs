import { defineConfig } from 'astro/config';

const { SITE, BASE } = process.env;

export default defineConfig({
  site: SITE || 'https://www.yolorentaboat.gr',
  base: BASE || '/',
  trailingSlash: 'always',
  // The same list as in src/text/index.ts.
  i18n: { defaultLocale: 'el', locales: ['el', 'en', 'ro', 'sr', 'bg', 'ja'] },
});
