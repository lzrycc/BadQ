import { contentV2Records } from '~/data/content-v2';
import { products } from '~/data/products';

export interface BrandCta {
  text: string;
  link: string;
  reason: string;
}

export interface BrandPageEntry {
  slug: string;
  title: string;
  category: 'guide' | 'comparison' | 'beginner' | 'gear' | 'brand';
  cta: BrandCta;
  productSlugs: string[];
  brandKeywords: string[];
}

export interface BrandConversion {
  page: BrandPageEntry;
  recommendedProducts: typeof products;
}

const CTA_RULES: Array<{
  match: (slug: string) => boolean;
  cta: BrandCta;
  products: string[];
  keywords: string[];
}> = [
  {
    match: (s) =>
      ['lingerie-for-beginners', 'beginner-guide', 'how-to-choose-lingerie-for-beginners'].some((k) => s.includes(k)),
    cta: {
      text: 'Find your first lingerie set',
      link: '/products/black-luxury-underwear-set',
      reason: 'Beginner content → entry-level product',
    },
    products: ['black-luxury-underwear-set', 'garter-carbon', 'classic-lace-garter-belt'],
    keywords: ['beginner', 'entry-level', 'starter', 'first lingerie set'],
  },
  {
    match: (s) =>
      ['silk-robe-guide', 'what-to-wear-for-the-bedroom', 'silk-nightwear-guide', 'silk-vs-satin'].some((k) =>
        s.includes(k)
      ),
    cta: { text: 'Shop silk nightwear', link: '/products', reason: 'Fabric guide → product category' },
    products: ['garter-belt-stockings-pro-set', 'classic-lace-garter-belt'],
    keywords: ['silk robe', 'nightwear', 'satin', 'fabric guide'],
  },
  {
    match: (s) =>
      ['lingerie-size-guide', 'types-of-lingerie-explained', 'lace-vs-mesh', 'best-lingerie-brands-compared'].some(
        (k) => s.includes(k)
      ),
    cta: { text: 'Compare lingerie styles', link: '/products', reason: 'Comparison → product discovery' },
    products: ['black-luxury-underwear-set', 'lingerie-tour-12'],
    keywords: ['lingerie', 'comparison', 'size guide', 'style guide'],
  },
  {
    match: (s) =>
      ['lingerie-care-tips', 'lace-care-basics', 'fabric-care-explained', 'lingerie-care-and-storage'].some((k) =>
        s.includes(k)
      ),
    cta: {
      text: 'View lingerie care essentials',
      link: '/products/classic-lace-garter-belt',
      reason: 'Care content → lingerie product',
    },
    products: ['classic-lace-garter-belt', 'garter-belt-stockings-pro-set'],
    keywords: ['care', 'delicate fabrics', 'lingerie care', 'storage'],
  },
  {
    match: (s) =>
      ['lingerie-etiquette', 'best-lingerie-for-special-occasions', 'badq-lingerie-pro', 'why-badq-exists'].some((k) =>
        s.includes(k)
      ),
    cta: { text: 'Explore badq', link: '/', reason: 'Brand content → brand homepage' },
    products: ['black-luxury-underwear-set', 'lingerie-tour-12', 'garter-belt-stockings-pro-set', 'garter-carbon'],
    keywords: ['badq', 'brand', 'about', 'community'],
  },
];

export function getBrandEntry(slug: string): BrandPageEntry | null {
  const record = contentV2Records.find((c) => c.slug === slug);
  if (!record) return null;

  for (const rule of CTA_RULES) {
    if (rule.match(slug)) {
      return {
        slug,
        title: record.title || slug,
        category: slug.includes('beginner')
          ? 'beginner'
          : slug.includes('vs') || slug.includes('comparison')
            ? 'comparison'
            : slug.includes('guide') || slug.includes('explained')
              ? 'guide'
              : slug.includes('gear')
                ? 'gear'
                : 'brand',
        cta: rule.cta,
        productSlugs: rule.products,
        brandKeywords: rule.keywords,
      };
    }
  }

  return {
    slug,
    title: record.title || slug,
    category: 'guide',
    cta: { text: 'Browse products', link: '/products', reason: 'Generic fallback CTA' },
    productSlugs: ['black-luxury-underwear-set'],
    brandKeywords: ['lingerie', 'intimate apparel'],
  };
}

export function getConversion(slug: string): BrandConversion | null {
  const entry = getBrandEntry(slug);
  if (!entry) return null;
  return {
    page: entry,
    recommendedProducts: products.filter((p) => entry.productSlugs.includes(p.id)),
  };
}

export function getAllBrandPages(): BrandPageEntry[] {
  return contentV2Records
    .filter((c) => c.type === 'guide' || c.type === 'comparison')
    .map((c) => getBrandEntry(c.slug))
    .filter((e): e is BrandPageEntry => e !== null)
    .sort((a, b) => (a.category === 'beginner' ? 0 : 1) - (b.category === 'beginner' ? 0 : 1));
}

export const BRAND_SUMMARY = {
  name: 'badq',
  tagline: 'Sexy Lingerie for Modern Women',
  description: 'Designed for real women, real bodies, and real moments.',
  foundingYear: 2012,
  categories: ['Lingerie Sets', 'Nightwear', 'Accessories'],
  ethos: ['Fit-tested design', 'Quality-focused', 'Minimalist elegance'],
  cta: { text: 'Discover the collection', link: '/products' },
};
