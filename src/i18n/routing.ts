export const LOCALIZED_ROUTES = new Set([
  '/co-brand',
  '/distributor-program',
  '/request-quotation',
  '/disclaimer',
  '/privacy',
  '/terms',
  '/products',
  '/llms/brand/badq',
  '/about',
  '/buyer-center',
  '/brand/team',
  '/contact',
  '/factory',
  '/academy',
  '/custom',
  '/media',
  '/design-powerhouse',
  '/oem-odm-manufacturer',
  '/lifestyle',
  '/gallery',
  '/factory/capacity',
  '/factory/quality-lab',
  '/factory/oem-capability',
]);

export const NON_LOCALIZED_ROUTES = new Set(['/products/compare']);

// Route manifest (previous build's page list) decides whether a [lang] route
// may keep its 'en' copy. EN (default-lang) pages are served from the site
// root: when a route has a root twin, generating 'en' under [lang] would build
// a duplicate /en/<path> page (sitemap-listed, hreflang-referenced, crawlable
// — double fetches for the same content). Routes WITHOUT a root twin keep
// 'en' — /en/<path> is then the page's only EN home.
import routeManifest from '~/i18n/generated/route-manifest.json';
import { defaultLang, languages } from './config';

const ROUTE_MANIFEST: readonly string[] = routeManifest;

export function manifestHasRoute(routePath: string): boolean {
  let path = routePath.startsWith('/') ? routePath : `/${routePath}`;
  if (path !== '/' && path.endsWith('/')) path = path.slice(0, -1);
  return ROUTE_MANIFEST.includes(path);
}

// Languages to generate for a [lang] route whose full path is known upfront
// (flat pages). Excludes 'en' when the route's root twin exists.
export function langsForRoute(routePath: string): string[] {
  if (manifestHasRoute(routePath)) {
    return Object.keys(languages).filter((lang) => lang !== defaultLang);
  }
  return Object.keys(languages);
}

// Per-path decision for slug routes built in a lang x slug loop: skip the 'en'
// copy only when THIS path has a root twin (other langs always generate).
export function includeLangForRoute(lang: string, routePath: string): boolean {
  if (lang === defaultLang && manifestHasRoute(routePath)) return false;
  return true;
}

const FILE_PATH_RE = /\/[^/]*\.[a-z0-9]+$/i;

// Live (Cloudflare Pages) serves page URLs in directory form ("/en/about/");
// the slashless form 308-redirects. Normalize emitted internal links so they
// resolve 200 directly instead of burning a redirect on every click.
export function withTrailingSlash(href: string): string {
  if (!href || !href.startsWith('/') || href.startsWith('//')) return href;
  const base = href.split('?')[0].split('#')[0];
  if (base === '' || base === '/' || base.endsWith('/') || FILE_PATH_RE.test(base)) return href;
  return base + '/' + href.slice(base.length);
}

export function localizeHref(href: string | URL | undefined | null, locale: string): string {
  const str = typeof href === 'string' ? href : href?.toString() || '';
  if (!str || !str.startsWith('/') || str.startsWith('//')) return str || '';
  const base = str.split('?')[0].split('#')[0];
  if (base === '/') return str;
  if (NON_LOCALIZED_ROUTES.has(base)) return withTrailingSlash(str);
  if ([...LOCALIZED_ROUTES].some((r) => base === r || base.startsWith(r + '/'))) {
    return withTrailingSlash('/' + locale + str);
  }
  return withTrailingSlash(str);
}

export function entityForHref(href?: string): string {
  if (!href) return 'page';
  const path = href.replace(/^\/+/g, '');
  if (path === '' || path === 'home') return 'brand';
  if (path.startsWith('products/compare') || path.startsWith('products/bundles') || path.startsWith('size-guide'))
    return 'product';
  if (path.startsWith('products') && !path.includes('/compare') && !path.includes('/bundles')) return 'product';
  if (path.startsWith('technology') || path.startsWith('randdcenter')) return 'technology';
  if (path.startsWith('safety')) return 'safety';
  if (path.startsWith('guides')) return 'guide';
  if (path.startsWith('news') || path.startsWith('blog')) return 'article';
  if (path.startsWith('about')) return 'brand';
  if (path.startsWith('services') || path.startsWith('pricing') || path.startsWith('contact')) return 'service';
  return 'page';
}
