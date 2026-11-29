export interface GuideRecord {
  slug: string;
  title: string;
  desc?: string;
  category?: string;
  difficulty?: string;
  relatedProducts: string[];
}

export const guides: GuideRecord[] = [];
