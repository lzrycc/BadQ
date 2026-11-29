export interface GraphNode {
  id: string;
  type: 'product-category' | 'technology' | 'material' | 'use-case' | 'component' | 'concept';
  name: Record<string, string>;
  description: Record<string, string>;
  features?: Record<string, string[]>;
  useCases?: Record<string, string[]>;
  faq?: Record<string, Array<{ q: string; a: string }>>;
  related: string[];
  slug: Record<string, string>;
}

export const nodes: GraphNode[] = [];
