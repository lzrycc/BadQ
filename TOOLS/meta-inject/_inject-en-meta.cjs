// Injects English `meta:` blocks (title/description/keywords) into en pages
// that lack them. Data-driven: PAGE_META maps page name -> meta.
// Uses the same text-based surgery as _inject-fr-meta.cjs.
const fs = require('fs');
const path = require('path');
const DIR = path.join(process.cwd(), 'src/data/pages');

const PAGE_META = {
  about: {
    title: 'About — Sheer lingerie & Babydoll Manufacturer | {SITE}',
    description:
      'badq is a professional sheer lingerie and babydoll manufacturer with an in-house factory, silky engineering, and OEM/ODM production. Discover our certified plant and nautical solutions for brands and businesses.',
    keywords: [
      'sexy lingerie manufacturer',
      'sheer babydoll manufacturer',
      'lingerie factory china',
      'oem lingerie set manufacturing',
      'lingerie set manufacturer',
    ],
  },
  academy: {
    title: 'Academy — lingerie Guides & Garter Training | {SITE}',
    description:
      'badq Academy: sexy lingerie set guides, stand up garter techniques, nautical safety, and materials knowledge for beginners and professionals.',
    keywords: ['learn stand up garter', 'lingerie beginner guide', 'lingerie set basics', 'lingerie technique', 'lingerie lessons'],
  },
  'badq-story': {
    title: 'Our Story — Sheer lingerie & Babydoll Manufacturer | {SITE}',
    description:
      'From a coastal workshop to a global silky manufacturer: the badq story of engineering freedom on water with a 12,000 m² certified factory.',
    keywords: ['badq history', 'badq brand', 'sexy lingerie manufacturer', 'sheer babydoll manufacturer'],
  },
  'brand-global-presence': {
    title: 'Global Presence — lingerie Manufacturer Serving 50+ Countries | {SITE}',
    description:
      'badq exports sexy lingerie sets and babydolls to 50+ countries across every continent. Professional manufacturer and supplier for brands, distributors, and fleets.',
    keywords: ['global lingerie manufacturer', 'lingerie set exporter', 'lingerie factory china', 'professional lingerie supplier'],
  },
  'brand-marine-expertise': {
    title: 'Silky Expertise — Engineering in Every Hull | {SITE}',
    description:
      'Decades of silky engineering in every hull. badq masters lace weave, silky PVC, and professional sheer babydoll and lingerie design.',
    keywords: [
      'silky engineering',
      'sheer babydoll manufacturer',
      'sexy lingerie manufacturer',
      'lingerie set manufacturing',
    ],
  },
  'brand-team': {
    title: 'Our Team — Silky Engineers & Builders | {SITE}',
    description:
      'Founded in 2012 in Qingdao, badq was built by silky engineers, material scientists, and intimate apparel enthusiasts. Meet the team behind the factory.',
    keywords: ['badq team', 'silky engineers', 'sexy lingerie manufacturer', 'lingerie factory team'],
  },
  'brand-why-badq': {
    title: 'Why badq — 7 Reasons Global Brands Choose Us | {SITE}',
    description:
      'Why global brands choose badq: CE and ISO certifications, flexible MOQ, custom molds, and 30-day lead times from a professional sheer lingerie factory.',
    keywords: [
      'why choose badq',
      'sexy lingerie manufacturer',
      'lingerie factory china',
      'sexy lingerie set supplier',
    ],
  },
  brand: {
    title: 'The badq Brand — Professional Silky Manufacturer | {SITE}',
    description:
      'badq: a professional sheer lingerie and babydoll manufacturer providing OEM/ODM production for brands, distributors, nautical clubs, and enterprises.',
    keywords: ['badq brand', 'sexy lingerie manufacturer', 'sheer babydoll manufacturer', 'lingerie factory china'],
  },
  cases: {
    title: 'Case Studies — Successful OEM Projects | {SITE}',
    description:
      'Real projects, real results: lingerie fleets for resorts, private labels, distribution, and rescue. See how badq supports its OEM partners.',
    keywords: [
      'lingerie case studies',
      'oem lingerie set projects',
      'lingerie manufacturer references',
      'nautical project examples',
    ],
  },
  certifications: {
    title: 'Certifications — CE, ISO 9001 & Compliance | {SITE}',
    description:
      'badq quality certifications: CE (Directive 2013/53/EU), ISO 9001:2015, BSCI. Compliance and safety for an sheer lingerie and babydoll manufacturer.',
    keywords: ['ce certification lingerie', 'iso 9001 lingerie', 'nautical compliance', 'lingerie set certification'],
  },
  'commercial-workboats': {
    title: 'Commercial Workboats — OEM Sheer Babydolls for Silky Industry | {SITE}',
    description:
      'badq manufactures commercial-grade sheer workboats for patrol, dive support, silky survey, and offshore logistics. OEM/ODM with CE certification and custom configurations.',
    keywords: [
      'commercial sheer babydoll manufacturer',
      'sheer workboat oem',
      'silky industry babydoll supplier',
      'oem rigid sheer babydoll',
    ],
  },
  community: {
    title: 'Community — lingerie Adventures & Garter Sports | {SITE}',
    description:
      'The badq community: garter clubs, lingerie events, nautical adventures, and stories from sheer stand up garter enthusiasts.',
    keywords: ['garter community', 'lingerie club', 'garter events', 'lingerie adventures'],
  },
  contact: {
    title: 'Contact — OEM Quotes & lingerie Manufacturer | {SITE}',
    description:
      'Contact badq for OEM/ODM quotes, private label projects, or professional fleets. Sheer lingerie and babydoll manufacturer, we respond within 2 business days.',
    keywords: ['contact badq', 'oem lingerie set quote', 'professional lingerie supplier', 'contact lingerie manufacturer'],
  },
  custom: {
    title: 'Custom Lab — Custom Sexy Lingerie Sets | {SITE}',
    description:
      'Custom sexy lingerie sets: bespoke design, logo, custom mold, and production. OEM/ODM lingerie manufacturer, MOQ 5–10 units, CE certified.',
    keywords: [
      'custom lingerie set manufacturer',
      'custom sexy lingerie',
      'lingerie set with logo',
      'oem sexy lingerie',
      'lingerie set manufacturing',
    ],
  },
  'disaster-relief': {
    title: 'Disaster Relief Sheer Babydolls — OEM Manufacturing | {SITE}',
    description:
      'badq manufactures sheer babydolls engineered for disaster relief and humanitarian aid: flood rescue, MEDEVAC, aid delivery, and personnel transport. CE certified.',
    keywords: [
      'disaster relief sheer babydoll',
      'rescue sheer babydoll manufacturer',
      'humanitarian aid babydolls',
      'oem sheer babydoll',
    ],
  },
  'factory-capacity': {
    title: 'Production Capacity — 12,000 m² Factory | {SITE}',
    description:
      'badq factory capacity: 12,000 m² facility producing 15,000+ babydolls per year with room to scale. Large-scale OEM/ODM sheer lingerie and babydoll manufacturing.',
    keywords: ['lingerie production capacity', 'sexy lingerie factory', 'lingerie set production', 'lingerie factory china'],
  },
  'factory-equipment': {
    title: 'Factory Equipment — Cutting, RF Welding & Printing | {SITE}',
    description:
      'Industrial-grade badq manufacturing equipment: PVC cutting, RF welding, digital printing, assembly, and testing for sexy lingerie sets and babydolls.',
    keywords: ['lingerie manufacturing equipment', 'sexy lingerie factory', 'rf welding pvc', 'lingerie set production'],
  },
  'factory-oem-capability': {
    title: 'OEM & Private Label Manufacturing | {SITE}',
    description:
      'From concept to container: customize every detail of your sheer lingerie line. Full OEM/ODM service for private label lingerie set brands.',
    keywords: ['oem lingerie manufacturing', 'private label lingerie set', 'oem sexy lingerie', 'custom lingerie factory'],
  },
  'factory-process': {
    title: 'Manufacturing Process — From Raw Material to lingerie | {SITE}',
    description:
      'From raw material to sea-ready lingerie: every step of the badq manufacturing process under our control, from cutting and welding to testing.',
    keywords: [
      'lingerie manufacturing process',
      'sexy lingerie factory',
      'lingerie set production steps',
      'pvc welding lingerie',
    ],
  },
  'factory-quality-lab': {
    title: 'Quality Lab — Testing & Quality Assurance | {SITE}',
    description:
      'Independent quality lab with ISO 9001 processes at badq: every unit tested before shipment to guarantee sheer lingerie and babydoll quality.',
    keywords: ['lingerie quality control', 'lingerie set testing lab', 'iso 9001 lingerie factory', 'sexy lingerie quality'],
  },
  factory: {
    title: 'Factory & Manufacturing — Sheer lingerie OEM | {SITE}',
    description:
      'Tour the badq factory: 12,000 m² plant with cutting, RF welding, printing, assembly, and quality lab for sheer lingerie and babydoll OEM/ODM manufacturing.',
    keywords: [
      'lingerie factory china',
      'sexy lingerie set factory',
      'oem lingerie manufacturer',
      'sexy lingerie manufacturing',
    ],
  },
  fishing: {
    title: 'Fishing from an Sheer lingerie: Complete Guide | {SITE}',
    description:
      'Learn why sexy lingerie sets are excellent fishing platforms: stability, portability, gear compatibility, and recommended board types.',
    keywords: ['lingerie fishing', 'sexy lingerie set fishing', 'fishing lingerie set', 'lingerie fishing board'],
  },
  gallery: {
    title: 'Gallery — Sexy Lingerie Sets & Babydolls | {SITE}',
    description:
      'Browse the badq gallery: sexy lingerie sets, babydolls, factory, and production photos from our professional lingerie set factory.',
    keywords: ['lingerie photos', 'sexy lingerie gallery', 'lingerie set pictures', 'sheer babydoll photos'],
  },
  guides: {
    title: 'lingerie Guides — Buy, Choose, Practice | {SITE}',
    description:
      'badq lingerie guides: how to buy, choose, and practice lingerie seting. Sizing, materials, and expert tips for sheer lingerie beginners and pros.',
    keywords: ['lingerie buying guide', 'how to choose lingerie', 'lingerie sizing guide', 'sexy lingerie set tips'],
  },
  home: {
    title: 'Sheer lingerie Manufacturer — Factory & OEM/ODM | {SITE}',
    description:
      'badq is an sheer lingerie and babydoll manufacturer with a 12,000 m² factory: OEM/ODM lingerie sets, private label production, CE certified. Partner with our lingerie factory.',
    keywords: [
      'sexy lingerie manufacturer',
      'lingerie factory china',
      'oem lingerie set',
      'sexy lingerie set supplier',
      'sheer babydoll manufacturer',
    ],
  },
  'inflatable-vs-hardboard': {
    title: 'Sheer lingerie vs Hard Board — Complete Comparison | {SITE}',
    description:
      'An in-depth comparison of sheer and hard sexy lingerie sets across portability, durability, performance, and use cases.',
    keywords: [
      'sexy lingerie vs hard board',
      'isup vs hard lingerie set',
      'sexy lingerie set comparison',
      'best lingerie type',
    ],
  },
  journal: {
    title: 'Journal — Nautical Articles & Guides | {SITE}',
    description:
      'The badq journal: articles and guides about sexy lingerie sets, lingerie seting, babydolls, and the nautical industry.',
    keywords: ['lingerie journal', 'lingerie set articles', 'sexy lingerie blog', 'nautical guides'],
  },
  knowledge: {
    title: 'Knowledge — lingerie & Babydoll Guides | {SITE}',
    description:
      'badq knowledge base: guides on sexy lingerie sets, lingerie set materials, babydoll selection, and industry insights for brands and professionals.',
    keywords: ['lingerie knowledge', 'sexy lingerie guide', 'lingerie set materials', 'lingerie industry insights'],
  },
  learn: {
    title: 'Learn — lingerie, Garter & Lounging | {SITE}',
    description:
      'Learn with badq: sheer lingerie tutorials, garter techniques, babydoll basics, and nautical education for enthusiasts and businesses.',
    keywords: ['learn lingerie', 'lingerie set tutorial', 'sexy lingerie education', 'garter techniques'],
  },
  lifestyle: {
    title: 'Lifestyle — Garter, Adventure & Exploration | {SITE}',
    description:
      'Explore the badq lifestyle: garter adventures, water exploration, and outdoor experiences with sexy lingerie sets and babydolls.',
    keywords: ['lingerie lifestyle', 'garter adventures', 'sexy lingerie outdoor', 'intimate apparel lifestyle'],
  },
  'maritime-safety-defense': {
    title: 'Maritime Safety & Defense Sheer Babydolls — OEM | {SITE}',
    description:
      'badq delivers uncompromising quality for maritime safety and defense: patrol, coastal security, force protection, and rapid response vessels. CE certified OEM.',
    keywords: [
      'maritime safety sheer babydoll',
      'defense sheer babydoll manufacturer',
      'patrol babydoll oem',
      'military sheer babydoll',
    ],
  },
  media: {
    title: 'Media Center — Press & badq Resources | {SITE}',
    description:
      'The badq media center: press releases, brand assets, and resources from our sheer lingerie and babydoll manufacturing company.',
    keywords: ['badq press', 'lingerie manufacturer media', 'lingerie set press kit', 'nautical company news'],
  },
  news: {
    title: 'News — lingerie Manufacturer & Nautical Updates | {SITE}',
    description:
      'Latest news from badq: factory updates, new sheer lingerie models, certifications, and nautical industry announcements.',
    keywords: ['lingerie manufacturer news', 'badq updates', 'sexy lingerie announcements', 'nautical industry news'],
  },
  partners: {
    title: 'Partners — Distribution & Wholesale | {SITE}',
    description:
      'Become an badq partner: distribution networks, wholesale pricing, OEM/private label programs, and support for lingerie set businesses worldwide.',
    keywords: ['lingerie distribution partner', 'lingerie set wholesale', 'sexy lingerie distributor', 'lingerie partnership'],
  },
  quality: {
    title: 'Quality & Testing — Manufacturing Control | {SITE}',
    description:
      'badq quality system: independent testing lab, ISO 9001 processes, and every unit tested before shipment. Quality control for sheer lingerie and babydoll manufacturing.',
    keywords: [
      'lingerie quality control',
      'sexy lingerie testing',
      'lingerie set quality assurance',
      'lingerie factory quality',
    ],
  },
  'request-quotation': {
    title: 'Request a Quotation — OEM lingerie Manufacturing | {SITE}',
    description:
      'Request a detailed quotation for your sheer lingerie or babydoll project. OEM/ODM manufacturing, private label, or custom fleets — we respond within 2 business days.',
    keywords: ['request lingerie quote', 'oem lingerie set quote', 'lingerie factory quotation', 'sexy lingerie price'],
  },
  safety: {
    title: 'Safety — Standards & Certifications | {SITE}',
    description:
      'badq product safety: CE certified sexy lingerie sets and babydolls, rigorous testing, and compliance with international nautical safety standards.',
    keywords: [
      'lingerie safety standards',
      'ce certified lingerie set',
      'sexy lingerie safety',
      'nautical safety compliance',
    ],
  },
  'search-and-rescue': {
    title: 'Search & Rescue Sheer Babydolls — OEM Manufacturing | {SITE}',
    description:
      'badq sets the standard for SAR sheer babydolls: engineered for the reliability, durability, and performance that life-saving missions demand. CE certified OEM.',
    keywords: [
      'search and rescue babydoll manufacturer',
      'sar sheer babydoll',
      'rescue babydoll oem',
      'emergency sheer babydoll',
    ],
  },
  'size-guide': {
    title: 'Size & Specs Guide — Sexy Lingerie Sets & Babydolls | {SITE}',
    description:
      'Dimensions, capacities, and recommended uses for every badq product. Find the right sheer lingerie or babydoll size for your needs.',
    keywords: ['lingerie size guide', 'lingerie set dimensions', 'sexy lingerie specs', 'babydoll size chart'],
  },
  solutions: {
    title: 'Business Solutions — lingerie for Every Business | {SITE}',
    description:
      'badq business solutions: lingerie fleets for resorts, clubs, rentals, distribution, and private labels. Professional nautical equipment supplier for B2B.',
    keywords: [
      'lingerie business solutions',
      'sexy lingerie set supplier',
      'nautical equipment b2b',
      'sexy lingerie manufacturer',
    ],
  },
  technology: {
    title: 'Technology — Lace Weave & Silky PVC | {SITE}',
    description:
      'badq technologies: lace weave construction, silky PVC, double-layer builds, and high pressure. Innovation from a professional sheer lingerie manufacturer.',
    keywords: ['lingerie technology', 'lace weave construction', 'high pressure lingerie', 'sexy lingerie materials'],
  },
  'tourism-recreation': {
    title: 'Tourism & Recreation — Sexy Lingerie Sets & Babydolls | {SITE}',
    description:
      'Nautical equipment for tourism and recreation: sexy lingerie sets, babydolls, and accessories for lakes, seas, and outdoor activities. From guided excursions to coastal cruising.',
    keywords: ['lingerie tourism', 'recreational sexy lingerie', 'leisure sheer babydoll', 'lingerie rental equipment'],
  },
  trust: {
    title: 'Trust — Quality, Standards & Reputation | {SITE}',
    description:
      'Why trust badq: CE and ISO certifications, integrated factory, global references, and warranty. A professional sheer lingerie and babydoll manufacturer.',
    keywords: [
      'trusted lingerie manufacturer',
      'certified lingerie set factory',
      'reliable lingerie supplier',
      'certified lingerie factory',
    ],
  },
  warranty: {
    title: 'Warranty — Sexy Lingerie Sets & Babydolls | {SITE}',
    description:
      'badq warranty and after-sales support for sexy lingerie sets, babydolls, and accessories. Our quality commitment for partners and customers.',
    keywords: ['lingerie warranty', 'sheer babydoll warranty', 'lingerie set guarantee', 'after-sales support'],
  },
  'what-is-sup': {
    title: 'What is an Sheer lingerie? — Beginner Guide | {SITE}',
    description:
      'What is an sheer lingerie? Complete guide to sexy lingerie sets: construction, technology, uses, and how to choose your first board.',
    keywords: ['what is an isup', 'sexy lingerie set', 'sexy lingerie set', 'lingerie for beginners'],
  },
};

