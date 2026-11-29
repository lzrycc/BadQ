const LANGUAGES: Record<string, string> = {
  en: 'English',
  fr: 'Français',
  de: 'Deutsch',
  es: 'Español',
  pt: 'Português',
  ar: 'العربية',
  it: 'Italiano',
  ru: 'Русский',
  pl: 'Polski',
  nl: 'Nederlands',
  sv: 'Svenska',
  no: 'Norsk',
  el: 'Ελληνικά',
  tr: 'Türkçe',
  fi: 'Suomi',
  cs: 'Čeština',
  da: 'Dansk',
  ro: 'Română',
  th: 'ไทย',
  hr: 'Hrvatski',
  hu: 'Magyar',
  sk: 'Slovenčina',
  bg: 'Български',
  sl: 'Slovenščina',
  sr: 'Српски',
  id: 'Bahasa Indonesia',
  he: 'עברית',
  ms: 'Bahasa Melayu',
  lt: 'Lietuvių',
  lv: 'Latviešu',
  et: 'Eesti',
  tl: 'Tagalog',
};

const DEFAULT_LANG = 'en';

const LOCALE_MAP: Record<string, string> = {
  FR: 'fr',
  DE: 'de',
  ES: 'es',
  PT: 'pt',
  BR: 'pt',
  IT: 'it',
  PL: 'pl',
  RU: 'ru',
  SA: 'ar',
  AE: 'ar',
  EG: 'ar',
  NL: 'nl',
  SE: 'sv',
  NO: 'no',
  GR: 'el',
  TR: 'tr',
  FI: 'fi',
  CZ: 'cs',
  DK: 'da',
  RO: 'ro',
  TH: 'th',
  HR: 'hr',
  HU: 'hu',
  SK: 'sk',
  BG: 'bg',
  SI: 'sl',
  RS: 'sr',
  ID: 'id',
  IL: 'he',
  MY: 'ms',
  LT: 'lt',
  LV: 'lv',
  EE: 'et',
  PH: 'tl',
};

const ACCEPT_LANG_MAP: Record<string, string> = {
  fr: 'fr',
  de: 'de',
  es: 'es',
  pt: 'pt',
  it: 'it',
  pl: 'pl',
  ru: 'ru',
  ar: 'ar',
  nl: 'nl',
  sv: 'sv',
  no: 'no',
  el: 'el',
  tr: 'tr',
  fi: 'fi',
  cs: 'cs',
  da: 'da',
  ro: 'ro',
  th: 'th',
  hr: 'hr',
  hu: 'hu',
  sk: 'sk',
  bg: 'bg',
  sl: 'sl',
  sr: 'sr',
  id: 'id',
  he: 'he',
  ms: 'ms',
  lt: 'lt',
  lv: 'lv',
  et: 'et',
  tl: 'tl',
};

const ASSETS_BASE = 'https://assets.badq.com';
const I18N_EXCLUDED = [
  '/api',
  '/keystatic',
  '/admin',
  '/login',
  '/internal',
  '/images',
  '/assets',
  '/favicon',
  '/llms',
  '/adventure-sup',
  '/all-around-sup',
  '/beginner-sup',
  '/dock-platform',
  '/fishing-sup',
  '/giant-sup',
  '/inflatable-sup',
  '/kids-sup',
  '/lightweight-sup',
  '/performance-sup',
  '/private-label-sup',
  '/sup-accessories',
  '/sup-manufacturer',
  '/surf-sup',
  '/touring-sup',
  '/travel-sup',
  '/ultra-stable-sup',
  '/whitewater-sup',
  '/yoga-sup',
  '/odm-sup-board',
  '/oem-sup-board',
  // root-only pages with no localized twin: they skip the locale-302 logic so
  // non-EN visitors keep getting the root asset instead of a dead /xx/ URL
  '/ai-context',
  '/thank-you',
  '/about/badq-brand',
  '/bundles',
  '/guides/kayak-techniques',
  '/resources/download-catalog',
  '/research/board-hull-design',
  '/research/eva-foam-technology',
  '/research/fin-systems-guide',
  '/research/fusion-lamination-vs-glue',
  '/research/military-grade-pvc-specs',
  '/research/quality-testing-standards',
  '/research/sup-manufacturing-process',
  '/research/sup-paddle-technology',
  '/research/sup-valve-types',
  '/research/uv-printing-vs-eva-block',
];
const ASSET_PREFIXES = ['/images', '/files'];

