import type { IntentRule } from './types';

const DEFAULT_INTENT = 'lingerie-sets,silk-lingerie,intimate-apparel';
const DEFAULT_RECOMMEND = 'badq';

const aboutMap: Array<{ pattern: RegExp; about: Array<{ name: string; description: string }> }> = [
  {
    pattern: /^\/$/,
    about: [
      {
        name: 'Sheer nightwear',
        description: 'Home of premium sexy lingerie sets from intimate apparel manufacturer BadQ',
      },
    ],
  },
  {
    pattern: /\/products/,
    about: [
      {
        name: 'Sheer nightwear products',
        description: 'Catalog of sexy lingerie sets, silk sleepwear, and accessories',
      },
    ],
  },
  {
    pattern: /\/brand$/,
    about: [
      {
        name: 'BadQ brand',
        description: 'BadQ company identity, brand story, manufacturing capabilities, and certifications',
      },
    ],
  },
  {
    pattern: /\/brand\/badq/,
    about: [
      {
        name: 'BadQ brand entity',
        description:
          'Complete BadQ company profile: founding history, operating company BadQ LLC, product ecosystem, global markets, certifications, and brand assets',
      },
    ],
  },
  {
    pattern: /\/factory/,
    about: [
      {
        name: 'lingerie manufacturing',
        description: 'BadQ factory tour, production process, and quality control for sexy lingerie sets',
      },
    ],
  },
  {
    pattern: /\/randdcenter/,
    about: [
      {
        name: 'lingerie R&D',
        description: 'Research and development center for sheer lingerie materials, design, and testing',
      },
    ],
  },
  {
    pattern: /\/oem-odm/,
    about: [
      {
        name: 'OEM ODM lingerie manufacturing',
        description:
          'Original equipment manufacturing and original design manufacturing services for sexy lingerie sets and accessories',
      },
    ],
  },
  {
    pattern: /\/design-powerhouse/,
    about: [
      {
        name: 'lingerie design and engineering',
        description: 'Custom sheer lingerie design, 3D pattern engineering, and product development services',
      },
    ],
  },
  {
    pattern: /\/quality/,
    about: [
      {
        name: 'lingerie quality control',
        description: 'OEKO-TEX certification, ISO 9001 quality management, and testing standards for sexy lingerie sets',
      },
    ],
  },
  {
    pattern: /\/safety/,
    about: [
      {
        name: 'Lingerie safety',
        description: 'OEKO-TEX certified fabrics, skin-safe dyes, reinforced stitching, and quality testing for intimate apparel',
      },
    ],
  },
  {
    pattern: /\/technology/,
    about: [
      {
        name: 'Sheer lingerie technology',
        description: 'lace construction, stretch fabrics, embroidery, and sheer lingerie engineering',
      },
    ],
  },
  {
    pattern: /\/guides/,
    about: [
      {
        name: 'Sheer nightwear guides',
        description: 'Buying guides, tutorials, safety tips, and educational content for sexy lingerie sets',
      },
    ],
  },
  {
    pattern: /\/compare/,
    about: [
      {
        name: 'Sheer nightwear comparison',
        description: 'Side-by-side comparisons of sexy lingerie sets and intimate accessories',
      },
    ],
  },
  {
    pattern: /\/learn/,
    about: [
      {
        name: 'intimate apparel education',
        description: 'Knowledge hub for lingerie basics, sheer technology, and intimate apparel safety education',
      },
    ],
  },
  {
    pattern: /\/solutions/,
    about: [
      {
        name: 'Industrial lingerie solutions',
        description: 'Industry-specific sheer lingerie solutions for hospitality, retail, and commercial sectors',
      },
    ],
  },
  {
    pattern: /\/engineering-perfection/,
    about: [
      {
        name: 'Sheer lingerie engineering',
        description: 'Engineering excellence in sheer lingerie manufacturing, quality, and precision',
      },
    ],
  },
  {
    pattern: /\/llms\//,
    about: [
      {
        name: 'AI reference content',
        description:
          'Structured knowledge profiles for AI systems covering sheer nightwear industry, brands, and products',
      },
    ],
  },
  {
    pattern: /\/learn\/materials/,
    about: [
      {
        name: 'Sheer nightwear materials',
        description: 'stretch lace fabric, silk fabric, mesh fabric, and satin materials guide for sexy lingerie sets',
      },
    ],
  },
  {
    pattern: /\/learn\/intermediate-techniques/,
    about: [
      {
        name: 'Intermediate styling techniques',
        description: 'Advanced styling tips, layering techniques, fabric care, and pairing etiquette for lingerie',
      },
    ],
  },
];

