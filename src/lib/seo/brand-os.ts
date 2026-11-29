import { contentV2Records } from '~/data/content-v2';
import { products } from '~/data/products';

export interface RegionConfig {
  locale: string;
  name: string;
  flag: string;
  keywords: string[];
  sitemapPriority: number;
}

export interface TrustSignal {
  icon: string;
  title: string;
  description: string;
}

export interface Milestone {
  year: number;
  event: string;
  description: string;
}

export interface ProductOntologyEntry {
  category: string;
  description: string;
  items: string[];
}

export interface BrandIdentity {
  name: string;
  tagline: string;
  taglineShort: string;
  description: string;
  foundingYear: number;
  categories: string[];
  ethos: string[];
  colors: { primary: string; accent: string };
  cta: { text: string; link: string };
  regions: RegionConfig[];
  brandStory: string;
  milestones: Milestone[];
  trustSignals: TrustSignal[];
  productOntology: ProductOntologyEntry[];
}

export interface BrandPageEntry {
  slug: string;
  title: string;
  region: string;
  category: 'guide' | 'comparison' | 'beginner' | 'gear' | 'brand' | 'product';
  cta: { text: string; link: string; reason: string };
  productSlugs: string[];
  brandKeywords: string[];
  geoEnabled: boolean;
}

export interface EngineStatus {
  name: string;
  description: string;
  active: boolean;
  pages: number;
  color: string;
}

export const BRAND: BrandIdentity = {
  name: 'badq',
  tagline: 'Sexy Lingerie Manufacturer — OEM/ODM Factory',
  taglineShort: 'Lingerie Factory',
  description: 'China-based manufacturer of premium sexy lingerie and intimate apparel since 2012.',
  foundingYear: 2012,
  categories: ['Lingerie Sets', 'Nightwear', 'Accessories'],
  ethos: [
    'Factory-direct — every product manufactured in our 12,000 m² facility',
    'Quality-certified — OEKO-TEX & ISO 9001 compliant production lines',
    'B2B-focused — OEM/ODM, private label, and bulk wholesale partner',
  ],
  colors: { primary: '#003355', accent: '#0ea5e9' },
  cta: { text: 'Explore our factory', link: '/factory' },
  regions: [
    {
      locale: 'en',
      name: 'Global',
      flag: '🌐',
      keywords: ['lingerie manufacturer', 'OEM ODM', 'lingerie factory'],
      sitemapPriority: 1.0,
    },
    {
      locale: 'fr',
      name: 'France',
      flag: '🇫🇷',
      keywords: ['fabricant de lingerie', 'OEM', 'lingerie'],
      sitemapPriority: 0.7,
    },
    {
      locale: 'es',
      name: 'Spain',
      flag: '🇪🇸',
      keywords: ['fabricante de lencería', 'OEM', 'lencería'],
      sitemapPriority: 0.7,
    },
  ],
  brandStory:
    'Founded in 2012 in Qingdao, China, badq began as a specialized lace workshop serving local boutique brands. Over a decade of refinement, we grew into a 12,000 m² facility producing premium lingerie and intimate apparel for 40+ countries. Our design studio drives innovation in lace construction and stretch fabric formulation — bridging the gap between custom OEM manufacturing and boutique-grade quality.',
  milestones: [
    {
      year: 2012,
      event: 'Founded',
      description: 'Workshop established in Qingdao focusing on intimate apparel and custom tailoring.',
    },
    {
      year: 2015,
      event: 'First Export',
      description: 'Initial export orders to Japan and Korea. OEKO-TEX certification achieved for core product lines.',
    },
    {
      year: 2018,
      event: 'Factory Expansion',
      description: 'Relocated to 12,000 m² facility. Added embroidery line and lace trim production capacity.',
    },
    {
      year: 2020,
      event: 'Design Center',
      description:
        'Opened dedicated design center with fabric testing lab and pattern-making studio.',
    },
    { year: 2022, event: 'OEKO-TEX Certification', description: 'OEKO-TEX Standard 100 certification achieved. Expanded to 14 designers and 200+ workers.' },
    {
      year: 2024,
      event: 'Global Reach',
      description:
        'Supplying 40+ countries. OEM/ODM partnerships with brands across Europe, Americas, and Asia-Pacific.',
    },
    {
      year: 2025,
      event: 'Design Powerhouse',
      description:
        'Launched full-service design and innovation studio for custom ODM projects, from concept to production.',
    },
  ],
  trustSignals: [
    {
      icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
      title: 'OEKO-TEX Standard 100',
      description: 'All fabrics are tested and certified free from harmful substances. Certification covers lingerie sets and garter belt sets.',
    },
    {
      icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
      title: 'ISO 9001',
      description: 'Quality management system certified. Covers design, production, and after-sales service.',
    },
    {
      icon: 'M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z',
      title: 'REACH Compliant',
      description: 'All materials and dyes comply with EU REACH chemical safety regulations.',
    },
    {
      icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
      title: 'BSCI Compliant',
      description: 'Factory audited for social compliance, fair labor conditions, and supply chain responsibility.',
    },
    {
      icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
      title: '40+ Countries Served',
      description:
        'Active exports to Europe, Asia-Pacific, Americas, Middle East, and Africa with established logistics.',
    },
  ],
  productOntology: [
    {
      category: 'Sexy Lingerie Sets',
      description: 'Seductive lingerie sets crafted from delicate lace and silk for every occasion.',
      items: ['Bra & Panty Sets', 'Babydolls & Chemises', 'Bodysuits', 'Strappy Sets', 'Boudoir Sets'],
    },
    {
      category: 'Nightwear & Loungewear',
      description: 'Comfortable silk nightdresses, satin nightshirts, and loungewear sets.',
      items: ['Silk Nightdresses', 'Satin Nightshirts', 'Loungewear Sets', 'Slip Dresses'],
    },
    {
      category: 'Stockings & Accessories',
      description: 'Lace stockings, garter belts, and styling accessories.',
      items: ['Garter Belts', 'Lace Stockings', 'Fishnet Bodystockings', 'Style Accessories'],
    },
    {
      category: 'Care & Accessories',
      description: 'Lingerie care kits, storage solutions, and gift packaging.',
      items: ['Care Kits', 'Storage Bags', 'Washing Essentials', 'Gift Packaging'],
    },
  ],
};

