import path from 'path';
import { fileURLToPath } from 'url';

import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';

import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

import astrowind from './vendor/integration';
import yaml from '@rollup/plugin-yaml';

import { readingTimeRemarkPlugin, responsiveTablesRehypePlugin } from './src/utils/frontmatter';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const locale = process.env.SITE_LOCALE || 'en';

const configFile = locale === 'en' ? './src/config.yaml' : `./src/config.${locale}.yaml`;

// --- sitemap filter helpers -------------------------------------------------
// Keep in sync with enabled codes in src/data/site/languages.yaml
const SITEMAP_LOCALES = new Set([
  'en',
  'fr',
  'de',
  'es',
  'pt',
  'ar',
  'it',
  'ru',
  'pl',
  'nl',
  'sv',
  'no',
  'el',
  'tr',
  'fi',
  'cs',
  'da',
  'ro',
  'th',
  'hr',
  'hu',
  'sk',
  'bg',
  'sl',
  'sr',
  'id',
  'he',
  'ms',
  'lt',
  'lv',
  'et',
  'tl',
]);
// EN is served from the site root: every root page is a live canonical URL and
// belongs in the sitemap. /en/* duplicates are not built (they 308 to root via
// dist/_redirects); only the kept /en/* orphan pages without a root twin are
// live 200s and stay listed. No root-path allowlist is needed anymore.
// Locale-stripped paths excluded from the sitemap in EVERY locale: infra pages
// and noindex alias pages whose canonical points at a different primary page.
// NOTE: exact-path matching — an alias must NOT swallow its primary page
// (substring regex previously did).
const SITEMAP_EXCLUDED_PATHS = new Set([
  '/keystatic',
  '/admin',
  '/login',
  '/internal',
  '/geo-report',
  '/404',
  '/500',
  '/thank-you',
  '/search',
]);

const matchesPath = (route: string, prefix: string): boolean => route === prefix || route.startsWith(prefix + '/');

export default defineConfig({
  output: 'static',
  // Canonical URL form everywhere: page URLs end with "/". Combined with
  // scripts/normalize-internal-links.mjs + scripts/validate-dist.mjs this keeps
  // every emitted link on the canonical form so no click pays a 308.
  trailingSlash: 'always',

  integrations: [
    sitemap({
      filter: (page) => {
        const { pathname } = new URL(page);
        const segments = pathname.split('/').filter(Boolean);
        const isLocale = segments.length > 0 && SITEMAP_LOCALES.has(segments[0]);
        const route = '/' + (isLocale ? segments.slice(1) : segments).join('/');
        // /brand/* alias family is excluded EXCEPT /brand/team*
        if (route.startsWith('/brand/team')) return true;
        if (route === '/brand' || route.startsWith('/brand/')) return false;
        if ([...SITEMAP_EXCLUDED_PATHS].some((p) => matchesPath(route, p))) return false;
        if (route === '/news/tag' || route.startsWith('/news/tag/')) return false;
        return true;
      },
      // The EN homepage is served at the site root ("/en" and "/en/" 308 to "/");
      // list the 200 URL in the sitemap, not the redirecting one.
      serialize: (item) => {
        const { pathname, origin } = new URL(item.url);
        if (pathname === '/en' || pathname === '/en/') {
          return { ...item, url: `${origin}/` };
        }
        return item;
      },
    }),
    mdx(),

    astrowind({
      config: configFile,
    }),
  ],

  image: {
    domains: ['cdn.pixabay.com'],
  },

  markdown: {
    processor: unified({
      remarkPlugins: [readingTimeRemarkPlugin],
      rehypePlugins: [responsiveTablesRehypePlugin],
    }),
  },

  vite: {
    plugins: [yaml()],

    optimizeDeps: {
      exclude: ['@keystatic/core'],
    },

    resolve: {
      alias: {
        '~': path.resolve(__dirname, './src'),
        ...(locale !== 'en'
          ? {
              '~/data/site/navigation.yaml': path.resolve(__dirname, `./src/data/site/navigation.${locale}.yaml`),
            }
          : {}),
      },
    },
  },
});
