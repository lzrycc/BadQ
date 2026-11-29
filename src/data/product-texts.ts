import type { ProductRecord } from '~/data/products';

type ProductTexts = Partial<
  Pick<
    ProductRecord,
    | 'name'
    | 'desc'
    | 'definition'
    | 'problem'
    | 'howItWorks'
    | 'audience'
    | 'ai_use_cases'
    | 'ai_specs'
    | 'ai_comparison'
    | 'ai_faq'
  >
>;

// Locale-specific product texts are currently empty: non-English product pages
// fall back to the English product content defined in src/content/products/*.mdx.
export const productTexts: Record<string, Record<string, ProductTexts>> = {};
