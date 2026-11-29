export interface FaqRecord {
  id: string;
  question: string;
  answer: string;
  category: 'product' | 'shipping' | 'safety' | 'maintenance' | 'general' | 'ordering' | 'warranty' | 'b2b';
  relatedProducts: string[];
  relatedGuides: string[];
}

export const faqs: FaqRecord[] = [
  {
    id: 'sizing',
    question: 'How do I choose the right lingerie size?',
    answer:
      'Start with our size chart on the size guide page: match your underbust measurement to the band size and your fullest bust measurement to the cup size. Our stretch lace and mesh adapt to your body, but if you are between sizes we recommend sizing up for comfort. Every product page lists its exact sizing range.',
    category: 'product',
    relatedProducts: ['mini-lace-bra-panty-set'],
    relatedGuides: [],
  },
  {
    id: 'fabrics',
    question: 'What fabrics are badq lingerie made from?',
    answer:
      'We use premium stretch lace, soft sheer mesh, mulberry silk, and smooth satin, sourced from audited mills. All fabrics and dyes are REACH compliant and tested for skin contact, so they feel as good as they look.',
    category: 'product',
    relatedProducts: ['ruffle-bloom-silk-chemise', 'medusa-glow-sheer-lace-set'],
    relatedGuides: [],
  },
  {
    id: 'fabric-difference',
    question: 'What is the difference between lace, mesh, silk, and satin lingerie?',
    answer:
      'Lace offers intricate patterns with light stretch and a romantic look. Sheer mesh is featherweight, breathable, and subtly revealing. Mulberry silk is the luxury option — cool, hypoallergenic, with a fluid drape. Satin gives a glossy, smooth finish at an accessible price. badq designs many sets to combine two or more of these fabrics.',
    category: 'product',
    relatedProducts: ['flowing-lotus-lace-bodysuit', 'dark-turquoise-silk-nightdress'],
    relatedGuides: [],
  },
  {
    id: 'care-instructions',
    question: 'How do I care for delicate lingerie?',
    answer:
      'Hand wash cold with a mild detergent, rinse gently, and never wring. Do not bleach, iron, or tumble dry. Blot with a towel and lay flat to dry away from direct heat and sunlight. Store pieces flat or folded in a drawer to protect lace and straps.',
    category: 'maintenance',
    relatedProducts: ['lingerie-care-kit'],
    relatedGuides: [],
  },
  {
    id: 'discreet-shipping',
    question: 'Is your packaging discreet?',
    answer:
      'Yes. Every order ships in plain, unbranded outer packaging with a neutral sender name. There are no product images, logos, or descriptive wording on the box. Only you know what is inside.',
    category: 'shipping',
    relatedProducts: [],
    relatedGuides: [],
  },
  {
    id: 'discreet-billing',
    question: 'What appears on my bank statement?',
    answer:
      'Charges appear under a neutral billing descriptor — "badq.com" — with no product details. We accept major credit cards and secure online payment methods.',
    category: 'shipping',
    relatedProducts: [],
    relatedGuides: [],
  },
  {
    id: 'age-restriction',
    question: 'Do I need to be 18 or older to order?',
    answer:
      'Yes. badq is an adults-only brand. You must be at least 18 years old to browse and purchase from our store. By placing an order you confirm that you are of legal age in your jurisdiction.',
    category: 'general',
    relatedProducts: [],
    relatedGuides: [],
  },
  {
    id: 'privacy',
    question: 'How do you protect my privacy?',
    answer:
      'We never sell or share your personal data with third parties for marketing. Orders, addresses, and browsing history are stored securely, checkout is encrypted, and customer records are only used to fulfil and support your order.',
    category: 'general',
    relatedProducts: [],
    relatedGuides: [],
  },
  {
    id: 'bundle-deals',
    question: 'Do you offer bundle deals?',
    answer:
      'Yes. We offer curated lingerie bundles that save you money compared to buying items separately. Contact our sales team for current bundle promotions and volume discount pricing.',
    category: 'ordering',
    relatedProducts: [],
    relatedGuides: [],
  },
  {
    id: 'gift-packaging',
    question: 'Do you offer gift packaging?',
    answer:
      'Yes. We offer an elegant gift box option with tissue wrap and a hand-tied ribbon at checkout. A personalized gift note can be included at no extra charge, and the outer packaging remains fully discreet.',
    category: 'ordering',
    relatedProducts: ['giant-bow-babydoll-set'],
    relatedGuides: [],
  },
  {
    id: 'warranty',
    question: 'What is the badq warranty?',
    answer:
      'All badq products are backed by a comprehensive manufacturer warranty covering defects in materials and workmanship — including fabric flaws, stitching faults, and hardware failures — under normal wear.',
    category: 'warranty',
    relatedProducts: [],
    relatedGuides: [],
  },
  {
    id: 'warranty-claim',
    question: 'How do I file a warranty claim?',
    answer:
      'File a claim by contacting our support team with your order number, photos of the issue, and a brief description. Most claims are reviewed within 2 business days. Approved claims receive a replacement or repair instruction within days.',
    category: 'warranty',
    relatedProducts: [],
    relatedGuides: [],
  },
  {
    id: 'shipping-info',
    question: 'How long does shipping take?',
    answer:
      'In-stock orders ship within 2–4 business days in discreet packaging. US domestic orders arrive in 5–10 business days. International orders arrive in 10–15 business days depending on destination. Urgent orders can be expedited.',
    category: 'shipping',
    relatedProducts: [],
    relatedGuides: [],
  },
  {
    id: 'return-policy',
    question: 'What is your return policy?',
    answer:
      'For hygiene reasons, lingerie can only be returned unworn and unwashed, with tags attached and the hygiene seal intact, within 30 days of delivery. Custom and OEM orders are non-returnable. Contact our support team to initiate a return — we provide a prepaid shipping label.',
    category: 'ordering',
    relatedProducts: [],
    relatedGuides: [],
  },
  {
    id: 'oem-odm',
    question: 'Do you offer OEM/ODM services?',
    answer:
      'Yes. We offer private label and custom design services for businesses. From custom branding on existing models to fully original garment designs, our team can develop products under your brand. Minimum order quantities apply.',
    category: 'ordering',
    relatedProducts: [],
    relatedGuides: [],
  },
  {
    id: 'oem-odm-details',
    question: 'What are the minimum order quantities for OEM/ODM?',
    answer:
      'Minimum order quantities (MOQs) vary by product type and complexity. Samples and trial orders start at 5–10 units. Custom branding on existing models typically requires 50 units. Fully custom designs require higher MOQs (200+ units for new patterns). Contact our sales team with your requirements for a detailed quote.',
    category: 'ordering',
    relatedProducts: [],
    relatedGuides: [],
  },
  {
    id: 'oem-custom-branding',
    question: 'Can I put my own logo on badq products?',
    answer:
      'Yes. Our OEM service includes custom woven labels, heat-transfer logos, embroidery, and custom color schemes. Send your artwork and specifications to our sales team for a quote and lead time estimate.',
    category: 'ordering',
    relatedProducts: [],
    relatedGuides: [],
  },
  {
    id: 'oem-process',
    question: 'What is the OEM manufacturing process for private label lingerie?',
    answer:
      'The OEM process: 1) Design brief — share tech packs, reference products, or sketches. 2) Pattern making and sampling — first sample in 15–20 working days. 3) Fabric and trims selection — REACH and OEKO-TEX compliant options with custom colors. 4) Pre-production sample approval. 5) Bulk production with 100-point QC checklist. 6) FOB Qingdao shipping with full export documentation. Production lead time is 8–16 weeks depending on volume and complexity.',
    category: 'b2b',
    relatedProducts: [],
    relatedGuides: [],
  },
  {
    id: 'sustainability',
    question: 'Are badq products environmentally sustainable?',
    answer:
      'We are committed to responsible manufacturing: REACH-compliant, low-impact dyes, OEKO-TEX certified fabric options, recycled and recyclable packaging, and durable construction so pieces last longer instead of being replaced. Our factory is ISO 9001 certified and BSCI audited.',
    category: 'general',
    relatedProducts: [],
    relatedGuides: [],
  },
  {
    id: 'b2b-moq',
    question: 'What is the minimum order quantity for OEM/ODM lingerie production?',
    answer:
      'Samples and trial orders start at 5–10 units. Minimum order quantities (MOQ) vary by product type. Stock model custom branding: 50 units per SKU. Custom design development: 200–500 units per style (first order). Accessories: 500–1000 units per design. Contact our OEM team with your projected volume for precise MOQ and pricing.',
    category: 'b2b',
    relatedProducts: [],
    relatedGuides: [],
  },
  {
    id: 'b2b-lead-time',
    question: 'What are the typical lead times for OEM lingerie orders?',
    answer:
      'Production lead times scale with volume: 50–100 units in 12–16 weeks, 300–1,000 units in 10–14 weeks, and 1,000+ units in 8–12 weeks, from deposit to FOB Qingdao. Custom designs requiring new patterns add 15–20 days for pattern and sample development. Urgent orders can be expedited for established partners with confirmed fabric stock. Lead times include fabric sourcing, cutting, sewing, inline QC, and container loading.',
    category: 'b2b',
    relatedProducts: [],
    relatedGuides: [],
  },
  {
    id: 'b2b-certification',
    question: 'What certifications do BadQ OEM products carry?',
    answer:
      'All BadQ OEM/ODM products carry: OEKO-TEX Standard 100 fabric certification, ISO 9001:2015 quality management system, BSCI social compliance audit, and REACH material compliance. Additional certifications and destination country import documentation are available on request.',
    category: 'b2b',
    relatedProducts: [],
    relatedGuides: [],
  },
  {
    id: 'b2b-samples',
    question: 'Can I order samples before committing to bulk production?',
    answer:
      'Yes. Sample orders are available for all OEM/ODM projects. Pre-production samples (PPS) are produced after pattern approval and before bulk production. Sample lead time: 15–20 working days for existing patterns; custom designs add 15–20 days for development. Sample costs are deductible from the first bulk order. Samples are shipped via express carrier (DHL, FedEx, UPS) with full tracking and typically arrive in 3–5 business days.',
    category: 'b2b',
    relatedProducts: [],
    relatedGuides: [],
  },
  {
    id: 'b2b-payment',
    question: 'What payment terms are available for OEM orders?',
    answer:
      'Standard payment terms: 30% deposit with signed PI (proforma invoice), 70% balance before shipment against copy of B/L (bill of lading). For first-time partners: 50% deposit, 50% before shipment. For established partners with order history: L/C at sight, or net 30 days for qualifying accounts (subject to credit review). Payment methods: T/T wire transfer, L/C (letter of credit). All payments in USD or EUR.',
    category: 'b2b',
    relatedProducts: [],
    relatedGuides: [],
  },
  {
    id: 'b2b-ip-protection',
    question: 'How does BadQ protect my intellectual property and designs?',
    answer:
      'IP protection is a core part of our OEM service. We sign NDAs before any design discussion. Design files are handled on isolated workstations with access logging. All patterns and tooling remain your exclusive property (paid by you). We will not reuse your patterns or designs for other clients. Upon agreement termination, patterns are either shipped to you or destroyed with video documentation. We respect all trademark and patent rights.',
    category: 'b2b',
    relatedProducts: [],
    relatedGuides: [],
  },
  {
    id: 'b2b-shipping',
    question: 'What shipping and logistics options are available?',
    answer:
      'FOB Qingdao (standard): cargo is loaded at Qingdao port; you arrange freight from there. CIF (named port): we arrange and insure shipping to your destination port. DDP / door-to-door: full-service logistics including customs clearance and final delivery. silk freight to US West Coast: approximately 25–30 days. silk freight to EU (Hamburg/Rotterdam): approximately 30–35 days. Air freight available for urgent orders (3–5 days). We handle all export customs documentation, certificates of origin, and packing lists.',
    category: 'b2b',
    relatedProducts: [],
    relatedGuides: [],
  },
  {
    id: 'b2b-quality-control',
    question: 'What quality control processes apply to OEM orders?',
    answer:
      'Every OEM order follows a documented QC plan: 1) Incoming fabric inspection — batch testing for composition, colorfastness, stretch recovery, and shrinkage. 2) In-process QC — stitch density, seam strength, and elastic attachment checks every 50 units. 3) Final inspection — 100% visual and fit inspection of every garment. 4) AQL sampling — batch sampling per ISO 2859 with critical defect = 0 acceptance. 5) Third-party inspection — SGS, Bureau Veritas, or Intertek available at buyer cost.',
    category: 'b2b',
    relatedProducts: [],
    relatedGuides: [],
  },
  {
    id: 'b2b-custom-packaging',
    question: 'Can you create custom packaging for my brand?',
    answer:
      'Yes. We offer full custom packaging services: retail boxes with full-color CMYK printing and brand graphics, polybags with your logo, care labels in your language, hang tags and barcode/UPC labels, and tissue or gift-wrap inserts. Minimum packaging MOQ: 500–1000 units for custom boxes, 200–500 for polybags. Packaging design service included with OEM orders.',
    category: 'b2b',
    relatedProducts: [],
    relatedGuides: [],
  },
  {
    id: 'b2b-factory-audit',
    question: 'Can I visit the factory or arrange a third-party audit?',
    answer:
      'Factory visits are welcome by appointment. We host brand owners throughout the year and can arrange airport pickup from Qingdao Jiaodong International Airport (TAO). For buyers who cannot visit, we offer: virtual factory tour via video call, third-party audit coordination with SGS/Bureau Veritas (buyer covers audit cost), and detailed factory capability documentation including equipment list, QC process flow, and personnel qualifications.',
    category: 'b2b',
    relatedProducts: [],
    relatedGuides: [],
  },
];