const CTA_RULES: Array<{
  match: (slug: string) => boolean;
  cta: { text: string; link: string; reason: string };
  products: string[];
  keywords: string[];
}> = [
  {
    match: (s) =>
      ['beginner-guide', 'how-to-choose-lingerie', 'how-to-choose-your-lingerie'].some((k) => s.includes(k)),
    cta: {
      text: 'Find your first lingerie',
      link: '/products/black-luxury-underwear-set',
      reason: 'Beginner content — entry-level product',
    },
    products: ['black-luxury-underwear-set', 'mini-lace-bra-panty-set', 'classic-lace-garter-belt'],
    keywords: ['beginner', 'entry-level', 'starter', 'lingerie'],
  },
  {
    match: (s) => ['lingerie-comparison', 'lingerie-size-guide', 'lingerie-fit-guide'].some((k) => s.includes(k)),
    cta: { text: 'Compare lingerie sets', link: '/products', reason: 'Comparison — product discovery' },
    products: ['black-luxury-underwear-set', 'sky-pulse-blue-lace-set'],
    keywords: ['lingerie comparison', 'size guide', 'fit guide'],
  },
  {
    match: (s) =>
      ['lingerie-care-guide', 'fabric-care-tips', 'lingerie-washing-guide'].some((k) => s.includes(k)),
    cta: {
      text: 'View care accessories',
      link: '/products/lingerie-care-kit',
      reason: 'Care content — care product',
    },
    products: ['lingerie-care-kit', 'garter-belt-stockings-pro-set'],
    keywords: ['fabric care', 'lingerie care', 'care kit'],
  },
  {
    match: (s) => ['why-badq', 'manufacturing-process', 'factory-tour', 'quality-control'].some((k) => s.includes(k)),
    cta: { text: 'Visit our factory', link: '/factory', reason: 'Brand content — manufacturing hub' },
    products: ['black-luxury-underwear-set', 'garter-belt-stockings-pro-set'],
    keywords: ['badq', 'manufacturer', 'factory', 'OEM'],
  },
];

export function getBrandEntry(slug: string, region = 'en'): BrandPageEntry | null {
  const record = contentV2Records.find((c) => c.slug === slug);
  if (!record) return null;

  for (const rule of CTA_RULES) {
    if (rule.match(slug)) {
      return {
        slug,
        title: record.title || slug,
        region,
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
        geoEnabled: true,
      };
    }
  }

  return {
    slug,
    title: record.title || slug,
    region,
    category: 'guide',
    cta: { text: 'Browse products', link: '/products', reason: 'Generic fallback CTA' },
    productSlugs: ['black-luxury-underwear-set'],
    brandKeywords: ['intimate apparel', 'silk gear'],
    geoEnabled: true,
  };
}

export function getConversion(slug: string): { entry: BrandPageEntry; products: typeof products } | null {
  const entry = getBrandEntry(slug);
  if (!entry) return null;
  return { entry, products: products.filter((p) => entry.productSlugs.includes(p.id)) };
}

export function getAllBrandPages(): BrandPageEntry[] {
  return contentV2Records
    .filter((c) => c.type === 'guide' || c.type === 'comparison')
    .map((c) => getBrandEntry(c.slug))
    .filter((e): e is BrandPageEntry => e !== null);
}

export function getEngines(): EngineStatus[] {
  const pages = getAllBrandPages();
  return [
    {
      name: 'SEO Engine',
      description: 'Traffic entry via guide pages, how-tos, and comparisons across regions',
      active: true,
      pages: pages.filter((p) => p.category !== 'brand').length,
      color: 'sky',
    },
    {
      name: 'GEO Engine',
      description: 'AI-readable structured blocks (TLDR, Definition, Steps, FAQ) for ChatGPT, Perplexity, SGE',
      active: true,
      pages: pages.filter((p) => p.geoEnabled).length,
      color: 'purple',
    },
    {
      name: 'Brand Engine',
      description: 'Guide — product conversion, brand memory, return search, global identity',
      active: true,
      pages: pages.filter((p) => p.category === 'brand').length + 1,
      color: 'green',
    },
  ];
}
