import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import manifestData from '~/data/image-variants.json';
import { responsiveImageSrc, responsiveImageSrcset } from '~/lib/responsive-assets';

const manifest = manifestData as Record<string, { width: number; height: number; variants: number[]; raw: boolean }>;

// ---------------------------------------------------------------------------
// Unit behaviour: manifest-driven width snapping
// ---------------------------------------------------------------------------

const SUP_BASE = 'https://assets.badq.com/images/badq/products/black-luxury-underwear-set-1.webp';
const SUP_1200 = 'https://assets.badq.com/images/badq/products/black-luxury-underwear-set-1-1200w.webp';

describe('manifest-driven responsive URLs', () => {
  it('snaps arbitrary request widths to an existing variant', () => {
    expect(responsiveImageSrc(SUP_1200, 432)).toBe(
      'https://assets.badq.com/images/badq/products/black-luxury-underwear-set-1-480w.webp'
    );
    expect(responsiveImageSrc(SUP_BASE, 432)).toBe(
      'https://assets.badq.com/images/badq/products/black-luxury-underwear-set-1-480w.webp'
    );
  });

  it('never exceeds the largest existing variant', () => {
    expect(responsiveImageSrc(SUP_BASE, 9999)).toBe(SUP_1200);
  });

  it('keeps a small image on its only variant instead of inventing widths', () => {
    const smallKey = Object.keys(manifest).find(
      (key) => manifest[key].variants.length === 1 && manifest[key].variants[0] < 480
    );
    expect(smallKey).toBeDefined();
    const single = manifest[smallKey!].variants[0];
    expect(responsiveImageSrc(`https://assets.badq.com${smallKey}`, 432)).toBe(
      `https://assets.badq.com${smallKey.replace(/\.[^.]+$/, '')}-${single}w.webp`
    );
  });

  it('drops srcset widths that have no matching variant on the CDN', () => {
    expect(responsiveImageSrcset(SUP_1200)).toBe(
      [
        'https://assets.badq.com/images/badq/products/black-luxury-underwear-set-1-480w.webp 480w',
        'https://assets.badq.com/images/badq/products/black-luxury-underwear-set-1-768w.webp 768w',
        'https://assets.badq.com/images/badq/products/black-luxury-underwear-set-1-1200w.webp 1200w',
      ].join(', ')
    );
  });
});

// ---------------------------------------------------------------------------
// Site-wide gate: every literal R2 image URL must resolve to a known family
// ---------------------------------------------------------------------------

function refResolves(pathname: string): boolean {
  const direct = manifest[pathname];
  if (direct) {
    // Plain source paths are not served by the CDN; only raw (pre-optimized) files are.
    return direct.raw;
  }
  const match = pathname.match(/^(.*)-(\d+)w\.webp$/);
  if (match) {
    const entry = manifest[`${match[1]}.webp`];
    if (!entry) return false;
    const usable = entry.raw ? [...entry.variants, entry.width] : entry.variants;
    return usable.includes(Number(match[2]));
  }
  return false;
}

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SCAN_EXTENSIONS = new Set(['.astro', '.mdx', '.ts', '.tsx', '.mjs', '.cjs', '.json', '.yaml', '.yml']);
const SKIP_DIRS = new Set(['generated', 'node_modules', '.astro']);
const URL_RE = /https:\/\/assets\.badq\.com\/[A-Za-z0-9\-._~\\/]+/g;

function walk(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) => {
      if (entry.isDirectory()) {
        return SKIP_DIRS.has(entry.name) ? [] : walk(path.join(dir, entry.name));
      }
      return SCAN_EXTENSIONS.has(path.extname(entry.name).toLowerCase()) ? [path.join(dir, entry.name)] : [];
    })
    .flat();
}

describe('R2 image references resolve to real assets', () => {
  const files = [
    ...walk(path.join(ROOT, 'src')),
    path.join(ROOT, 'scripts', 'generate-geo-files.ts'),
    path.join(ROOT, 'scripts', 'seo-pipeline.mjs'),
  ].filter((file) => fs.existsSync(file));

  const bad: Array<{ file: string; url: string }> = [];
  let checked = 0;

  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8');
    for (const url of new Set(content.match(URL_RE) ?? [])) {
      if (!/\.(?:jpe?g|png|webp|avif)$/i.test(url)) continue;
      checked++;
      if (!refResolves(new URL(url).pathname)) bad.push({ file: path.relative(ROOT, file), url });
    }
  }

  it(`checked ${checked} R2 image URLs`, () => {
    expect(files.length).toBeGreaterThan(50);
    expect(checked).toBeGreaterThan(200);
  });

  it('has no unresolvable R2 image URLs', () => {
    if (bad.length > 0) {
      const sample = bad.slice(0, 40).map(({ file, url }) => `${file}: ${url}`);
      throw new Error(`Unresolvable R2 image URLs (${bad.length}):\n${sample.join('\n')}`);
    }
  });
});
