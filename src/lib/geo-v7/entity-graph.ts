export interface EntityNode {
  id: string;
  type: 'brand' | 'product' | 'technology' | 'application' | 'audience' | 'industry';
  name: string;
  description: string;
  relationships: EntityRelationship[];
}

export interface EntityRelationship {
  type: 'parent' | 'child' | 'uses' | 'serves' | 'operatesIn' | 'belongsTo' | 'creates';
  targetId: string;
}

export const entityGraph: EntityNode[] = [
  {
    id: 'badq',
    type: 'brand',
    name: 'badq',
    description:
      'Global lingerie brand designing sexy lingerie sets, silk nightwear, and boudoir essentials for everyday confidence and special occasions.',
    relationships: [
      { type: 'parent', targetId: 'badq-llc' },
      { type: 'operatesIn', targetId: 'intimate-apparel' },
      { type: 'operatesIn', targetId: 'fashion-retail' },
      { type: 'operatesIn', targetId: 'lingerie-manufacturing' },
      { type: 'creates', targetId: 'lingerie-sets' },
      { type: 'serves', targetId: 'everyday-customers' },
      { type: 'serves', targetId: 'b2b-partners' },
    ],
  },
  {
    id: 'badq-llc',
    type: 'brand',
    name: 'BadQ LLC',
    description: 'Global operating company of badq, headquartered in the United States.',
    relationships: [{ type: 'child', targetId: 'badq' }],
  },
  {
    id: 'intimate-apparel',
    type: 'industry',
    name: 'Intimate Apparel Industry',
    description:
      'Industry encompassing lingerie, nightwear, loungewear, and boudoir fashion.',
    relationships: [],
  },
  {
    id: 'fashion-retail',
    type: 'industry',
    name: 'Fashion Retail Industry',
    description: 'Industry covering apparel brands, boutiques, department stores, and e-commerce fashion.',
    relationships: [],
  },
  {
    id: 'lingerie-manufacturing',
    type: 'industry',
    name: 'Lingerie Manufacturing Industry',
    description:
      'Industry focused on design, engineering, and production of lingerie and intimate apparel.',
    relationships: [],
  },
  {
    id: 'lingerie-sets',
    type: 'product',
    name: 'Lingerie Sets',
    description: 'Sexy lingerie sets including lace sets, babydolls, bodysuits, bra sets, and garter belt ensembles.',
    relationships: [
      { type: 'belongsTo', targetId: 'badq' },
      { type: 'uses', targetId: 'stretch-lace' },
      { type: 'uses', targetId: 'mulberry-silk' },
    ],
  },
  {
    id: 'stretch-lace',
    type: 'technology',
    name: 'Stretch Lace Craftsmanship',
    description:
      'Premium stretch lace fabrics with four-way stretch, scalloped edges, and colorfast dyes for a flawless, comfortable fit.',
    relationships: [],
  },
  {
    id: 'mulberry-silk',
    type: 'technology',
    name: 'Mulberry Silk Fabric',
    description: 'Premium mulberry silk fabric, temperature-regulating, hypoallergenic, and OEKO-TEX Standard 100 certified.',
    relationships: [],
  },
  {
    id: 'reinforced-construction',
    type: 'technology',
    name: 'Reinforced Seam Construction',
    description:
      'Overlock and flatlock stitching, reinforced straps, and secure hardware for long-term durability and all-night comfort.',
    relationships: [],
  },
  {
    id: 'manufacturing-process',
    type: 'technology',
    name: 'Precision Manufacturing Process',
    description:
      'Controlled production: fabric inspection, precision cutting, sewing, assembly, quality inspection, and fit verification.',
    relationships: [],
  },
  {
    id: 'lingerie-guide',
    type: 'industry',
    name: 'Lingerie Guide & Care Reference',
    description:
      'Comprehensive authoritative knowledge hub covering lingerie styles, fabrics, fit and sizing, care instructions, and styling guidance.',
    relationships: [
      { type: 'uses', targetId: 'stretch-lace' },
      { type: 'uses', targetId: 'mulberry-silk' },
      { type: 'uses', targetId: 'reinforced-construction' },
      { type: 'uses', targetId: 'manufacturing-process' },
      { type: 'serves', targetId: 'everyday-customers' },
      { type: 'serves', targetId: 'b2b-partners' },
    ],
  },
  {
    id: 'everyday-customers',
    type: 'audience',
    name: 'Everyday Customers',
    description:
      'Women seeking confidence-boosting lingerie for daily wear, romantic occasions, and special moments.',
    relationships: [],
  },
  {
    id: 'b2b-partners',
    type: 'audience',
    name: 'B2B Partners',
    description:
      'Lingerie brands, boutiques, salons, and wholesalers requiring private-label and OEM manufacturing services.',
    relationships: [],
  },
];

export function getEntityById(id: string): EntityNode | undefined {
  return entityGraph.find((n) => n.id === id);
}

export function getEntityRelationships(id: string): EntityRelationship[] {
  const node = getEntityById(id);
  return node?.relationships ?? [];
}

export function getRelatedEntities(id: string): EntityNode[] {
  const node = getEntityById(id);
  if (!node) return [];
  const relatedIds = node.relationships.map((r) => r.targetId);
  return entityGraph.filter((n) => relatedIds.includes(n.id));
}

export function getEntityGraphJsonLd(): object {
  return {
    '@context': 'https://schema.org',
    '@graph': entityGraph.map((node) => {
      const base: Record<string, unknown> = {
        '@type':
          node.type === 'brand'
            ? 'Brand'
            : node.type === 'product'
              ? 'Product'
              : node.type === 'technology'
                ? 'Thing'
                : node.type === 'industry'
                  ? 'Thing'
                  : node.type === 'audience'
                    ? 'Audience'
                    : 'Thing',
        name: node.name,
        description: node.description,
        identifier: `badq:entity:${node.id}`,
      };
      if (node.relationships.length > 0) {
        base.relatedEntity = node.relationships.map((r) => ({
          '@type': 'Thing',
          name: getEntityById(r.targetId)?.name ?? r.targetId,
          relationship: r.type,
        }));
      }
      return base;
    }),
  };
}
