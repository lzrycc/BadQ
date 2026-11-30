#!/usr/bin/env node
/**
 * Post-build step: hide product photos on the public site (copyright safety)
 * while keeping all backend data (MDX, YAML, keystatic forms, image files)
 * untouched — only the built HTML/text output in dist/ is rewritten.
 *
 * Controlled by product-photos.json:
 *   { "hide": true, "placeholderUrl": "https://assets.badq.com/.../placeholder-1200w.webp" }
 *
 * Set "hide": false (after new photos are uploaded) and rebuild to show
 * product photography again — no other change is needed.
 *
 * Rules:
 *  - Public pages (everything outside the keystatic admin pages) and the
 *    dist/llms text files: every reference to an image under
 *    /images/badq/products/ — <img src>, srcset, og:image, JSON-LD,
 *    data-gallery-thumb, inline background-image, markdown links — is
 *    replaced with the placeholder URL.
 *  - Keystatic admin pages (paths containing a "keystatic" segment): only
 *    the <img> preview src/srcset is swapped; form input values and any
 *    other data keep the original paths so the backend keeps working.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const CONFIG_PATH = path.join(ROOT, 'product-photos.json');

const config = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
if (!config.hide) {
  console.log('[hide-product-photos] hide=false — product photos remain visible');
  process.exit(0);
}
const PLACEHOLDER = config.placeholderUrl;
if (!PLACEHOLDER || !/\.webp(\?|$)/.test(PLACEHOLDER)) {
  throw new Error('[hide-product-photos] product-photos.json must set a .webp placeholderUrl');
}

// Matches absolute CDN and root-relative product image URLs (with optional query).
const PRODUCT_URL_RE = /(?:https:\/\/assets\.badq\.com)?\/images\/badq\/products\/[A-Za-z0-9._-]+(?:\?[^"'\s)]+)?/g;
// Matches the CSS-selector-escaped form of the same URL, as emitted by
// Tailwind arbitrary-value classes, e.g.
// https\:\/\/assets\.badq\.com\/images\/badq\/products\/x-1200w\.webp
// (loose match up to the next quote; validated after unescaping).
const ESCAPED_URL_RE = /https\\:[^'"]{0,400}/g;
// A srcset attribute whose candidates include a product image URL.
const SRCSET_ATTR_RE = /\ssrcset="[^"]*\/images\/badq\/products\/[^"]*"/g;

// Tailwind-escape a URL the same way it appears inside compiled CSS selectors
// (non [A-Za-z0-9_-] characters prefixed with a backslash).
function cssEscapeUrl(url) {
  return url.replace(/[^A-Za-z0-9_-]/g, (c) => '\\' + c);
}

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(file, out);
    else out.push(file);
  }
  return out;
}

function countProductUrls(text) {
  return (text.match(PRODUCT_URL_RE) || []).length;
}

function hideInImgTags(content) {
  return content.replace(/<img\b[^>]*>/g, (tag) => tag.replace(SRCSET_ATTR_RE, '').replace(PRODUCT_URL_RE, PLACEHOLDER));
}

function main() {
  if (!fs.existsSync(DIST)) {
    throw new Error('[hide-product-photos] dist/ not found — run after the Astro build');
  }
  const files = walk(DIST);
  let publicFiles = 0;
  let adminFiles = 0;
  let replacements = 0;

  for (const file of files) {
    const rel = path.relative(DIST, file).split(path.sep).join('/');
    const segments = rel.split('/');
    const isHtml = rel.endsWith('.html');
    const isLlms = rel.startsWith('llms/');
    const isRootJson = segments.length === 1 && rel.endsWith('.json');
    const isCss = rel.endsWith('.css');
    if (!isHtml && !isLlms && !isRootJson && !isCss) continue;

    const content = fs.readFileSync(file, 'utf8');
    if (!content.includes('/images/badq/products/')) continue;

    const isAdmin = segments.includes('keystatic');
    let next;
    if (isAdmin) {
      // Admin pages: swap only the visible <img> previews, keep form values.
      next = hideInImgTags(content);
      if (/<img\b[^>]*\/images\/badq\/products\//.test(next)) {
        throw new Error(`[hide-product-photos] product URL survived inside <img> in ${rel}`);
      }
      adminFiles++;
    } else if (isCss) {
      // Compiled Tailwind CSS: rewrite both the plain url(...) values and the
      // escaped arbitrary-value class selectors so the class keeps matching.
      next = content
        .replace(ESCAPED_URL_RE, (m) => {
          // The loose match may swallow the backslash that escapes the
          // closing quote in the Tailwind selector — keep it.
          const trailingBackslash = m.endsWith('\\') ? '\\' : '';
          const unescaped = m.replace(/\\/g, '');
          return unescaped.startsWith('https://assets.badq.com/images/badq/products/')
            ? cssEscapeUrl(PLACEHOLDER) + trailingBackslash
            : m;
        })
        .replace(SRCSET_ATTR_RE, '')
        .replace(PRODUCT_URL_RE, PLACEHOLDER);
      if (next.includes('/images/badq/products/')) {
        throw new Error(`[hide-product-photos] product URL survived in ${rel}`);
      }
      publicFiles++;
    } else {
      // Public pages, llms text files, build-artifact JSON (search index):
      // drop product srcset candidates, then replace every remaining product
      // URL reference with the placeholder.
      next = content.replace(SRCSET_ATTR_RE, '').replace(PRODUCT_URL_RE, PLACEHOLDER);
      if (next.includes('/images/badq/products/')) {
        throw new Error(`[hide-product-photos] product URL survived in ${rel}`);
      }
      publicFiles++;
    }
    replacements += countProductUrls(content) - countProductUrls(next);
    if (next !== content) fs.writeFileSync(file, next);
  }

  console.log(
    `[hide-product-photos] hid ${replacements} product photo reference(s) in ${publicFiles} public file(s) ` +
      `+ ${adminFiles} admin page(s) -> ${PLACEHOLDER}`
  );
}

main();
