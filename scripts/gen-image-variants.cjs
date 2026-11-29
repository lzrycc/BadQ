#!/usr/bin/env node
/**
 * Generates src/data/image-variants.json — the committed manifest of every
 * image under public/ plus the responsive variant widths that the asset
 * pipeline (scripts/optimize-assets.mjs) produces for it.
 *
 * The manifest is consumed by src/lib/responsive-assets.ts so generated HTML
 * only ever references variant URLs that actually exist on the CDN (R2).
 * Run automatically via `npm run generate` / `npm run build`.
 */
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');

const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const OUT_PATH = path.join(ROOT, 'src', 'data', 'image-variants.json');
const IMAGE_WIDTHS = [480, 768, 1200, 1920];
const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif']);
// `public/files/` is R2-managed documentation, not site imagery — never in the manifest.
const SKIP_DIRS = new Set(['files']);

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) => {
      if (entry.isDirectory()) return SKIP_DIRS.has(entry.name) ? [] : walk(path.join(dir, entry.name));
      return IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase()) ? [path.join(dir, entry.name)] : [];
    })
    .flat();
}

async function main() {
  const files = walk(PUBLIC_DIR).sort();
  const manifest = {};
  for (const file of files) {
    let metadata;
    try {
      metadata = await sharp(file).metadata();
    } catch {
      continue;
    }
    if (!metadata.width || !metadata.height) continue;
    const relative = '/' + path.relative(PUBLIC_DIR, file).split(path.sep).join('/');
    const variants = IMAGE_WIDTHS.filter((width) => width < metadata.width);
    if (variants.length === 0) variants.push(metadata.width);
    manifest[relative] = {
      width: metadata.width,
      height: metadata.height,
      variants,
      raw: /-\d+w\.webp$/i.test(path.basename(file)),
    };
  }
  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
  fs.writeFileSync(OUT_PATH, JSON.stringify(manifest, null, 2) + '\n');
  console.log(`[gen-image-variants] ${Object.keys(manifest).length} images -> ${path.relative(ROOT, OUT_PATH)}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
