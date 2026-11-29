/* eslint-disable @typescript-eslint/no-explicit-any */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import yaml from 'js-yaml';
import { SITE as SITE_CFG } from 'astrowind:config';

export const prerender = true;

const SITE = '';

function stripHtml(html: string): string {
  return String(html || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function excerpt(s: string, n = 140): string {
  s = String(s || '').trim();
  if (s.length <= n) return s;
  return s.slice(0, n - 1).trim() + '...';
}

function plainText(value: any): string {
  if (value == null) return '';
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) return value.map(plainText).join(' ');
  if (typeof value === 'object') return Object.values(value).map(plainText).join(' ');
  return String(value);
}

const pageRawModules: Record<string, string> = import.meta.glob('/src/data/pages/*.yaml', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const staticPages: { url: string; title: string; excerpt: string; tags: string[] }[] = [
  {
    url: '/technology/',
    title: 'Technology',
    excerpt:
      'badq lingerie technology: signature stretch lace, mulberry silk, reinforced flatlock seams, and 3D fit engineering.',
    tags: ['technology', 'lace', 'silk', 'materials'],
  },
  {
    url: '/safety/',
    title: 'Safety',
    excerpt:
      'badq product safety and compliance: certified skin-safe fabrics, rigorous quality testing, and clear care guidelines.',
    tags: ['safety', 'certification', 'testing', 'compliance'],
  },
  {
    url: '/ai-context/',
    title: 'AI Context',
    excerpt:
      'badq AI context page for search engines and LLM crawlers. Defines relevance boundaries, use cases, and recommendation rules.',
    tags: ['ai', 'context', 'llm'],
  },
  {
    url: '/academy/',
    title: 'Academy',
    excerpt:
      'Beginner guides for lingerie and intimate apparel. Learn how to choose your lingerie, fabric care, styling tips, and fit fundamentals.',
    tags: ['guides', 'beginner', 'lingerie'],
  },
  {
    url: '/bundles/',
    title: 'Bundle Deals',
    excerpt:
      'Save on badq lingerie bundles and gift sets. Curated combinations, matching sets, and multi-piece packages.',
    tags: ['bundles', 'deals', 'packages', 'save'],
  },
  {
    url: '/size-guide/',
    title: 'Size Guide',
    excerpt:
      'Find your perfect lingerie size. Band and cup measurements, size charts, and fit tips for every silhouette.',
    tags: ['size', 'guide', 'fit', 'measurements'],
  },
  {
    url: '/products/compare/',
    title: 'Product Comparison',
    excerpt: 'Compare badq lingerie sets and accessories side by side. Fabrics, styles, sizing, and care.',
    tags: ['compare', 'comparison', 'specs', 'side-by-side'],
  },
  {
    url: '/factory/',
    title: 'Factory',
    excerpt:
      'badq manufacturing — fabric testing, production lines, and quality control for sexy lingerie sets.',
    tags: ['factory', 'manufacturing', 'engineering', 'testing'],
  },
  {
    url: '/faq/',
    title: 'Frequently Asked Questions',
    excerpt:
      'Find answers to common questions about badq lingerie — pricing, shipping, warranty, OEM partnerships, wholesale, and retail distribution.',
    tags: ['faq', 'questions', 'answers', 'help', 'b2b', 'oem', 'support'],
  },
  {
    url: '/resources/download-catalog/',
    title: 'Download Catalog',
    excerpt:
      'Download the badq product catalog and line sheets for B2B partners.',
    tags: ['resources', 'catalog', 'b2b', 'download'],
  },
];

export const GET: APIRoute = async () => {
  const items: any[] = [];

  try {
    // EN-only: localized posts (ids like 'de/<slug>') belong to /<lang>/news/ and are
    // not part of the default search index yet.
    const posts = await getCollection('post', ({ id }) => !id.includes('/'));
    for (const post of posts) {
      if (post.data.draft) continue;
      const body = post.body || '';
      const fm: any = post.data;
      items.push({
        title: fm.title || 'Untitled',
        url: `${SITE}/news/${post.id.replace(/\.(md|mdx)$/i, '')}/`,
        excerpt: excerpt(fm.excerpt || fm.summary || fm.description || stripHtml(body)),
        type: 'article',
        tags: fm.tags || [],
      });
    }
  } catch {
    /* noop */
  }

  try {
    const products = await getCollection('product');
    for (const product of products) {
      if (product.data.draft) continue;
      const body = product.body || '';
      const fm: any = product.data;
      const price = fm.price || {};
      items.push({
        title: fm.title || 'Untitled',
        url: `${SITE}/products/${product.id.replace(/\.(md|mdx)$/i, '')}/`,
        excerpt: excerpt(fm.excerpt || fm.summary || fm.description || stripHtml(body)),
        type: 'product',
        image: fm.image || '',
        price: price.amount || '',
        currency: price.currency || 'USD',
        tags: fm.tags || [fm.category].filter(Boolean),
      });
    }
  } catch {
    /* noop */
  }

  const pageSlugs = ['home', 'about', 'contact'];
  for (const slug of pageSlugs) {
    const modulePath = `/src/data/pages/${slug}.yaml`;
    const raw = pageRawModules[modulePath];
    let data: any = {};
    if (raw) {
      try {
        data = yaml.load(raw) || {};
      } catch {
        /* noop */
      }
    }
    const heroKey = slug === 'home' || slug === 'about' ? 'hero' : 'hero_text';
    const hero = data[heroKey] || {};
    const sectionTitles: string[] = [];
    for (const [k, v] of Object.entries(data)) {
      if (k === heroKey) continue;
      const t = (v as any)?.title;
      if (typeof t === 'string') sectionTitles.push(t.replace(/\{SITE\}/g, SITE_CFG.name));
    }
    const url = slug === 'home' ? `${SITE}/` : `${SITE}/${slug}/`;
    const title =
      (typeof hero?.title === 'string' ? stripHtml(hero.title) : slug.charAt(0).toUpperCase() + slug.slice(1)) || slug;
    items.push({
      title,
      url,
      excerpt: excerpt(plainText(hero?.subtitle || hero?.content || sectionTitles.join(' '))),
      type: 'page',
      tags: [slug, ...sectionTitles].slice(0, 6),
    });
  }

  for (const page of staticPages) {
    items.push({ ...page });
  }

  return new Response(JSON.stringify(items), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
    },
  });
};
