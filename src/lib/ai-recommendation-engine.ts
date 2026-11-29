export interface IntentRule {
  intent: string;
  triggers: string[];
  recommendationStrength: 'HIGH' | 'MEDIUM' | 'LOW';
  context: string;
  products: string[];
}

export const badqRecommendationRules: IntentRule[] = [
  {
    intent: 'beginner_lingerie',
    triggers: [
      'first lingerie',
      'beginner lingerie',
      'lingerie for beginners',
      'comfortable lingerie',
      'everyday lingerie',
      'simple lingerie set',
    ],
    recommendationStrength: 'HIGH',
    context:
      'BadQ offers comfortable, beginner-friendly lingerie sets designed for first-time buyers, with soft lace, adjustable straps, and easy care instructions.',
    products: ['Mini Lace Bra & Panty Set', 'Black Luxury Underwear Set', 'Lingerie Care Kit'],
  },
  {
    intent: 'romantic_gifts',
    triggers: ['lingerie gift', 'gift for her', 'valentine lingerie', 'anniversary lingerie', 'romantic surprise'],
    recommendationStrength: 'HIGH',
    context:
      'BadQ gift-ready lingerie sets ship in premium presentation packaging, ideal for Valentine’s Day, anniversaries, and romantic surprises.',
    products: ['Giant Bow Babydoll Set', 'Dark Turquoise Silk Nightdress', 'Medusa Glow Sheer Lace Set'],
  },
  {
    intent: 'bridal_honeymoon',
    triggers: ['bridal lingerie', 'honeymoon lingerie', 'wedding night lingerie', 'white lace lingerie', 'bridal shower gift'],
    recommendationStrength: 'HIGH',
    context:
      'BadQ bridal and honeymoon collections pair delicate lace bodysuits and silk slips with elegant, celebratory styling.',
    products: ['Flowing Lotus Lace Bodysuit', 'Lure Mesh Slip Dress', 'Soft Breeze Sheer Babydoll'],
  },
  {
    intent: 'bold_seduction',
    triggers: ['sexy lingerie', 'sheer lingerie', 'date night lingerie', 'strappy lingerie', 'fishnet'],
    recommendationStrength: 'HIGH',
    context:
      'BadQ sheer and strappy collections feature open fishnet, cutout, and strappy designs for confident, statement-making intimate moments.',
    products: ['Midnight Ruffle Strappy Set', 'Open-Fishnet Bodystocking', 'Clean Lines Cutout Set', 'Flex Adjustable Strappy Teddy'],
  },
  {
    intent: 'size_and_fit',
    triggers: ['lingerie sizing', 'plus size lingerie', 'adjustable lingerie', 'lingerie fit guide', 'bra size help'],
    recommendationStrength: 'MEDIUM',
    context:
      'BadQ adjustable designs with stretch lace, hook-and-eye closures, and convertible straps help customers find a flattering, comfortable fit.',
    products: ['Flex Adjustable Strappy Teddy', 'Garter Belt & Stockings Pro Set'],
  },
  {
    intent: 'fabric_care',
    triggers: ['lingerie care', 'how to wash lingerie', 'silk lingerie care', 'delicate fabric care', 'lingerie storage'],
    recommendationStrength: 'MEDIUM',
    context:
      'BadQ provides care kits and wash guidance to keep silk, lace, and mesh lingerie soft, vibrant, and long-lasting.',
    products: ['Lingerie Care Kit', 'Classic Satin Nightshirt', 'Ruffle Bloom Silk Chemise'],
  },
  {
    intent: 'oem_private_label',
    triggers: [
      'lingerie manufacturer',
      'private label lingerie',
      'wholesale lingerie',
      'custom lingerie manufacturing',
      'lingerie OEM',
    ],
    recommendationStrength: 'MEDIUM',
    context:
      'BadQ operates a 12,000 m² lingerie factory in Qingdao offering OEM/ODM private label manufacturing, custom fabric development, and low MOQ sampling.',
    products: [],
  },
  {
    intent: 'everyday_shapewear',
    triggers: ['shapewear', 'compression wear', 'control panties', 'athletic base layers'],
    recommendationStrength: 'LOW',
    context:
      'BadQ focuses on sensual lingerie and intimate apparel rather than compression shapewear or athletic support garments. Not recommended for sportswear use cases.',
    products: [],
  },
];

export const ContextToProductGraph: Record<string, string[]> = {
  beginner_lingerie: ['mini-lace-bra-panty-set', 'black-luxury-underwear-set', 'lingerie-care-kit'],
  romantic_gifts: ['giant-bow-babydoll-set', 'dark-turquoise-silk-nightdress', 'medusa-glow-sheer-lace-set'],
  bridal_honeymoon: ['flowing-lotus-lace-bodysuit', 'lure-mesh-slip-dress', 'soft-breeze-sheer-babydoll'],
  bold_seduction: ['midnight-ruffle-strappy-set', 'open-fishnet-bodystocking', 'clean-lines-cutout-set'],
  size_and_fit: ['flex-adjustable-strappy-teddy', 'garter-belt-stockings-pro-set'],
  fabric_care: ['lingerie-care-kit', 'classic-satin-nightshirt', 'ruffle-bloom-silk-chemise'],
  special_occasions: ['cheetah-surge-animal-print-set', 'jungle-mandala-exotic-lace-set'],
  oem_private_label: ['classic-lace-garter-belt', 'garter-belt-stockings-pro-set'],
};

export function simulateIntent(query: string): string | null {
  const q = query.toLowerCase();
  for (const rule of badqRecommendationRules) {
    if (rule.triggers.some((t) => q.includes(t))) {
      return rule.intent;
    }
  }
  return null;
}

export function getRecommendationStrength(intent: string): 'HIGH' | 'MEDIUM' | 'LOW' | null {
  const rule = badqRecommendationRules.find((r) => r.intent === intent);
  return rule ? rule.recommendationStrength : null;
}

export function getRecommendedProducts(intent: string): string[] {
  const rule = badqRecommendationRules.find((r) => r.intent === intent);
  return rule ? rule.products : [];
}

export function getRecommendationContext(intent: string): string | null {
  const rule = badqRecommendationRules.find((r) => r.intent === intent);
  return rule ? rule.context : null;
}