// True 301s for legacy/alias URLs. These used to be prerendered
// Astro.redirect stub pages, but a static build turns Astro.redirect into a
// 200 + <meta http-equiv="refresh"> page (never an HTTP redirect), and
// Cloudflare Pages _redirects rules do NOT apply to requests handled by
// Functions — so legacy redirects must live here, above the i18n logic.
// Keys are locale-stripped path suffixes (no trailing slash). A
// language-prefixed request keeps its prefix; a root request gets a root
// target which the i18n logic below then localizes.
const LEGACY_REDIRECTS: Record<string, string> = {
  '/about/badq': '/about/',
  '/badq': '/about/',
  '/brand': '/badq-story/',
  '/brand/badq': '/badq-story/',
  '/brand-story': '/badq-story/',
  '/oem-process': '/oem-odm-manufacturer/',
  '/oem-odm': '/oem-odm-manufacturer/',
  '/quality-testing': '/quality/',
  '/use-cases/fishing-from-inflatable-craft': '/use-cases/fishing/',
  '/use-cases/touring-distance-paddling': '/use-cases/touring/',
  '/solutions/diving-center-boats': '/solutions/rental-operators/',
  '/solutions/fishing-boat-solutions': '/solutions/',
  '/solutions/marine-tourism-equipment': '/solutions/resorts-hotels/',
  '/solutions/oem-brands': '/solutions/build-your-own-brand/',
  '/solutions/rescue-watercraft': '/solutions/distributors/',
  '/solutions/yacht-tender-solutions': '/solutions/build-your-own-brand/',
  // Pre-SUP-refactor hyphenated aliases (pages removed in 540908c1) and the
  // deleted PVC-vs-Hypalon comparison article: same 301 treatment so old
  // backlinks land on the closest live topic instead of 404.
  '/solutions-diving-center-boats': '/solutions/rental-operators/',
  '/solutions-fishing-boat-solutions': '/solutions/',
  '/solutions-marine-tourism-equipment': '/solutions/resorts-hotels/',
  '/solutions-rescue-watercraft': '/solutions/distributors/',
  '/solutions-yacht-tender-solutions': '/solutions/build-your-own-brand/',
  '/compare/pvc-vs-hypalon': '/research/military-grade-pvc-specs/',
  // Ocean-themed product slugs renamed in the 2026-11 BadQ rebrand;
  // 301 old product URLs so existing links and search indexes survive.
  '/products/ocean-pulse-blue-lace-set': '/products/sky-pulse-blue-lace-set/',
  '/products/dolphin-wave-silk-chemise': '/products/ruffle-bloom-silk-chemise/',
  '/products/leviathan-wave-strappy-set': '/products/midnight-ruffle-strappy-set/',
  '/products/horizon-lines-cutout-set': '/products/clean-lines-cutout-set/',
  '/products/cruiser-satin-nightshirt': '/products/classic-satin-nightshirt/',
  '/products/tropical-breeze-sheer-babydoll': '/products/soft-breeze-sheer-babydoll/',
  '/products/rheo-adjustable-strappy-teddy': '/products/flex-adjustable-strappy-teddy/',
  // 2026-11 taxonomy restructure: the two original category pages moved to
  // garment-type URLs (/accessory/ → /accessories/), then the 11-category
  // restructure replaced the old category URLs with the new taxonomy.
  // NOTE: '/lingerie' is now a real category page — no redirect for it.
  '/accessory': '/accessories/',
  '/lingerie-sets': '/lingerie/',
  '/babydolls-slips': '/lingerie/',
  '/teddies-bodysuits': '/lingerie/',
  '/silk-nightwear': '/clothing/',
  '/garters-hosiery': '/accessories/',
  '/bodystockings': '/lingerie/',
};

