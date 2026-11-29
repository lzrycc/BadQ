/**
 * Post-build pass: rewrite every internal href in dist/ to its canonical
 * trailing-slash form so no click and no crawl ever pays a 308 for a link the
 * site itself emitted. A href that resolves to a real page gains the slash; a
 * href matching a LEGACY_REDIRECTS entry (functions/_middleware.ts) is
 * rewritten straight to its final target; anything else is left untouched for
 * scripts/validate-dist.mjs to flag.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');

// Parse LEGACY_REDIRECTS out of the middleware (source of truth stays there).
const mw = fs.readFileSync(path.join(ROOT, 'functions', '_middleware.ts'), 'utf8');
const LEGACY_RE = /const LEGACY_REDIRECTS[^{]*\{([\s\S]*?)\n\};/;
const legacyMatch = LEGACY_RE.exec(mw);
const LEGACY = new Map();
if (legacyMatch) {
  for (const line of legacyMatch[1].split('\n')) {
    const m = /'([^']+)':\s*'([^']+)'/.exec(line);
    if (m && !line.trim().startsWith('//')) LEGACY.set(m[1], m[2]);
  }
}

// Parse the language codes the same way so we can do lang-aware fallback:
// a no-slash href that has no page in its own tree may exist in the page's
// language tree (orphan pages only built under /en/ or /<lang>/).
const LANG_RE = /const LANGUAGES[^{]*\{([\s\S]*?)\n\};/;
const langMatch = LANG_RE.exec(mw);
const LANGS = new Set();
if (langMatch) {
  for (const m of langMatch[1].matchAll(/^\s+([a-z]{2}):/gm)) LANGS.add(m[1]);
}

const htmlFiles = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.html')) htmlFiles.push(p);
  }
})(DIST);

function resolvesToPage(href) {
  return fs.existsSync(path.join(DIST, href, 'index.html'));
}

// Context language of a dist file: first path segment if it is a language
// code (de/about/index.html -> 'de'), otherwise 'en' (root tree = EN).
function contextLang(file) {
  const rel = path.relative(DIST, file).split(path.sep);
  return LANGS.has(rel[0]) ? rel[0] : 'en';
}

let filesTouched = 0;
let linksSlashed = 0;
let linksLegacy = 0;
let linksLangFallback = 0;
const unresolvable = new Map();

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const lang = contextLang(file);
  let changed = false;
  const out = html.replace(/href="(\/[^"]*)"/g, (full, rawHref) => {
    const hashIdx = rawHref.indexOf('#');
    const hash = hashIdx >= 0 ? rawHref.slice(hashIdx) : '';
    let rest = hashIdx >= 0 ? rawHref.slice(0, hashIdx) : rawHref;
    const qIdx = rest.indexOf('?');
    const query = qIdx >= 0 ? rest.slice(qIdx) : '';
    let href = qIdx >= 0 ? rest.slice(0, qIdx) : rest;
    if (!href || href === '/' || href.startsWith('/api/')) return full;
    if (/\.[a-z0-9]+$/i.test(href)) return full; // file asset
    if (href.endsWith('/')) return full;

    const legacyTarget = LEGACY.get(href);
    if (legacyTarget) {
      linksLegacy++;
      changed = true;
      return `href="${legacyTarget}${query}${hash}"`;
    }
    if (resolvesToPage(href)) {
      linksSlashed++;
      changed = true;
      return `href="${href}/${query}${hash}"`;
    }
    // No page at the href itself — the page may exist in this file's own
    // language tree (root pages -> /en/ orphans, lang pages -> /<lang>/).
    const langHref = `/${lang}${href}`;
    if (resolvesToPage(langHref)) {
      linksLangFallback++;
      changed = true;
      return `href="${langHref}/${query}${hash}"`;
    }
    if (!unresolvable.has(href)) unresolvable.set(href, 0);
    unresolvable.set(href, unresolvable.get(href) + 1);
    return full;
  });
  if (changed) {
    fs.writeFileSync(file, out, 'utf8');
    filesTouched++;
  }
}

console.log(`[normalize-internal-links] ${htmlFiles.length} html files scanned`);
console.log(
  `[normalize-internal-links] ${filesTouched} files rewritten, ${linksSlashed} links slashed, ${linksLegacy} legacy links retargeted, ${linksLangFallback} lang-tree fallbacks`
);
if (unresolvable.size) {
  console.log(`[normalize-internal-links] ${unresolvable.size} no-slash hrefs left as-is (unresolvable):`);
  for (const [href, n] of [...unresolvable].sort((a, b) => b[1] - a[1]).slice(0, 20)) {
    console.log(`  ${href}  x${n}`);
  }
}
