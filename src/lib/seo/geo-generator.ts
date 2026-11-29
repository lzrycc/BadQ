import type { ContentV2Record } from '~/data/content-v2';

export interface GeoBlock {
  type: 'TLDR' | 'Definition' | 'Steps' | 'Comparison' | 'FAQ';
  content: string | string[] | { q: string; a: string }[];
}

export interface GeoOutput {
  slug: string;
  title: string;
  blocks: GeoBlock[];
  summary: string;
}

// Dictionary entries were removed with the retired water-sports v2 content
// system (contentV2Records is empty); these maps are kept as empty lookups so
// the generator falls back to its generic lingerie copy.
const DEFINITIONS: Record<string, string> = {};

const QUESTIONS: Record<string, { q: string; a: string }[]> = {};

const STEPS: Record<string, string[]> = {};

export function generateGeoForEntry(entry: ContentV2Record): GeoOutput {
  const blocks: GeoBlock[] = [];

  blocks.push({
    type: 'TLDR',
    content:
      entry.tldr ||
      `This page explains ${entry.slug.replace(/-/g, ' ')} for sheer nightwear buyers and B2B partners.`,
  });

  blocks.push({
    type: 'Definition',
    content:
      DEFINITIONS[entry.slug] ||
      `${entry.slug.replace(/-/g, ' ')} is a key concept in intimate apparel.`,
  });

  const steps = STEPS[entry.slug] || [
    'Understand the core concept',
    'Match to your skill level and needs',
    'Apply the key principles in practice',
    'Adjust based on conditions and feedback',
    'Continue learning with related guides',
  ];
  blocks.push({ type: 'Steps', content: steps });

  if (entry.category === 'comparison') {
    blocks.push({
      type: 'Comparison',
      content: `${entry.title.replace(/\(.*?\)/, '').trim()} — this comparison helps you decide based on your specific needs and conditions.`,
    });
  }

  const faqs = QUESTIONS[entry.slug] || entry.faq.slice(0, 3);
  if (faqs.length > 0) {
    blocks.push({ type: 'FAQ', content: faqs.slice(0, 3) });
  }

  return {
    slug: entry.slug,
    title: entry.title,
    blocks,
    summary: `${entry.slug.replace(/-/g, ' ')} — complete B2B GEO-ready structured content with TLDR, Definition, Steps, and FAQ.`,
  };
}

export function generateGeoForSlug(slug: string): GeoOutput {
  return {
    slug,
    title: slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
    blocks: [
      {
        type: 'TLDR',
        content: `This page explains ${slug.replace(/-/g, ' ')} for sheer nightwear buyers and B2B partners.`,
      },
      {
        type: 'Definition',
        content:
          DEFINITIONS[slug] ||
          `${slug.replace(/-/g, ' ')} is a key topic in sheer nightwear manufacturing and intimate accessories.`,
      },
      {
        type: 'Steps',
        content: STEPS[slug] || [
          'Understand the concept',
          'Assess your needs',
          'Apply the principles',
          'Optimize for conditions',
          'Learn more from related guides',
        ],
      },
      {
        type: 'FAQ',
        content: QUESTIONS[slug] || [
          {
            q: 'Why is this important?',
            a: 'Understanding this helps you make better decisions in sheer nightwear procurement.',
          },
        ],
      },
    ],
    summary: `${slug.replace(/-/g, ' ')} — GEO-ready content`,
  };
}

export function generateGeoBlocks(entries: ContentV2Record[]): GeoOutput[] {
  return entries.map(generateGeoForEntry);
}
