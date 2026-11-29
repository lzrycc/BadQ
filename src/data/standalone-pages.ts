export interface StandalonePage {
  slug: string;
  title: string;
  description: string;
  sections: { heading: string; body: string }[];
  features: { label: string; desc: string }[];
  pageType: 'service' | 'capability' | 'about';
}

export const standalonePages: StandalonePage[] = [
  {
    slug: 'engineering-perfection',
    title: 'Engineering Perfection',
    description:
      "badq's engineering philosophy: precision manufacturing, premium material selection, rigorous quality control, and segment-specific design for recreational and professional sexy lingerie sets.",
    pageType: 'about',
    sections: [
      {
        heading: 'Superior Material Sourcing',
        body: 'We invest considerable resources in identifying, testing, and procuring the finest fabrics, elastics, lace, and components available globally. Sourcing protocol includes batch testing for tensile strength, tear resistance, colorfastness, and stretch recovery.',
      },
      {
        heading: 'Precision Engineering & Design',
        body: 'Our design team comprises experienced lingerie designers and pattern engineers who leverage advanced CAD pattern-making and real fit testing to create silhouettes that are beautifully draped, exceptionally comfortable, and durable.',
      },
      {
        heading: 'Craftsmanship & Manufacturing Excellence',
        body: 'badq employs highly skilled technicians. Our production facility is equipped with state-of-the-art fabric cutting machines and precision stitching equipment.',
      },
      {
        heading: 'Rigorous Quality Control & Testing',
        body: 'Multi-layered QC system with stringent checks at each critical step, culminating in comprehensive final testing including seam strength checks, fabric composition verification, size and fit validation, and functional tests.',
      },
    ],
    features: [
      { label: 'Everyday Lingerie Sets', desc: 'Versatile designs with comfort and fit as the priority' },
      { label: 'Silk Nightdresses', desc: 'Fluid drape and elegant silhouette design' },
      { label: 'Boudoir Sets', desc: 'Intricate strappy detailing and dramatic styling' },
      { label: 'Loungewear Sets', desc: 'Soft, relaxed silhouettes for comfortable wear' },
    ],
  },
  {
    slug: 'oem-odm-manufacturer',
    title: 'Sheer lingerie OEM/ODM Manufacturer',
    description:
      'badq is a premier OEM/ODM manufacturer of sexy lingerie sets and accessories, operated by BadQ LLC. OEKO-TEX certified fabrics, custom pattern design, private label. 12,000 m\u00B2 facility in Qingdao, China.',
    pageType: 'capability',
    sections: [
      {
        heading: 'Specification & Design Brief',
        body: 'Share your target specs, design references, or tech packs. Our engineering team reviews materials, sizing, and compliance requirements (OEKO-TEX and BSCI) before quoting.',
      },
      {
        heading: 'Pattern Prototyping',
        body: 'We design and refine custom patterns for lingerie sets. Prototype samples produced within 15\u201340 working days.',
      },
      {
        heading: 'Material Selection & Sample Production',
        body: 'Choose from premium-grade stretch lace, silk, mesh, or satin fabrics. Pre-production samples with your brand colours, logo, and packaging.',
      },
      {
        heading: 'Compliance & Certification',
        body: 'Every OEM order includes OEKO-TEX Standard 100 certification, product traceability records, BSCI social compliance report, and REACH material declarations.',
      },
      {
        heading: 'Bulk Production & Inline QC',
        body: '100-point quality checklist. Each unit undergoes seam strength and workmanship inspection before packing; fabric quality is verified by batch sampling every 50 units.',
      },
      {
        heading: 'FOB Qingdao Logistics',
        body: 'Finished goods palletized, shrink-wrapped, and container-loaded at Qingdao port. Export documentation, customs clearance, and real-time shipment tracking.',
      },
    ],
    features: [
      { label: '12,000 m² Facility', desc: 'ISO 9001 certified workshop in Qingdao' },
      { label: '200+ Skilled Workers', desc: 'Experienced manufacturing workforce' },
      { label: '15,000+ Units/Year', desc: 'Annual production capacity' },
      { label: '50+ Countries', desc: 'Global export reach' },
      { label: 'Custom Pattern Design', desc: 'Custom-fit patterns for any silhouette' },
      { label: 'Private Label', desc: 'Full branding and packaging service' },
    ],
  },
  {
    slug: 'design-powerhouse',
    title: 'Design & Innovation',
    description:
      'badq is more than a factory — we are a design-driven manufacturer. In-house R&D, 3D fit simulation, custom ODM solutions, and advanced material engineering for global B2B partners.',
    pageType: 'capability',
    sections: [
      {
        heading: 'Proprietary R&D & Engineering',
        body: 'Our in-house R&D team consists of veteran lingerie designers, pattern engineers, and textile specialists. We leverage advanced 3D fit simulation and CAD pattern-making to refine every silhouette, ensuring each piece delivers comfort, support, and a flawless fit.',
      },
      {
        heading: 'Ergonomics & Advanced Material Integration',
        body: 'Our design philosophy centers around wearer ergonomics — from precise strap placement to engineered lace panel architecture. We continuously innovate with premium-grade stretch lace, reinforced panel construction, and skin-friendly finishes.',
      },
      {
        heading: 'Turnkey ODM & White-Label Solutions',
        body: 'We offer comprehensive ODM services including customized silhouette geometry, localized trend-driven graphic designs, branding placement, and bespoke accessory ecosystems. From sketch to shelf, we bring your brand vision to life.',
      },
    ],
    features: [
      { label: '3D Fit Simulation', desc: 'CAD-optimized pattern and silhouette fit' },
      { label: 'Ergonomic Engineering', desc: 'Precision wearer-centric design' },
      { label: 'Custom Pattern & Tooling', desc: 'Custom-fit patterns, 15-20 day prototypes' },
      { label: 'Bespoke Accessory Ecosystems', desc: 'Complete OEM accessory packages' },
      { label: '14+ In-House Engineers', desc: 'Design, industrial, and materials expertise' },
      { label: '8+ Registered Patents', desc: 'Proprietary design and manufacturing IP' },
    ],
  },
];
