/**
 * Dist gate: hard-fail the build when a public page still carries an internal
 * href that is not in canonical trailing-slash form. This is the regression
 * gate for redirect-induced duplicate visits: after
 * scripts/normalize-internal-links.mjs every resolvable link is slashed, so
 * anything left here is a newly introduced non-canonical link (or a link to a
 * path that exists in neither dist/ nor the legacy redirect map).
 *
 * Admin/internal tool pages (/keystatic, /login, /internal, /admin) are
 * excluded: they are noindexed operational UI, not part of the public
 * redirect surface.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');
const SKIP_DIRS = new Set(['keystatic', 'login', 'internal', 'admin']);

const mw = fs.readFileSync(path.join(ROOT, 'functions', '_middleware.ts'), 'utf8');
const LEGACY_RE = /const LEGACY_REDIRECTS[^{]*\{([\s\S]*?)\n\};/;
const legacyMatch = LEGACY_RE.exec(mw);
const LEGACY = new Set();
if (legacyMatch) {
  for (const line of legacyMatch[1].split('\n')) {
    const m = /'([^']+)':\s*'([^']+)'/.exec(line);
    if (m && !line.trim().startsWith('//')) LEGACY.add(m[1]);
  }
}

const htmlFiles = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) {
      const rel = path.relative(DIST, p).split(path.sep)[0];
      if (SKIP_DIRS.has(rel)) continue;
      walk(p);
    } else if (e.name.endsWith('.html')) {
      const parts = path.relative(DIST, p).split(path.sep);
      if (parts.some((seg) => SKIP_DIRS.has(seg))) continue;
      htmlFiles.push(p);
    }
  }
})(DIST);

const offenders = new Map(); // href -> [file:line-ish sample]
let checked = 0;
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(DIST, file).replace(/\\/g, '/');
  let m;
  const HREF_RE = /href="(\/[^"]*)"/g;
  while ((m = HREF_RE.exec(html)) !== null) {
    let href = m[1].split('#')[0].split('?')[0];
    checked++;
    if (!href || href === '/' || href.startsWith('/api/')) continue;
    if (/\.[a-z0-9]+$/i.test(href)) continue;
    if (href.endsWith('/')) continue;
    if (LEGACY.has(href)) continue;
    if (!offenders.has(href)) offenders.set(href, []);
    if (offenders.get(href).length < 3) offenders.get(href).push(rel);
  }
}

console.log(`[validate-dist] ${htmlFiles.length} public html files, ${checked} internal hrefs checked`);
if (offenders.size) {
  console.error(`[validate-dist] FAIL: ${offenders.size} non-canonical (no trailing slash) internal hrefs:`);
  for (const [href, pages] of [...offenders].sort()) {
    console.error(`  ${href}  <-  ${pages.join(', ')}`);
  }
  process.exit(1);
}
console.log('[validate-dist] PASS: all internal hrefs are canonical trailing-slash form');
