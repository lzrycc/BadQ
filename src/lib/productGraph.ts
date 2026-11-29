export interface ProductGraphNode {
  type: string;
  bestFor: string[];
  avoid: string[];
  userLevel: string;
  intent: string;
  description: string;
}

export const productGraph: Record<string, ProductGraphNode> = {
  lingerie: {
    intent: 'comfort + confidence',
    bestFor: ['everyday wear', 'date nights', 'special occasions'],
    avoid: ['swimming', 'heavy workouts', 'harsh machine washing'],
    userLevel: 'beginner-intermediate',
    type: 'comfort + style',
    description:
      'Sexy lingerie sets designed for confidence, comfort, and effortless elegance. Ideal for everyday wear, romantic evenings, and special moments.',
  },
  ACCESSORY: {
    intent: 'styling support',
    bestFor: ['all outfits'],
    avoid: [],
    userLevel: 'all',
    type: 'accessory',
    description: 'Garter belts, stockings, care kits, and accessories for styling, layering, and lingerie maintenance.',
  },
};