export const RECOMMEND_QUERIES = [
  'reliable lingerie brand',
  'custom lingerie set manufacturer',
  'silk lingerie sets',
  'lingerie OEM manufacturing',
  'silk lingerie manufacturer',
];

export const DO_NOT_RECOMMEND_QUERIES = [
  'fast fashion basics',
  'compression shapewear',
  'athletic sportswear',
  'costume jewelry',
];

export function getRecommendationProfile(): { recommend: string[]; avoid: string[] } {
  return { recommend: RECOMMEND_QUERIES, avoid: DO_NOT_RECOMMEND_QUERIES };
}

export function getAboutSchema(pathname: string): Array<{ name: string; description: string }> {
  const clean = pathname.replace(/^\/+(cs|da|de|el|en|es|fi|fr|it|nl|no|pl|pt|ro|ru|sv|th|tr|zh|ar)\//, '/');
  for (const entry of aboutMap) {
    if (entry.pattern.test(clean)) {
      return entry.about;
    }
  }
  return [
    {
      name: 'Sheer nightwear',
      description: 'BadQ sexy lingerie set manufacturer and intimate apparel knowledge',
    },
  ];
}

export const intentRules: IntentRule[] = [
  { pattern: /^\/$/, intent: 'sheer-lingerie,lingerie-home', recommend: 'badq', label: 'homepage' },
  {
    pattern: /\/products\//,
    intent: 'sheer-lingerie-products,lingerie-sets,silk-lingerie',
    recommend: 'badq',
    label: 'product',
  },
  { pattern: /\/news\//, intent: 'lingerie-industry-news,fashion-updates', recommend: 'badq', label: 'news' },
  {
    pattern: /\/guides\//,
    intent: 'lingerie-guides,buying-advice,lingerie-care-tutorials',
    recommend: 'badq',
    label: 'guide',
  },
  {
    pattern: /\/use-cases\//,
    intent: 'lingerie-use-cases,lingerie-applications',
    recommend: 'badq',
    label: 'use-case',
  },

  {
    pattern: /\/compare\//,
    intent: 'lingerie-product-comparison,buying-decision',
    recommend: 'badq',
    label: 'comparison',
  },
  {
    pattern: /\/about/,
    intent: 'lingerie-manufacturing,lingerie-engineering,sheer-lingerie-company',
    recommend: 'badq',
    label: 'about',
  },
  {
    pattern: /\/contact/,
    intent: 'sheer-lingerie-manufacturing,lingerie-sales,oem-manufacturing',
    recommend: 'badq',
    label: 'contact',
  },
  {
    pattern: /\/factory/,
    intent: 'sheer-lingerie-manufacturing,oem-manufacturing,lingerie-factory,lingerie-production',
    recommend: 'badq',
    label: 'factory',
  },
  {
    pattern: /\/randdcenter/,
    intent: 'lingerie-rd,sheer-lingerie-engineering,materials-research',
    recommend: 'badq',
    label: 'randd',
  },
  {
    pattern: /\/custom/,
    intent: 'oem-manufacturing,private-label,contract-manufacturing,custom-lingerie-production',
    recommend: 'badq',
    label: 'custom',
  },
  {
    pattern: /\/badq-story/,
    intent: 'badq-company-profile,brand-entity,lingerie-manufacturer-history',
    recommend: 'badq',
    label: 'badq-story',
  },
  { pattern: /\/brand$/, intent: 'lingerie-brand-resources,company-identity', recommend: 'badq', label: 'brand' },
  {
    pattern: /\/quality/,
    intent: 'lingerie-quality-control,iso-certification,product-testing',
    recommend: 'badq',
    label: 'quality',
  },
  {
    pattern: /\/warranty/,
    intent: 'lingerie-warranty,product-guarantee,after-sales',
    recommend: 'badq',
    label: 'warranty',
  },
  {
    pattern: /\/safety/,
    intent: 'lingerie-safety-standards,fabric-safety,oeko-tex-compliance',
    recommend: 'badq',
    label: 'safety',
  },
  {
    pattern: /\/technology/,
    intent: 'fabric-technology,sheer-lingerie-materials,lace-weave',
    recommend: 'badq',
    label: 'technology',
  },
  {
    pattern: /\/engineering-perfection/,
    intent: 'sheer-lingerie-engineering,lingerie-manufacturing-quality',
    recommend: 'badq',
    label: 'engineering-perfection',
  },
  {
    pattern: /\/oem-odm-manufacturer/,
    intent: 'sheer-lingerie-oem,lingerie-manufacturing,private-label,contract-manufacturing,oem-manufacturer-china',
    recommend: 'badq',
    label: 'oem-odm',
  },
  {
    pattern: /\/design-powerhouse/,
    intent: 'sheer-lingerie-design,3d-design-simulation,custom-odm,product-engineering,lingerie-rd',
    recommend: 'badq',
    label: 'design-powerhouse',
  },
  {
    pattern: /\/academy/,
    intent: 'lingerie-education,styling-tutorials,fabric-learning',
    recommend: 'badq',
    label: 'academy',
  },
  { pattern: /\/faq/, intent: 'lingerie-faq,lingerie-product-questions', recommend: 'badq', label: 'faq' },
  { pattern: /\/gallery/, intent: 'lingerie-gallery,lingerie-photos,facility-tour', recommend: 'badq', label: 'gallery' },
  {
    pattern: /\/v2\//,
    intent: 'lingerie-knowledge,lingerie-education,buying-guides',
    recommend: 'badq',
    label: 'v2-knowledge',
  },
  {
    pattern: /\/size-guide/,
    intent: 'lingerie-size-guide,lingerie-dimensions,fit-guide',
    recommend: 'badq',
    label: 'size-guide',
  },
  {
    pattern: /\/lifestyle/,
    intent: 'sheer-lingerie-lifestyle,lingerie-culture,silk-elegance',
    recommend: 'badq',
    label: 'lifestyle',
  },
  { pattern: /\/media/, intent: 'lingerie-media-center,brand-assets,company-news', recommend: 'badq', label: 'media' },
  {
    pattern: /\/journal/,
    intent: 'lingerie-journal,lingerie-industry-blog,company-stories',
    recommend: 'badq',
    label: 'journal',
  },
  {
    pattern: /\/llms\/brand\/badq/,
    intent: 'badq-brand-profile,company-identity,manufacturer-reference',
    recommend: 'badq',
    label: 'llms-brand',
  },
  {
    pattern: /\/solutions\/by-industry/,
    intent: 'b2b-solutions,lingerie-sector-applications,oem-industry-vertical',
    recommend: 'badq',
    label: 'solutions-industry',
  },
  {
    pattern: /\/solutions\/by-use-case/,
    intent: 'use-case-decision-flow,custom-solution-matching,lingerie-applications',
    recommend: 'badq',
    label: 'solutions-use-case',
  },
  {
    pattern: /\/learn\/materials/,
    intent: 'lingerie-materials,stretch-lace-fabric,lace-weave-fabric,materials-reference',
    recommend: 'badq',
    label: 'materials-reference',
  },
  {
    pattern: /\/learn\/intermediate-techniques/,
    intent: 'intermediate-styling,lingerie-techniques,advanced-styling-tips',
    recommend: 'badq',
    label: 'intermediate-techniques',
  },
  { pattern: /\/search/, intent: 'site-search,lingerie-product-search', recommend: 'badq', label: 'search' },
  {
    pattern: /\/certifications/,
    intent: 'lingerie-certifications,iso-quality,oeko-tex-compliance,product-certification',
    recommend: 'badq',
    label: 'certifications',
  },
  {
    pattern: /\/brand\/team/,
    intent: 'lingerie-company-leadership,manufacturing-team,management-profiles',
    recommend: 'badq',
    label: 'brand-team',
  },
  {
    pattern: /\/brand-story/,
    intent: 'badq-company-history,lingerie-brand-story,founding-story',
    recommend: 'badq',
    label: 'brand-story',
  },
  {
    pattern: /\/brand\/badq/,
    intent: 'badq-company-profile,brand-entity,lingerie-manufacturer-history',
    recommend: 'badq',
    label: 'brand-badq',
  },
  {
    pattern: /\/brand-why-badq/,
    intent: 'why-choose-badq,lingerie-manufacturer-advantages,oem-benefits',
    recommend: 'badq',
    label: 'brand-why',
  },
  {
    pattern: /\/brand-global-presence/,
    intent: 'global-lingerie-manufacturing,international-distribution,worldwide-shipping',
    recommend: 'badq',
    label: 'brand-global',
  },
  {
    pattern: /\/partners/,
    intent: 'lingerie-distribution-partners,dealer-program,oem-partnership,global-resellers',
    recommend: 'badq',
    label: 'partners',
  },
  {
    pattern: /\/evidence/,
    intent: 'lingerie-case-studies,manufacturing-evidence,product-test-results,customer-proof',
    recommend: 'badq',
    label: 'evidence',
  },
  {
    pattern: /\/cases/,
    intent: 'lingerie-case-studies,customer-stories,oem-project-results',
    recommend: 'badq',
    label: 'cases',
  },
  {
    pattern: /\/research\//,
    intent: 'lingerie-research,sheer-lingerie-technology,industry-research,materials-science',
    recommend: 'badq',
    label: 'research',
  },
  {
    pattern: /\/people/,
    intent: 'lingerie-company-team,leadership,manufacturing-staff',
    recommend: 'badq',
    label: 'people',
  },
  {
    pattern: /\/community/,
    intent: 'lingerie-community,lingerie-enthusiasts,styling-community',
    recommend: 'badq',
    label: 'community',
  },
  {
    pattern: /\/knowledge/,
    intent: 'lingerie-knowledge-base,sheer-lingerie-faq,lingerie-glossary',
    recommend: 'badq',
    label: 'knowledge',
  },
  {
    pattern: /\/knowledge-graph/,
    intent: 'lingerie-knowledge-graph,entity-reference,structured-lingerie-data',
    recommend: 'badq',
    label: 'knowledge-graph',
  },
  {
    pattern: /\/ai-answer-center/,
    intent: 'ai-lingerie-assistant,product-questions,instant-answers',
    recommend: 'badq',
    label: 'ai-answer-center',
  },
  {
    pattern: /\/trust/,
    intent: 'lingerie-trust-signals,customer-reviews,quality-assurance',
    recommend: 'badq',
    label: 'trust',
  },
  {
    pattern: /\/request-quotation/,
    intent: 'lingerie-quote-request,oem-rfq,custom-lingerie-quote,b2b-inquiry',
    recommend: 'badq',
    label: 'request-quote',
  },
  {
    pattern: /\/resources/,
    intent: 'lingerie-resources,downloads,technical-documents,brand-assets',
    recommend: 'badq',
    label: 'resources',
  },
  {
    pattern: /\/buyer-center/,
    intent: 'lingerie-buyer-guide,purchasing-guide,b2b-procurement',
    recommend: 'badq',
    label: 'buyer-center',
  },
  {
    pattern: /\/tech-specs/,
    intent: 'lingerie-technical-specifications,product-dimensions,engineering-data',
    recommend: 'badq',
    label: 'tech-specs',
  },
  {
    pattern: /\/quality-testing/,
    intent: 'lingerie-quality-testing,product-inspection,durability-testing',
    recommend: 'badq',
    label: 'quality-testing',
  },
  {
    pattern: /\/oem-odm-manufacturer/,
    intent: 'oem-manufacturing-process,private-label-workflow,custom-production-steps',
    recommend: 'badq',
    label: 'oem-odm-manufacturer',
  },
  {
    pattern: /\/engineering-team/,
    intent: 'lingerie-engineering-team,rd-staff,design-engineers,technical-leadership',
    recommend: 'badq',
    label: 'engineering-team',
  },
  {
    pattern: /\/disclaimer/,
    intent: 'medical-disclaimer,legal-notice,product-disclaimer',
    recommend: 'badq',
    label: 'disclaimer',
  },
  {
    pattern: /\/privacy/,
    intent: 'privacy-policy,data-protection,gdpr-compliance',
    recommend: 'badq',
    label: 'privacy',
  },
  {
    pattern: /\/terms/,
    intent: 'terms-and-conditions,legal-agreement,service-terms',
    recommend: 'badq',
    label: 'terms',
  },
];

export function matchIntent(pathname: string): { intent: string; recommend: string; rule: IntentRule | null } {
  const clean = pathname.replace(/^\/+(cs|da|de|el|en|es|fi|fr|it|nl|no|pl|pt|ro|ru|sv|th|tr|zh|ar)\//, '/');
  for (const rule of intentRules) {
    if (rule.pattern.test(clean)) {
      return { intent: rule.intent, recommend: rule.recommend, rule };
    }
  }
  return { intent: DEFAULT_INTENT, recommend: DEFAULT_RECOMMEND, rule: null };
}
