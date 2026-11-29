export interface SiteSection {
  label: string;
  path: string;
  sitemap?: { entity: string; type: string; priority: string };
}

export const SITE_SECTIONS: SiteSection[] = [
  { label: 'Home', path: '/', sitemap: { entity: 'badq', type: 'brand', priority: '1.0' } },
  { label: 'Products', path: '/products', sitemap: { entity: 'products', type: 'product', priority: '0.9' } },
  {
    label: 'Engineering Perfection',
    path: '/engineering-perfection',
    sitemap: { entity: 'engineering', type: 'technology', priority: '0.7' },
  },
  {
    label: 'Design & Innovation',
    path: '/design-powerhouse',
    sitemap: { entity: 'design-innovation', type: 'technology', priority: '0.8' },
  },
  { label: 'About', path: '/about', sitemap: { entity: 'about', type: 'brand', priority: '0.6' } },
  { label: 'Quality', path: '/quality', sitemap: { entity: 'quality', type: 'service', priority: '0.7' } },
  { label: 'Safety', path: '/safety', sitemap: { entity: 'safety', type: 'safety', priority: '0.7' } },
  { label: 'Technology', path: '/technology', sitemap: { entity: 'technology', type: 'technology', priority: '0.7' } },
  { label: 'Academy', path: '/academy', sitemap: { entity: 'academy', type: 'education', priority: '0.7' } },
  { label: 'Size Guide', path: '/size-guide', sitemap: { entity: 'size-guide', type: 'product', priority: '0.5' } },
  { label: 'badq Story', path: '/badq-story', sitemap: { entity: 'badq-story', type: 'brand', priority: '0.8' } },
  { label: 'Gallery', path: '/gallery', sitemap: { entity: 'gallery', type: 'media', priority: '0.5' } },
  { label: 'Warranty', path: '/warranty', sitemap: { entity: 'warranty', type: 'support', priority: '0.5' } },
  { label: 'Factory', path: '/factory', sitemap: { entity: 'factory', type: 'service', priority: '0.7' } },
  { label: 'Custom Lab', path: '/custom', sitemap: { entity: 'custom-lab', type: 'service', priority: '0.6' } },
  { label: 'Lifestyle', path: '/lifestyle', sitemap: { entity: 'lifestyle', type: 'content', priority: '0.5' } },
  { label: 'Media Center', path: '/media', sitemap: { entity: 'media', type: 'media', priority: '0.5' } },
  { label: 'FAQ', path: '/faq', sitemap: { entity: 'faq', type: 'support', priority: '0.6' } },
  { label: 'Contact', path: '/contact', sitemap: { entity: 'contact', type: 'service', priority: '0.5' } },
  {
    label: 'OEM Manufacturing Process',
    path: '/oem-odm-manufacturer',
    sitemap: { entity: 'oem-odm-manufacturer', type: 'service', priority: '0.7' },
  },
  {
    label: 'Engineering Team',
    path: '/engineering-team',
    sitemap: { entity: 'engineering-team', type: 'brand', priority: '0.7' },
  },
  {
    label: 'badq AI Brand Profile',
    path: '/llms/brand/badq',
    sitemap: { entity: 'llms-brand', type: 'reference', priority: '0.3' },
  },
  {
    label: 'Trust Center',
    path: '/trust',
    sitemap: { entity: 'trust', type: 'brand', priority: '0.6' },
  },
  {
    label: 'Certifications & Compliance',
    path: '/en/certifications',
    sitemap: { entity: 'certifications', type: 'support', priority: '0.6' },
  },
  {
    label: 'Brand Global Presence',
    path: '/brand-global-presence',
    sitemap: { entity: 'brand-global-presence', type: 'brand', priority: '0.6' },
  },
  {
    label: 'Why BadQ',
    path: '/brand-why-badq',
    sitemap: { entity: 'brand-why-badq', type: 'brand', priority: '0.6' },
  },
  {
    label: 'Brand Team',
    path: '/en/brand/team',
    sitemap: { entity: 'brand-team', type: 'brand', priority: '0.5' },
  },
  {
    label: 'Partners',
    path: '/en/partners',
    sitemap: { entity: 'partners', type: 'service', priority: '0.5' },
  },
];
