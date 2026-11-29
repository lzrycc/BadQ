import imageVariants from '~/data/image-variants.json';

const RESPONSIVE_WIDTHS = [480, 768, 1200, 1920];
const R2_BASE = (import.meta.env.PUBLIC_ASSETS_BASE_URL || 'https://assets.badq.com').replace(/\/+$/, '');

interface ImageVariantEntry {
  width: number;
  height: number;
  variants: number[];
  /** True when the source filename itself already ends in `-<n>w.webp` (pre-optimized, uploaded as-is). */
  raw: boolean;
}

type ImageVariantManifest = Record<string, ImageVariantEntry>;

const manifest: ImageVariantManifest = imageVariants;

interface R2ImageFamily {
  /** Path that `-<n>w.webp` suffixes are appended to when building variant URLs. */
  base: string;
  /** Width of the referenced file itself when it is directly servable (pre-optimized raw upload). */
  selfWidth?: number;
  /** Every variant width that actually exists on the CDN for this family. */
  available: number[];
}

function isR2ImageUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.origin === R2_BASE && /\.(?:jpe?g|png|webp|avif)$/i.test(url.pathname);
  } catch {
    return false;
  }
}

/**
 * Resolve an R2 image pathname to its "family" of existing variant files.
 *
 *  1. Direct manifest hit: pre-optimized raw files (e.g. `lakeside-badq-1200w.webp`)
 *     are servable as-is and additionally have `-480w`/`-768w` variants.
 *  2. Already-suffixed variant path (e.g. `sup-foo-1-1200w.webp`): strip one
 *     suffix and look the base up — this also handles variants of raw files
 *     (e.g. `lakeside-badq-1200w-768w.webp` -> `lakeside-badq-1200w.webp`).
 *  3. Plain source path (no suffix, non-raw): the source itself is NOT on the
 *     CDN, only its variants are.
 */
function resolveFamily(pathname: string): R2ImageFamily | undefined {
  const direct = manifest[pathname];
  if (direct) {
    return direct.raw
      ? { base: pathname, selfWidth: direct.width, available: [...direct.variants, direct.width] }
      : { base: pathname, available: [...direct.variants] };
  }
  const base = pathname.replace(/-\d+w\.webp$/, '.webp');
  if (base !== pathname) {
    const entry = manifest[base];
    if (entry) {
      return entry.raw
        ? { base, selfWidth: entry.width, available: [...entry.variants, entry.width] }
        : { base, available: [...entry.variants] };
    }
  }
  return undefined;
}

function variantUrl(origin: string, family: R2ImageFamily, width: number): string {
  if (width === family.selfWidth) return `${origin}${family.base}`;
  return `${origin}${family.base.replace(/\.[^.]+$/, '')}-${width}w.webp`;
}

/** Legacy behaviour for URLs unknown to the manifest (kept for backwards compatibility). */
function legacyVariantPath(url: URL, width: number): string {
  const pathname = url.pathname.replace(/\.[^.]+$/, `-${width}w.webp`);
  return `${url.origin}${pathname}`;
}

export function responsiveImageSrcset(src: string, widths: number[] = RESPONSIVE_WIDTHS): string | undefined {
  if (!isR2ImageUrl(src)) return undefined;
  const url = new URL(src);
  const family = resolveFamily(url.pathname);
  if (!family) {
    return widths.map((width) => `${legacyVariantPath(url, width)} ${width}w`).join(', ');
  }
  const requested = widths.filter((width) => family.available.includes(width));
  const effective = requested.length > 0 ? requested : family.available;
  return [...new Set(effective)]
    .sort((a, b) => a - b)
    .map((width) => `${variantUrl(url.origin, family, width)} ${width}w`)
    .join(', ');
}

export function responsiveImageSrc(src: string, width?: number): string {
  if (!width || !isR2ImageUrl(src)) return src;
  const url = new URL(src);
  const family = resolveFamily(url.pathname);
  if (!family) return legacyVariantPath(url, width);
  const notLarger = family.available.filter((available) => available <= width);
  const snapped = notLarger.length > 0 ? Math.max(...notLarger) : Math.min(...family.available);
  return variantUrl(url.origin, family, snapped);
}