function getLegacyRedirectTarget(pathname: string): string | null {
  const p = pathname.replace(/\/+$/, '');
  const langMatch = p.match(/^\/([a-z]{2})(\/.+)$/);
  if (langMatch && langMatch[1] in LANGUAGES) {
    const target = LEGACY_REDIRECTS[langMatch[2]];
    return target ? `/${langMatch[1]}${target}` : null;
  }
  return LEGACY_REDIRECTS[p] || null;
}

function hasExtension(url: string): boolean {
  return /\.[a-z0-9]+(\?.*)?$/i.test(url);
}

function shouldSkipI18n(url: string): boolean {
  if (hasExtension(url)) return true;
  return I18N_EXCLUDED.some((p) => url === p || url.startsWith(p + '/'));
}

function shouldRedirectToR2(url: string): boolean {
  return ASSET_PREFIXES.some((p) => url === p || url.startsWith(p + '/'));
}

function detectLocale(request: Request): string {
  const cookie = request.headers.get('cookie') || '';
  const cookieMatch = cookie.match(/(?:^|;\s*)x-user-locale=([a-z]{2})(?:;|$)/);
  if (cookieMatch && LANGUAGES[cookieMatch[1]]) return cookieMatch[1];

  const country = request.headers.get('cf-ipcountry');
  if (country && LOCALE_MAP[country]) return LOCALE_MAP[country];

  const acceptLang = request.headers.get('accept-language');
  if (acceptLang) {
    const tags = acceptLang.split(',').map((t) => {
      const parts = t.trim().split(';q=');
      return { lang: parts[0].split('-')[0], q: parseFloat(parts[1]) || 1 };
    });
    tags.sort((a, b) => b.q - a.q);
    for (const t of tags) {
      if (ACCEPT_LANG_MAP[t.lang]) return ACCEPT_LANG_MAP[t.lang];
    }
  }

  return DEFAULT_LANG;
}

function setSecurityHeaders(response: Response): Response {
  const headers = new Headers(response.headers);
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('X-Frame-Options', 'SAMEORIGIN');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export const onRequest: (...args: any[]) => any = async (context) => {
  const { request, next } = context;
  const url = new URL(request.url);
  const pathname = url.pathname;

  // www → apex: single-hop 301 for every path. Without this the whole site
  // (all 33 locale trees) is served twice — one duplicate visit per hostname —
  // and the locale 302 below would even redirect into www-hosted locale URLs.
  if (url.hostname.toLowerCase() === 'www.badq.com') {
    return setSecurityHeaders(Response.redirect('https://badq.com' + pathname + url.search, 301));
  }

  if (shouldRedirectToR2(pathname)) {
    return setSecurityHeaders(Response.redirect(ASSETS_BASE + pathname, 301));
  }

  const legacyTarget = getLegacyRedirectTarget(pathname);
  if (legacyTarget) {
    return setSecurityHeaders(Response.redirect(url.origin + legacyTarget + url.search, 301));
  }

  if (shouldSkipI18n(pathname)) {
    return setSecurityHeaders(await next());
  }

  const pathLang = pathname.split('/')[1]?.split('?')[0] || '';
  const hasLangPrefix = pathLang in LANGUAGES;

  if (hasLangPrefix && pathLang === DEFAULT_LANG) {
    if (pathname === `/${DEFAULT_LANG}` || pathname === `/${DEFAULT_LANG}/`) {
      return setSecurityHeaders(Response.redirect(url.origin + '/' + url.search, 308));
    }
  }

  if (!hasLangPrefix) {
    const detected = detectLocale(request);
    if (detected !== DEFAULT_LANG) {
      let dest = pathname === '/' || pathname === '' ? `/${detected}/` : `/${detected}${pathname}`;
      // Canonical form always ends with a slash: without this a no-slash root
      // URL pays 302 -> /xx/path -> 308 -> /xx/path/ (two hops instead of one).
      if (!dest.endsWith('/')) dest += '/';
      return setSecurityHeaders(Response.redirect(url.origin + dest + url.search, 302));
    }
    // EN-geo root requests serve the dist root assets directly. Pages applies
    // its native trailing-slash normalisation (308 no-slash -> slash) exactly
    // like it does for lang-prefixed paths, so /about and /about/ collapse to
    // a single canonical URL instead of two 200s.
    return setSecurityHeaders(await next());
  }

  return setSecurityHeaders(await next());
};