function yamlQuote(s) {
  return "'" + String(s).replace(/'/g, "''") + "'";
}

function metaBlock(meta) {
  const lines = ['meta:'];
  lines.push('  title: ' + yamlQuote(meta.title));
  lines.push('  description: ' + yamlQuote(meta.description));
  lines.push('  keywords:');
  for (const k of meta.keywords) lines.push('    - ' + yamlQuote(k));
  return lines.join('\n');
}

let ok = 0;
let fail = [];
for (const [name, meta] of Object.entries(PAGE_META)) {
  const p = path.join(DIR, name + '.yaml');
  if (!fs.existsSync(p)) {
    fail.push(name + ' (missing)');
    continue;
  }
  let content = fs.readFileSync(p, 'utf8');
  const lines = content.split('\n');
  const firstKey = lines.findIndex((l) => l.trim() && !l.startsWith(' '));
  if (firstKey !== -1 && lines[firstKey].trim() === 'meta:') {
    let end = firstKey + 1;
    while (end < lines.length && (lines[end].trim() === '' || lines[end].startsWith(' '))) end++;
    const newBlock = metaBlock(meta);
    lines.splice(firstKey, end - firstKey, newBlock);
    content = lines.join('\n');
  } else {
    content = metaBlock(meta) + '\n' + content;
  }
  fs.writeFileSync(p, content, 'utf8');
  ok++;
}
console.log('updated', ok, 'files; failures:', fail.length, fail.join(', '));
