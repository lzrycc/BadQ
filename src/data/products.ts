export type ProductCategorySlug =
  | 'lingerie'
  | 'corsets'
  | 'bras'
  | 'swim'
  | 'dresses'
  | 'clubwear'
  | 'costumes'
  | 'plus-size'
  | 'clothing'
  | 'shoes'
  | 'accessories';

export interface ProductRecord {
  id: string;
  name: string;
  category: ProductCategorySlug;
  region: string[];
  skill: 'beginner' | 'intermediate' | 'advanced' | 'professional';
  environment: string[];
  water_condition: string[];
  safety_level: 'low' | 'medium' | 'high';
  use_case: string[];
  safety_rules: string[];
  desc: string;
  definition: string;
  problem: string;
  howItWorks: string;
  audience: string;
  ai_use_cases: string[];
  ai_specs: Record<string, string>;
  ai_comparison: string;
  ai_faq: { q: string; a: string }[];
}

export const products: ProductRecord[] = [
  {
    id: 'classic-lace-garter-belt',
    name: 'Classic Lace Garter Belt',
    category: 'accessories',
    region: ['GLOBAL'],
    skill: 'beginner',
    environment: ['boudoir', 'special occasion'],
    water_condition: ['lace'],
    safety_level: 'high',
    use_case: ['honeymoon', 'anniversary', 'gift'],
    safety_rules: ['Hand wash cold', 'Do not bleach', 'Lay flat to dry'],
    desc: 'Timeless lace garter belt with adjustable straps. A boudoir essential for every queen.',
    definition: 'A classic adjustable lace garter belt designed to hold stockings securely while accentuating the waistline.',
    problem:
      'Women want a garter belt that stays put, feels comfortable against the skin, and looks elegant under any outfit or on its own.',
    howItWorks:
      'The Classic Lace Garter Belt uses a four-strap design with metal clasps and adjustable sliders for a secure fit. The soft lace band sits comfortably on the waist without digging in, and the hook-and-eye back closure keeps everything in place.',
    audience:
      'Women who want a timeless boudoir essential for special nights, honeymoon looks, or elegant layering under outfits.',
    ai_use_cases: ['Honeymoon and anniversary looks', 'Boudoir photography styling', 'Everyday elegant layering'],
    ai_specs: {
      material: 'Soft stretch lace, metal clasps',
      straps: 'Four adjustable garter straps',
      closure: 'Hook-and-eye back',
      sizes: 'S to XXL',
    },
    ai_comparison:
      'Compared to one-piece garter bodysuits, the Classic Lace Garter Belt offers more versatility — pair it with any stockings and lingerie set, or wear it under dresses for a confident secret.',
    ai_faq: [
      {
        q: 'Do the clasps hold stockings securely?',
        a: 'Yes. The metal clasps lock onto standard stocking welts and hold securely through an evening of movement.',
      },
      {
        q: 'How should I care for the lace?',
        a: 'Hand wash cold with mild detergent, do not bleach, and lay flat to dry to keep the lace looking new.',
      },
    ],
  },
  {
    id: 'garter-belt-stockings-pro-set',
    name: 'Garter Belt & Stockings Pro Set',
    category: 'accessories',
    region: ['GLOBAL'],
    skill: 'advanced',
    environment: ['boudoir', 'bedroom'],
    water_condition: ['lace', 'sheer mesh'],
    safety_level: 'medium',
    use_case: ['boudoir', 'honeymoon', 'special occasion'],
    safety_rules: ['Hand wash cold', 'Do not tumble dry', 'Handle hosiery gently'],
    desc: 'Complete garter set with sheer stockings — everything a queen needs for a commanding boudoir look.',
    definition:
      'A complete boudoir set combining a six-strap lace garter belt with matching sheer stockings for a fully styled look.',
    problem:
      'Assembling a coordinated garter look piece by piece is frustrating — matching lace, strap count, and stocking denier rarely lines up.',
    howItWorks:
      'The Pro Set pairs a six-strap lace garter belt with sheer stockings chosen to match the lace pattern. Six straps distribute tension evenly so stockings stay level all night, and the wide waistband smooths the silhouette.',
    audience:
      'Confident women who want a ready-styled, head-to-toe boudoir look without the guesswork of matching separates.',
    ai_use_cases: ['Complete boudoir styling', 'Boudoir photography sessions', 'Anniversary and honeymoon nights'],
    ai_specs: {
      material: 'Stretch lace, sheer hosiery',
      straps: 'Six adjustable garter straps',
      includes: 'Garter belt + matching stockings',
      sizes: 'S to XXL',
    },
    ai_comparison:
      'Compared to buying a garter belt and stockings separately, the Pro Set guarantees a perfect lace and denier match with balanced six-strap support that keeps stockings perfectly straight.',
    ai_faq: [
      {
        q: 'What is included in the set?',
        a: 'One six-strap lace garter belt and one pair of matching sheer stockings, ready to wear together.',
      },
      {
        q: 'Are the stockings reusable?',
        a: 'Yes. With gentle hand washing and careful handling, the sheer stockings can be worn many times.',
      },
    ],
  },
  {
    id: 'lingerie-care-kit',
    name: 'Lingerie Care Kit',
    category: 'accessories',
    region: ['GLOBAL'],
    skill: 'beginner',
    environment: ['care', 'storage'],
    water_condition: ['all fabrics'],
    safety_level: 'high',
    use_case: ['fabric care', 'storage', 'travel'],
    safety_rules: ['Follow garment care labels', 'Use mild detergent only', 'Keep away from direct heat'],
    desc: 'Everything needed to keep lace, silk and mesh lingerie beautiful wash after wash.',
    definition:
      'A complete care kit for delicate lingerie: pH-neutral wash, mesh laundry bag, and a satin storage pouch.',
    problem:
      'Fine lace and silk lingerie loses its shape and color quickly when washed with regular detergent or tossed in with everyday laundry.',
    howItWorks:
      'The kit includes a pH-neutral delicate wash that cleans without stripping fibers, a fine mesh laundry bag that protects hooks and lace from snagging, and a satin pouch for dust-free storage between wears.',
    audience:
      'Anyone who invests in quality lingerie and wants it to look and feel new for years, at home or while traveling.',
    ai_use_cases: ['Extending lingerie lifespan', 'Travel-friendly lingerie care', 'Wedding trousseau preparation'],
    ai_specs: {
      includes: 'Delicate wash, mesh bag, satin pouch',
      wash_type: 'pH-neutral, fragrance-free',
      suitable_for: 'Lace, silk, mesh, cotton',
    },
    ai_comparison:
      'Compared to regular detergents, the pH-neutral formula preserves lace elasticity and silk sheen, dramatically extending the life of premium lingerie.',
    ai_faq: [
      {
        q: 'Can I use the wash in a machine?',
        a: 'Yes — place the garment in the included mesh bag and run a cold, gentle cycle with the delicate wash.',
      },
      {
        q: 'Is the wash safe for silk?',
        a: 'Yes. The pH-neutral formula is specifically designed for silk, lace and other delicate fabrics.',
      },
    ],
  },
  {
    id: 'black-luxury-underwear-set',
    name: 'Black Luxury Underwear Set',
    category: 'lingerie',
    region: ['GLOBAL'],
    skill: 'intermediate',
    environment: ['everyday', 'special occasion'],
    water_condition: ['luxury lace', 'silk-touch mesh'],
    safety_level: 'medium',
    use_case: ['everyday luxury', 'honeymoon', 'boudoir'],
    safety_rules: ['Hand wash cold', 'Do not bleach', 'Lay flat to dry'],
    desc: 'Deep black luxury lace underwear set — the signature BadQ statement of quiet power.',
    definition:
      'A premium black lace bra and panty set with silk-touch mesh panels, scalloped edges and gold-tone hardware.',
    problem:
      'Most black lingerie is either comfortable but plain, or beautiful but unwearable for more than an hour — queens deserve both beauty and comfort.',
    howItWorks:
      'Scalloped luxury lace lies flat against the skin while stretch mesh panels adapt to your shape. The underwired bra lifts without pinching, and the gold-tone hardware adds a regal finishing touch that catches the light.',
    audience:
      'Women who treat every day as an occasion and want black lingerie that feels as luxurious as it looks.',
    ai_use_cases: ['Everyday luxury', 'Honeymoon and travel', 'Boudoir photography'],
    ai_specs: {
      material: 'Luxury lace, silk-touch mesh',
      color: 'Signature black',
      hardware: 'Gold-tone accents',
      sizes: 'Bra 32A–38DD, panty S–XL',
    },
    ai_comparison:
      'Compared to fast-fashion black sets, the Black Luxury Underwear Set uses premium lace that resists pilling and keeps its shape — a true investment piece in the BadQ spirit.',
    ai_faq: [
      {
        q: 'Is the bra true to size?',
        a: 'Yes. The stretch mesh panels provide forgiving fit across the band; consult the size guide for precise sizing.',
      },
      {
        q: 'Does the lace itch?',
        a: 'No. The scalloped lace edges are soft-treated and lie flat, so nothing scratches or digs.',
      },
    ],
  },
  {
    id: 'cheetah-surge-animal-print-set',
    name: 'Cheetah Surge Animal-Print Set',
    category: 'lingerie',
    region: ['GLOBAL'],
    skill: 'advanced',
    environment: ['boudoir', 'bedroom'],
    water_condition: ['animal-print lace'],
    safety_level: 'low',
    use_case: ['bold statement', 'honeymoon', 'boudoir'],
    safety_rules: ['Hand wash cold', 'Do not wring', 'Dry flat away from sun'],
    desc: 'Wild cheetah-print lace set with pastel accents — raw power meeting artistic elegance.',
    definition:
      'A daring cheetah-print lace bralette and panty set with pastel pink, teal and coral accents inspired by the hunt.',
    problem:
      'Animal-print lingerie is usually cheap and costume-like — bold women want a predator-power look with genuine luxury craft.',
    howItWorks:
      'High-precision lace is dyed with a multi-tone cheetah motif in pastel pink, teal and coral. The soft-cup bralette features a wide underband for support, while the high-cut panty elongates the leg line.',
    audience:
      'Bold, confident women who channel their inner predator and want lingerie as fearless as they are.',
    ai_use_cases: ['Bold boudoir statements', 'Wildlife-inspired styling', 'Anniversary surprises'],
    ai_specs: {
      material: 'Multi-tone printed lace',
      style: 'Soft-cup bralette + high-cut panty',
      palette: 'Pastel pink, teal, coral',
      sizes: 'S to XL',
    },
    ai_comparison:
      'Compared to costume-grade animal print, the Cheetah Surge Set uses couture-level lace dyeing — the print stays crisp and vivid wash after wash.',
    ai_faq: [
      {
        q: 'Does the print fade after washing?',
        a: 'No. The multi-tone print is dyed into the lace fiber itself, not printed on top, so it resists fading.',
      },
      {
        q: 'What fit does the bralette offer?',
        a: 'A relaxed soft-cup fit with a wide underband — comfortable for A to C cups, with gentle natural shaping.',
      },
    ],
  },
  {
    id: 'midnight-ruffle-strappy-set',
    name: 'Midnight Ruffle Strappy Set',
    category: 'lingerie',
    region: ['GLOBAL'],
    skill: 'advanced',
    environment: ['boudoir', 'special occasion'],
    water_condition: ['elastic strapping', 'mesh'],
    safety_level: 'low',
    use_case: ['bold statement', 'boudoir', 'photoshoot'],
    safety_rules: ['Hand wash cold', 'Do not iron straps', 'Adjust before wearing'],
    desc: 'Deep-silk strappy harness set with layered ruffles of elastic that trace every curve.',
    definition:
      'A strappy elastic harness lingerie set with layered ruffle patterns inspired by the deep silk, paired with a matching panty.',
    problem:
      'Ordinary strappy lingerie fits awkwardly on real bodies — bands twist, straps gap, and the architectural look collapses.',
    howItWorks:
      'Each strap is fully adjustable with sliding hardware, so the layered ruffle architecture can be dialed in to your exact proportions. The flat-lay elastic will not twist or roll, holding the sculptural silhouette all night.',
    audience:
      'Women who love architectural, edgy lingerie and want a harness look that actually fits real curves.',
    ai_use_cases: ['Edgy boudoir styling', 'Festival and club layering', 'Art photography'],
    ai_specs: {
      material: 'Wide flat elastic, gold sliders',
      style: 'Harness top + panty',
      adjustability: 'Every strap adjustable',
      sizes: 'S to XL',
    },
    ai_comparison:
      'Compared to fixed-size strappy sets, the Midnight Ruffle allows independent adjustment of every strap, so the ruffle architecture lays perfectly on any body.',
    ai_faq: [
      {
        q: 'Is it difficult to put on?',
        a: 'It takes a moment the first time — adjust all straps to your body once, then it slips on like a harness in seconds.',
      },
      {
        q: 'Can it be worn under clothing?',
        a: 'Yes — the flat elastic lays smooth under loose tops, or let it peek out over a bodysuit for an edgy layered look.',
      },
    ],
  },
  {
    id: 'medusa-glow-sheer-lace-set',
    name: 'Medusa Glow Sheer Lace Set',
    category: 'lingerie',
    region: ['GLOBAL'],
    skill: 'intermediate',
    environment: ['bedroom', 'boudoir'],
    water_condition: ['sheer lace', 'glow thread'],
    safety_level: 'low',
    use_case: ['special occasion', 'honeymoon', 'gift'],
    safety_rules: ['Hand wash cold', 'Do not bleach', 'Charge under light before wear'],
    desc: 'Mesmerizing sheer lace set with subtle glow-in-the-dark threading for unforgettable nights.',
    definition:
      'A sheer lace bra and panty set woven with luminescent thread accents that glow softly after light exposure.',
    problem:
      'Lingerie surprises are usually limited to color and cut — women looking for a truly memorable reveal need something that captivates in the dark.',
    howItWorks:
      'Fine luminescent threads are woven into the sheer lace pattern. Charge the set under bright light for a few minutes, then dim the lights — the serpent-inspired pattern glows a soft aqua for a mesmerizing reveal.',
    audience:
      'Women who love a theatrical touch and want lingerie that turns off the lights into an unforgettable moment.',
    ai_use_cases: ['Honeymoon reveals', 'Special night surprises', 'Glow-themed photoshoots'],
    ai_specs: {
      material: 'Sheer lace, luminescent thread',
      effect: 'Soft aqua glow after charging',
      style: 'Wireless bra + panty',
      sizes: 'S to XL',
    },
    ai_comparison:
      'Compared to standard sheer sets, the Medusa Glow adds a one-of-a-kind luminescent reveal without sacrificing the everyday comfort of soft wireless cups.',
    ai_faq: [
      {
        q: 'How long does the glow last?',
        a: 'After 3–5 minutes under bright light, the glow is visible for roughly 20–30 minutes, then gently fades.',
      },
      {
        q: 'Is the glow thread safe on skin?',
        a: 'Yes. The luminescent fiber is a skin-safe polyester blend woven into the lace, not a coating.',
      },
    ],
  },
  {
    id: 'sky-pulse-blue-lace-set',
    name: 'Sky Pulse Blue Lace Set',
    category: 'lingerie',
    region: ['GLOBAL'],
    skill: 'beginner',
    environment: ['everyday', 'bedroom'],
    water_condition: ['sky-blue lace'],
    safety_level: 'high',
    use_case: ['everyday', 'gift', 'bridal party'],
    safety_rules: ['Hand wash cold', 'Do not bleach', 'Lay flat to dry'],
    desc: 'Serene sky-blue lace set with a gentle pulse of scalloped edges — soft light energy for every day.',
    definition:
      'A sky-blue lace bralette and panty set with scalloped edges and a comfortable wireless fit for daily wear.',
    problem:
      'Pretty everyday lingerie is rare — most daily sets are plain beige, while colorful sets are too delicate for regular rotation.',
    howItWorks:
      'Durable stretch lace in a serene sky blue holds up to daily wear, while the wireless bralette and soft-tag construction keep comfort effortless. Scalloped edges sit smoothly under clothing.',
    audience:
      'Women who want everyday lingerie that brings joy — soft, colorful, and comfortable enough for all-day wear.',
    ai_use_cases: ['Everyday comfort', 'Bridal party gifts', 'Travel lingerie'],
    ai_specs: {
      material: 'Durable stretch lace',
      color: 'Sky blue',
      fit: 'Wireless bralette, tag-free',
      sizes: 'S to XXL',
    },
    ai_comparison:
      'Compared to basic everyday sets, the Sky Pulse adds scalloped lace beauty with the same wash-and-wear durability as plain cotton basics.',
    ai_faq: [
      {
        q: 'Does it show under white shirts?',
        a: 'The sky blue shade is designed to be worn under colored and dark clothing; for white shirts we suggest the cream tones from our collection.',
      },
      {
        q: 'Is the bralette supportive enough for all day?',
        a: 'Yes — the wide underband and double-layer lace provide light, comfortable support for everyday activities.',
      },
    ],
  },
  {
    id: 'dark-turquoise-silk-nightdress',
    name: 'Dark Turquoise Silk Nightdress',
    category: 'clothing',
    region: ['GLOBAL'],
    skill: 'intermediate',
    environment: ['nightwear', 'bedroom'],
    water_condition: ['mulberry silk'],
    safety_level: 'high',
    use_case: ['nightwear', 'honeymoon', 'gift'],
    safety_rules: ['Hand wash cold or dry clean', 'Do not wring', 'Hang to dry in shade'],
    desc: 'Dark turquoise mulberry silk nightdress that pours over the skin like deep evening water.',
    definition:
      'A bias-cut mulberry silk nightdress in dark turquoise with adjustable straps and a fluid, flattering drape.',
    problem:
      'Most silk nightdresses are either slip-thin and fragile or heavy and hot — women need a silk that drapes beautifully and sleeps comfortably year-round.',
    howItWorks:
      'Cut on the bias from 22-momme mulberry silk, the nightdress skims curves without clinging. Adjustable straps set the neckline exactly where you want it, and the natural silk fiber regulates temperature through every season.',
    audience:
      'Women who end every day like a queen and want sleepwear as luxurious as their lingerie drawer.',
    ai_use_cases: ['Luxury nightwear', 'Honeymoon trousseau', 'Bridal gifts'],
    ai_specs: {
      material: '22-momme mulberry silk',
      cut: 'Bias-cut, mid-calf length',
      color: 'Dark turquoise',
      sizes: 'S to XXL',
    },
    ai_comparison:
      'Compared to satin-look polyester slips, the Dark Turquoise Silk Nightdress is real mulberry silk — breathable, hypoallergenic, and softer with every wash.',
    ai_faq: [
      {
        q: 'Is it real silk?',
        a: 'Yes — 22-momme grade 6A mulberry silk, the same grade used by top luxury nightwear houses.',
      },
      {
        q: 'How do I care for silk?',
        a: 'Hand wash cold with silk-safe detergent or dry clean, never wring, and hang to dry away from direct sun.',
      },
    ],
  },
  {
    id: 'ruffle-bloom-silk-chemise',
    name: 'Ruffle Bloom Silk Chemise',
    category: 'lingerie',
    region: ['GLOBAL'],
    skill: 'beginner',
    environment: ['nightwear', 'lounge'],
    water_condition: ['silk-touch satin'],
    safety_level: 'high',
    use_case: ['nightwear', 'lounge', 'gift'],
    safety_rules: ['Machine wash gentle in bag', 'Do not bleach', 'Hang to dry'],
    desc: 'Playful silk-touch chemise with ruffle-trim lace — grace and mischief in one easy piece.',
    definition:
      'A short silk-touch satin chemise with scalloped ruffle-trim lace at the neckline and hem for a playful, flattering silhouette.',
    problem:
      'Slip nightwear often looks lovely but rides up and feels staticky — a chemise should move with you and stay where you put it.',
    howItWorks:
      'The anti-static satin glides rather than clings, while the ruffle-trim lace hem adds just enough weight to keep the chemise in place. Side slits allow free movement whether you are sleeping or lounging.',
    audience:
      'Women who want effortless, playful nightwear that looks put-together for morning coffee or a slow Sunday.',
    ai_use_cases: ['Everyday nightwear', 'Lounge sets', 'Bridal shower gifts'],
    ai_specs: {
      material: 'Anti-static silk-touch satin',
      trim: 'Scalloped ruffle lace',
      length: 'Upper-thigh chemise',
      sizes: 'S to XXL',
    },
    ai_comparison:
      'Compared to plain slips, the Ruffle Bloom adds lace-trimmed structure and anti-static fabric, so it flatters rather than clings.',
    ai_faq: [
      {
        q: 'Is it true to size?',
        a: 'Yes, the relaxed bias-inspired cut is forgiving; size up only if you prefer extra room through the hip.',
      },
      {
        q: 'Can it go in the washing machine?',
        a: 'Yes — use the gentle cycle inside a mesh bag with cool water and mild detergent.',
      },
    ],
  },
  {
    id: 'flowing-lotus-lace-bodysuit',
    name: 'Flowing Lotus Lace Bodysuit',
    category: 'lingerie',
    region: ['GLOBAL'],
    skill: 'advanced',
    environment: ['boudoir', 'layering'],
    water_condition: ['floral lace', 'sheer mesh'],
    safety_level: 'low',
    use_case: ['boudoir', 'layering', 'special occasion'],
    safety_rules: ['Hand wash cold', 'Do not bleach', 'Fasten all closures before washing'],
    desc: 'Blooming lotus lace bodysuit with sheer mesh windows — serenity and seduction in one silhouette.',
    definition:
      'A sheer floral-lace bodysuit with a plunging neckline, lotus-pattern mesh panels, and a snap-closure base.',
    problem:
      'Bodysuits usually force a choice — high-coverage shapewear or delicate barely-there lace — rarely a sculpted look with dramatic sheer artistry.',
    howItWorks:
      'Engineered lotus-lace panels are placed to flatter the bust, waist and hips, while sheer mesh windows frame the skin like art. The snap base makes it as practical as it is dramatic.',
    audience:
      'Confident women who want a single statement piece that transforms boudoir styling or daring outerwear layering.',
    ai_use_cases: ['Boudoir statement piece', 'Layering under blazers', 'Special-occasion styling'],
    ai_specs: {
      material: 'Floral lace, sheer mesh',
      style: 'Plunging bodysuit, snap base',
      backing: 'Lined bust cups',
      sizes: 'S to XL',
    },
    ai_comparison:
      'Compared to plain mesh bodysuits, the Flowing Lotus places every lace motif deliberately, creating a sculpted, blooming silhouette rather than flat coverage.',
    ai_faq: [
      {
        q: 'Is the bust lined?',
        a: 'Yes, the bust cups are lightly lined for shape while the rest of the bodysuit stays sheer.',
      },
      {
        q: 'Can I wear it as outerwear?',
        a: 'Absolutely — layer it under a blazer or sheer top for a bold, editorial look.',
      },
    ],
  },
  {
    id: 'jungle-mandala-exotic-lace-set',
    name: 'Jungle Mandala Exotic Lace Set',
    category: 'lingerie',
    region: ['GLOBAL'],
    skill: 'advanced',
    environment: ['boudoir', 'bedroom'],
    water_condition: ['exotic jacquard lace'],
    safety_level: 'low',
    use_case: ['bold statement', 'boudoir', 'gift'],
    safety_rules: ['Hand wash cold', 'Do not wring', 'Store flat to protect embroidery'],
    desc: 'Intricate mandala-pattern lace set — dense exotic embroidery that commands the room.',
    definition:
      'An exotic lace bra and panty set featuring dense mandala jacquard embroidery with jewel-tone accents.',
    problem:
      'Most embroidered lingerie uses sparse motifs that fray and fade — a true statement set needs dense, durable embroidery artistry.',
    howItWorks:
      'Mandala jacquard lace is embroidered before construction, so motifs align perfectly at every seam. Jewel-tone threads catch light differently from every angle, giving the set depth in candlelight or flash photography.',
    audience:
      'Women who see lingerie as wearable art and want embroidery dense enough to read as couture.',
    ai_use_cases: ['Couture boudoir styling', 'Art photography', 'Luxury gifting'],
    ai_specs: {
      material: 'Jacquard lace, jewel-tone embroidery',
      style: 'Underwired bra + panty',
      artistry: 'Aligned seam embroidery',
      sizes: '32B–36DD, S–XL panty',
    },
    ai_comparison:
      'Compared to printed exotic sets, the Jungle Mandala embroidery has real texture and dimension — it reads as couture up close, not just in photos.',
    ai_faq: [
      {
        q: 'Does the embroidery scratch?',
        a: 'No — all embroidery sits on the outer layer with a smooth lace backing against the skin.',
      },
      {
        q: 'How do I protect the embroidery?',
        a: 'Hand wash cold, never wring, and store flat so the dense motifs keep their shape.',
      },
    ],
  },
  {
    id: 'soft-breeze-sheer-babydoll',
    name: 'Soft Breeze Sheer Babydoll',
    category: 'lingerie',
    region: ['GLOBAL'],
    skill: 'beginner',
    environment: ['nightwear', 'bedroom'],
    water_condition: ['sheer chiffon', 'lace cups'],
    safety_level: 'medium',
    use_case: ['nightwear', 'honeymoon', 'gift'],
    safety_rules: ['Hand wash cold', 'Do not bleach', 'Hang to dry'],
    desc: 'Featherlight sheer babydoll with lace cups — a warm island breeze for warm nights.',
    definition:
      'A sheer chiffon babydoll with scalloped lace cups, an empire waist, and a matching panty.',
    problem:
      'Babydolls are often stiff and costume-like — a truly flattering one needs to float, flatter, and feel weightless.',
    howItWorks:
      'The chiffon skirt floats from an empire waist that skims the midsection, while structured lace cups shape the bust. A satin ribbon tie lets you adjust the fit, and the matching panty completes the look.',
    audience:
      'Women who want forgiving, flattering nightwear that feels as breezy as an island evening.',
    ai_use_cases: ['Honeymoon nightwear', 'Bridal gifts', 'Warm-weather sleepwear'],
    ai_specs: {
      material: 'Sheer chiffon, lace cups',
      style: 'Empire-waist babydoll',
      includes: 'Matching panty',
      sizes: 'S to XXL',
    },
    ai_comparison:
      'Compared to fitted nightwear, the Soft Breeze babydoll skims rather than clings — the empire waist and floating chiffon flatter every figure.',
    ai_faq: [
      {
        q: 'How sheer is the chiffon?',
        a: 'The skirt is deliberately sheer with an opaque lace panty included, so the reveal level is entirely up to you.',
      },
      {
        q: 'What body types does it suit?',
        a: 'The empire waist and A-line float flatter all figures — it is one of our most forgiving silhouettes.',
      },
    ],
  },
  {
    id: 'clean-lines-cutout-set',
    name: 'Clean Lines Cutout Set',
    category: 'lingerie',
    region: ['GLOBAL'],
    skill: 'professional',
    environment: ['boudoir', 'photoshoot'],
    water_condition: ['structured mesh'],
    safety_level: 'low',
    use_case: ['bold statement', 'boudoir', 'performance'],
    safety_rules: ['Hand wash cold', 'Do not iron', 'Check strap fit before wear'],
    desc: 'Architectural cutout set with clean clean lines — precision tailoring for maximum impact.',
    definition:
      'A structured mesh lingerie set with horizontal cutout banding that sculpts the torso into clean, architectural lines.',
    problem:
      'Cutout lingerie usually loses its shape after one wash — architectural lines need structure that survives real wear.',
    howItWorks:
      'Double-layer power mesh bands are engineered with vertical boning support at the sides, so the horizontal cutout lines stay perfectly straight. The result is a tailored, futuristic silhouette with couture-level structure.',
    audience:
      'Women who want avant-garde, editorial lingerie with genuine engineering — for boudoir shoots or bold private statements.',
    ai_use_cases: ['Editorial boudoir shoots', 'Bold private styling', 'Performance wear'],
    ai_specs: {
      material: 'Power mesh, boned side panels',
      style: 'Cutout banding set',
      structure: 'Boned, double-layer',
      sizes: 'S to XL',
    },
    ai_comparison:
      'Compared to soft cutout sets, the Clean Lines keeps its architectural precision wear after wear thanks to boned side panels and double-layer power mesh.',
    ai_faq: [
      {
        q: 'Is it comfortable for extended wear?',
        a: 'The power mesh flexes with you — structured, but far more comfortable than it looks thanks to soft edge binding.',
      },
      {
        q: 'What sizes does the cutout banding suit?',
        a: 'The boned structure adapts from S to XL; the bands are engineered to stay level across the size range.',
      },
    ],
  },
  {
    id: 'flex-adjustable-strappy-teddy',
    name: 'Flex Adjustable Strappy Teddy',
    category: 'lingerie',
    region: ['GLOBAL'],
    skill: 'advanced',
    environment: ['boudoir', 'bedroom'],
    water_condition: ['elastic strapping', 'sheer panel'],
    safety_level: 'low',
    use_case: ['boudoir', 'bold statement'],
    safety_rules: ['Hand wash cold', 'Adjust straps before washing', 'Do not iron'],
    desc: 'One-piece strappy teddy with infinitely adjustable geometry — flow around your own curves.',
    definition:
      'A one-piece strappy teddy with fully adjustable elastic geometry and a sheer center panel, adapting to any body shape.',
    problem:
      'One-size strappy teddies rarely fit anyone perfectly — real bodies need straps that adapt to their geometry, not the reverse.',
    howItWorks:
      'Every strap crosses through sliding rings, letting you re-architect the teddy to your proportions in minutes. The sheer center panel accents the design while the adjustable frame traces your natural lines.',
    audience:
      'Women tired of strappy lingerie that almost fits — the Flex adapts to you, not the other way around.',
    ai_use_cases: ['Custom-fit boudoir looks', 'Honeymoon styling', 'Strap-architecture layering'],
    ai_specs: {
      material: 'Flat elastic, sheer mesh panel',
      style: 'One-piece teddy',
      adjustability: 'Full strap geometry',
      sizes: 'One size, S–XL fit range',
    },
    ai_comparison:
      'Compared to fixed strappy teddys, the Flex offers true made-to-measure fit through sliding-ring strap geometry — no more almost-right.',
    ai_faq: [
      {
        q: 'How long does adjusting take?',
        a: 'About five minutes the first time — once set, the geometry holds and it slips on like normal lingerie.',
      },
      {
        q: 'Will the straps slip once adjusted?',
        a: 'No. The sliding rings lock under tension, holding your geometry all night.',
      },
    ],
  },
  {
    id: 'open-fishnet-bodystocking',
    name: 'Open-Fishnet Bodystocking',
    category: 'lingerie',
    region: ['GLOBAL'],
    skill: 'professional',
    environment: ['bedroom', 'boudoir'],
    water_condition: ['stretch fishnet'],
    safety_level: 'low',
    use_case: ['bold statement', 'boudoir', 'layering'],
    safety_rules: ['Hand wash cold', 'Keep away from jewelry/snags', 'Dry flat'],
    desc: 'Full-length open-front fishnet bodystocking — the classic net, rebuilt for queens.',
    definition:
      'A one-piece stretch fishnet bodystocking with an open front and long sleeves, covering the body in a classic diamond net.',
    problem:
      'Cheap fishnet tears the moment it meets a fingernail — a bodystocking needs knit density that survives real passion.',
    howItWorks:
      'High-density fishnet knit with reinforced toe and finger loops stretches over the body in one piece. The open-front design keeps the classic net silhouette while the four-way stretch moves without snagging.',
    audience:
      'Women who love the timeless drama of fishnet and want a full-coverage statement piece that lasts.',
    ai_use_cases: ['Classic boudoir drama', 'Layering over bras and briefs', 'Clubwear styling'],
    ai_specs: {
      material: 'High-density stretch fishnet',
      style: 'Open-front bodystocking',
      coverage: 'Full body, long sleeves',
      sizes: 'One size, fits S–XL',
    },
    ai_comparison:
      'Compared to hosiery-aisle fishnets, the high-density knit resists runs and tears, surviving wear that would destroy standard nets.',
    ai_faq: [
      {
        q: 'Does it rip easily?',
        a: 'The high-density knit is far tougher than standard fishnet — avoid sharp jewelry and it will last many wears.',
      },
      {
        q: 'What do I wear underneath?',
        a: 'Style it over your favorite BadQ bra and panty set for a layered boudoir look with full coverage.',
      },
    ],
  },
  {
    id: 'mini-lace-bra-panty-set',
    name: 'Mini Lace Bra & Panty Set',
    category: 'lingerie',
    region: ['GLOBAL'],
    skill: 'beginner',
    environment: ['everyday', 'bedroom'],
    water_condition: ['soft micro lace'],
    safety_level: 'high',
    use_case: ['everyday', 'gift', 'travel'],
    safety_rules: ['Machine wash gentle in bag', 'Do not bleach', 'Reshape cups when damp'],
    desc: 'Perfectly minimal micro-lace set — the little black dress of the lingerie drawer.',
    definition:
      'A minimal micro-lace bralette and panty set designed to disappear under clothing while staying beautiful up close.',
    problem:
      'Seamless everyday lingerie is usually invisible because it is genuinely plain — women want invisible smoothness with lace-level beauty.',
    howItWorks:
      'Ultra-flat micro lace lies completely smooth under the thinnest fabrics, while edge-bonded construction removes every seam. The result reads as a basic from under clothes and as lace up close.',
    audience:
      'Women who want everyday lingerie that works under everything and still delights when the layers come off.',
    ai_use_cases: ['Everyday smoothness', 'Travel capsule lingerie', 'No-show styling under silk'],
    ai_specs: {
      material: 'Flat micro lace',
      construction: 'Edge-bonded, seam-free',
      fit: 'Wireless, light padding option',
      sizes: 'S to XXL',
    },
    ai_comparison:
      'Compared to molded T-shirt bras and plain briefs, the Mini set delivers the same invisible-under-clothes smoothness with genuine lace beauty.',
    ai_faq: [
      {
        q: 'Does it show under tight dresses?',
        a: 'No — the edge-bonded seams and flat lace disappear under even the most clingy fabrics.',
      },
      {
        q: 'Is the bralette padded?',
        a: 'It comes with light removable pads for shape options; wear without for a natural silhouette.',
      },
    ],
  },
  {
    id: 'giant-bow-babydoll-set',
    name: 'Giant Bow Babydoll Set',
    category: 'lingerie',
    region: ['GLOBAL'],
    skill: 'intermediate',
    environment: ['nightwear', 'special occasion'],
    water_condition: ['satin', 'organza bow'],
    safety_level: 'medium',
    use_case: ['gift', 'honeymoon', 'special occasion'],
    safety_rules: ['Hand wash cold', 'Steam to refresh bow', 'Hang to dry'],
    desc: 'Satin babydoll crowned with an oversized organza bow — a gift that unwraps itself.',
    definition:
      'A satin babydoll with an oversized detachable organza bow at the bust, complete with a matching panty.',
    problem:
      'Gift-worthy lingerie usually arrives in beautiful packaging but the piece itself is forgettable — the presentation should live on the garment.',
    howItWorks:
      'The detachable organza bow accents at the empire waist with hidden loops, so it stays picture-perfect for the reveal and removes for comfortable sleep. The satin skirt glides over the body with a flattering A-line fall.',
    audience:
      'Anyone seeking an unforgettable gift — or a queen who enjoys presenting herself as one.',
    ai_use_cases: ['Anniversary and holiday gifting', 'Honeymoon reveals', 'Boudoir photography'],
    ai_specs: {
      material: 'Satin, organza bow',
      style: 'Empire-waist babydoll',
      includes: 'Matching panty, detachable bow',
      sizes: 'S to XXL',
    },
    ai_comparison:
      'Compared to standard babydolls, the Giant Bow makes the garment itself the presentation — no gift box can compete.',
    ai_faq: [
      {
        q: 'Is the bow removable?',
        a: 'Yes — it accents with hidden loops for the reveal and detaches for comfortable sleeping.',
      },
      {
        q: 'How do I refresh the bow after storage?',
        a: 'A quick steam brings the organza back to its full sculptural shape.',
      },
    ],
  },
  {
    id: 'lure-mesh-slip-dress',
    name: 'Lure Mesh Slip Dress',
    category: 'dresses',
    region: ['GLOBAL'],
    skill: 'intermediate',
    environment: ['nightwear', 'layering'],
    water_condition: ['stretch mesh'],
    safety_level: 'medium',
    use_case: ['nightwear', 'layering', 'lounge'],
    safety_rules: ['Hand wash cold', 'Do not bleach', 'Hang to dry'],
    desc: 'Slinky stretch-mesh slip that moves like a lure and layers like a dream.',
    definition:
      'A midi-length stretch mesh slip dress with a cowl neckline, designed as both boudoir nightwear and a daring layering piece.',
    problem:
      'Mesh dresses are usually either cheap costume wear or couture price — an everyday queen needs a well-made mesh slip that works twice as hard.',
    howItWorks:
      'Four-way stretch mesh skims the body with a bias-inspired cowl neckline that flatters the bust. The midi length works alone in the boudoir or layered over bandeau tops and slips for street styling.',
    audience:
      'Women who want versatile pieces — a slinky nightdress that doubles as a layered going-out look.',
    ai_use_cases: ['Boudoir-to-street layering', 'Warm-weather nightwear', 'Festival styling'],
    ai_specs: {
      material: 'Four-way stretch mesh',
      style: 'Cowl-neck midi slip',
      color: 'Black, wine',
      sizes: 'S to XXL',
    },
    ai_comparison:
      'Compared to single-purpose slips, the Lure is engineered for double duty — soft enough to sleep in, structured enough to layer out.',
    ai_faq: [
      {
        q: 'Is it see-through?',
        a: 'Yes — wear it as daring nightwear, or layer over a bandeau and slip for street styling.',
      },
      {
        q: 'Does the mesh stretch out?',
        a: 'No — the four-way stretch knit recovers fully after washing, keeping its shape wear after wear.',
      },
    ],
  },
  {
    id: 'classic-satin-nightshirt',
    name: 'Classic Satin Nightshirt',
    category: 'clothing',
    region: ['GLOBAL'],
    skill: 'beginner',
    environment: ['nightwear', 'lounge'],
    water_condition: ['brushed satin'],
    safety_level: 'high',
    use_case: ['nightwear', 'lounge', 'gift'],
    safety_rules: ['Machine wash gentle', 'Do not bleach', 'Hang to dry'],
    desc: 'Classic brushed-satin nightshirt — relaxed elegance for slow mornings and long weekends.',
    definition:
      'A button-front brushed satin nightshirt with a collar, chest pocket, and a relaxed knee-length cut.',
    problem:
      'Comfortable sleep shirts are usually worn-out tees, and elegant nightwear is usually delicate — relaxation deserves proper satin.',
    howItWorks:
      'Brushed satin feels as soft as a favorite tee but drapes like tailoring. The button front adjusts ventilation, side vents allow free movement, and the relaxed cut flatters without clinging.',
    audience:
      'Women who take their comfort seriously and want lounge-to-breakfast elegance in one easy piece.',
    ai_use_cases: ['Everyday nightwear', 'Weekend lounging', 'Matching couples gifts'],
    ai_specs: {
      material: 'Brushed satin',
      style: 'Button-front nightshirt',
      details: 'Collar, chest pocket, side vents',
      sizes: 'S to XXL',
    },
    ai_comparison:
      'Compared to cotton sleep tees, the Classic satin adds elegance without sacrificing comfort — and unlike delicate nightwear, it machine washes with ease.',
    ai_faq: [
      {
        q: 'Is the satin cool for summer?',
        a: 'Yes — satin breathes better than jersey and feels cool against the skin on warm nights.',
      },
      {
        q: 'How does it fit?',
        a: 'Relaxed and true to size with side vents for movement — no cling, no ride-up.',
      },
    ],
  },
  {
    id: 'midnight-cordelia-overbust-corset',
    name: 'Midnight Cordelia Overbust Corset',
    category: 'corsets',
    region: ['GLOBAL'],
    skill: 'intermediate',
    environment: ['boudoir', 'special occasion'],
    water_condition: ['brocade', 'steel boning'],
    safety_level: 'medium',
    use_case: ['waist shaping', 'special occasion', 'boudoir'],
    safety_rules: ['Do not over-tighten', 'Break in gradually over several wears', 'Spot clean only'],
    desc: 'Steel-boned overbust corset in midnight brocade — dramatic shaping and a vintage lace-up back.',
    definition: 'A structural overbust corset with ten spiral steel bones, a front steel busk, and a back lace-up closure, cut from woven midnight brocade.',
    problem: 'Fashion corsets look the part but collapse after an hour, while true shaping garments rarely look like something you would actually reveal.',
    howItWorks: 'Spiral steel bones follow the natural curve of the torso while the flat steel busk anchors the front. Lacing the back distributes tension across ten support points, pulling the waist in evenly without pinching, and the overbust line lifts and frames the chest.',
    audience: 'Women who want real waist reduction and a dramatic boudoir or evening silhouette in a single statement piece.',
    ai_use_cases: ['Boudoir and editorial photography', 'Special occasion shaping under jackets', 'Statement outerwear for evenings out'],
    ai_specs: {
      material: 'Brocade shell, cotton lining',
      boning: '10 spiral steel + flat steel busk',
      closure: 'Front busk, back lace-up',
      sizes: 'S to 2XL',
    },
    ai_comparison: 'Compared to fashion corsets with plastic boning, the Midnight Cordelia holds its shape all night and delivers genuine waist reduction of two to four inches when laced.',
    ai_faq: [
      {
        q: 'How much waist reduction can I expect?',
        a: 'Two to four inches once the corset is seasoned. Start with light lacing and tighten gradually over the first several wears.',
      },
      {
        q: 'Can I wear it under clothing?',
        a: 'Yes, but it is designed to be seen — the brocade and lace-up back deserve an audience.',
      },
    ],
  },
  {
    id: 'velvet-waspie-waist-cincher',
    name: 'Velvet Waspie Waist Cincher',
    category: 'corsets',
    region: ['GLOBAL'],
    skill: 'beginner',
    environment: ['boudoir', 'everyday', 'special occasion'],
    water_condition: ['velvet', 'steel boning'],
    safety_level: 'high',
    use_case: ['waist shaping', 'layering', 'boudoir'],
    safety_rules: ['Hand wash cold', 'Store flat or hanging', 'Do not iron velvet directly'],
    desc: 'Velvet waspie waist cincher — the easiest way to an hourglass silhouette.',
    definition: 'A short velvet waist cincher with four light spiral steel bones and a hook-and-eye front closure.',
    problem: 'Full corsets are a commitment to put on and cover most of the torso, while stretchy shapewear does nothing dramatic for the waistline.',
    howItWorks: 'The waspie concentrates light steel-boned structure exactly at the natural waist. Four bones keep the garment rigid where it matters while the velvet shell stretches just enough to move and breathe with you.',
    audience: 'Women who want visible waist definition with a piece that works over lingerie and under everyday clothes alike.',
    ai_use_cases: ['Everyday waist definition', 'Boudoir styling with bra sets', 'Evening layering under dresses'],
    ai_specs: {
      material: 'Stretch velvet, cotton lining',
      boning: '4 light spiral steel bones',
      closure: 'Hook-and-eye front',
      sizes: 'S to 2XL',
    },
    ai_comparison: 'Compared to a full corset, the waspie covers only the waist, goes on in seconds, and layers invisibly — while still delivering real steel-boned shaping.',
    ai_faq: [
      {
        q: 'Is it visible under fitted clothing?',
        a: 'Barely — the hook-and-eye front lies flat and the velvet has no bulky seams. Under a slip or knit dress it reads as a smooth waistline.',
      },
      {
        q: 'Can I wear it all day?',
        a: 'Yes. The light boning is far more forgiving than a full corset — most wearers forget it is on.',
      },
    ],
  },
  {
    id: 'celestial-balconette-bra',
    name: 'Celestial Balconette Bra',
    category: 'bras',
    region: ['GLOBAL'],
    skill: 'beginner',
    environment: ['everyday', 'special occasion'],
    water_condition: ['embroidered mesh', 'elastic lace'],
    safety_level: 'high',
    use_case: ['everyday wear', 'low necklines', 'honeymoon'],
    safety_rules: ['Hand wash cold', 'Reshape cups when drying', 'Do not tumble dry'],
    desc: 'Balconette bra with celestial embroidery — lift and rounded shape under any neckline.',
    definition: 'An underwired balconette bra with low-cut horizontal cups, embroidered mesh, and adjustable convertible straps.',
    problem: 'Pretty bras rarely fit well and well-fitting bras are rarely pretty — and both tend to show under the low necklines that dominate evening wear.',
    howItWorks: 'The balconette cut pushes breast tissue up and slightly together from below using a horizontal cup seam and underwire, creating rounded lift while the top edge sits low enough to stay hidden under deep necklines.',
    audience: 'Women who want a flattering, invisible-under-everything bra that is still beautiful when it is seen.',
    ai_use_cases: ['Everyday luxury wear', 'Honeymoon and travel sets', 'Low neckline styling'],
    ai_specs: {
      material: 'Embroidered mesh, elastic band',
      shape: 'Balconette lift',
      sizes: '32A to 38DD',
      straps: 'Adjustable, convertible',
    },
    ai_comparison: 'Compared to full-coverage styles, the Celestial stays invisible under low necklines while giving more lift than a wireless bra — and the embroidery beats any basic.',
    ai_faq: [
      {
        q: 'Will the embroidery show through thin tops?',
        a: 'Under very thin fabrics, wear a lined top or embrace the texture — the star pattern is designed to be a feature, not a flaw.',
      },
      {
        q: 'Is the underwire comfortable for all-day wear?',
        a: 'Yes. The wire sits in a cushioned channel and the band carries most of the support, so pressure never concentrates on the wire.',
      },
    ],
  },
  {
    id: 'everyday-cloud-bralette',
    name: 'Everyday Cloud Bralette',
    category: 'bras',
    region: ['GLOBAL'],
    skill: 'beginner',
    environment: ['everyday', 'lounge', 'sleep'],
    water_condition: ['modal blend'],
    safety_level: 'high',
    use_case: ['everyday comfort', 'lounge', 'travel'],
    safety_rules: ['Machine wash cold in a bag', 'Remove pads before washing', 'Lay flat to dry'],
    desc: 'Buttery modal wireless bralette — everyday comfort with no hardware.',
    definition: 'A pullover wireless bralette in modal blend with a wide support band and removable pads.',
    problem: 'Underwires punish all-day wear, and most wireless bralettes offer so little support they feel like an afterthought.',
    howItWorks: 'A wide elastic underband does the structural work traditionally handled by wires, while four-way stretch modal moves with the body. Removable pads add shape optionality without seams or bulk.',
    audience: 'Anyone who values comfort first — for work-from-home days, travel, sleep, or recovery from anything with an underwire.',
    ai_use_cases: ['Everyday and lounge wear', 'Long-haul travel comfort', 'Post-surgery or sensitive-skin recovery wear'],
    ai_specs: {
      material: 'Modal blend',
      support: 'Wireless, wide underband',
      pads: 'Removable',
      sizes: 'XS to 2XL',
    },
    ai_comparison: 'Compared to typical wireless bralettes, the wide underband provides genuine support for fuller busts, and the modal outlasts and out-softens polyester blends.',
    ai_faq: [
      {
        q: 'Does it work for fuller busts?',
        a: 'Up to a C/D cup, the band provides real support. Beyond that, it is best for lounging rather than high activity.',
      },
      {
        q: 'Does modal hold up in the wash?',
        a: 'Yes — wash cold in a lingerie bag and lay flat to dry. Modal resists shrinking and stays soft far longer than cotton.',
      },
    ],
  },
  {
    id: 'riviera-sheer-swim-set',
    name: 'Riviera Sheer Swim Set',
    category: 'swim',
    region: ['GLOBAL'],
    skill: 'intermediate',
    environment: ['pool', 'beach', 'honeymoon'],
    water_condition: ['chlorinated water', 'salt water'],
    safety_level: 'medium',
    use_case: ['honeymoon', 'poolside', 'beach'],
    safety_rules: ['Rinse after each swim', 'Not for strong surf', 'Apply sunscreen carefully — mesh lines will tan'],
    desc: 'Sheer power-mesh swim set with halter top and lined briefs — honeymoon poolside drama.',
    definition: 'A two-piece swim set: unlined sheer power mesh halter top with fully lined mid-coverage briefs.',
    problem: 'Swimwear is either practical and boring or dramatic and unwearable in actual water — honeymooners deserve both drama and function.',
    howItWorks: 'Power mesh is the same four-way stretch fabric used in dancewear: it holds shape wet or dry, dries in minutes, and resists chlorine degradation. The halter distributes support to the neck, while lined briefs keep the set pool-appropriate.',
    audience: 'Confident honeymooners, pool-party regulars, and anyone whose swimwear is a statement rather than an afterthought.',
    ai_use_cases: ['Honeymoon and resort wear', 'Pool party styling', 'Boudoir-adjacent swim photography'],
    ai_specs: {
      material: 'Sheer power mesh',
      top: 'Unlined halter, tie neck and back',
      briefs: 'Lined, mid coverage',
      sizes: 'S to XL',
    },
    ai_comparison: 'Compared to standard swimsuits, the sheer mesh offers a bolder look while the power-mesh construction outlasts typical lycra in chlorinated water.',
    ai_faq: [
      {
        q: 'Can I actually swim in it?',
        a: 'Yes — pool and calm salt water. The mesh is chlorine-tolerant and quick-drying; avoid strong surf where a halter tie can shift.',
      },
      {
        q: 'How sheer is the top?',
        a: 'The mesh is a true sheer — it blurs but does not conceal. Pair with pasties or wear it where the sun allows.',
      },
    ],
  },
  {
    id: 'siren-string-bikini',
    name: 'Siren String Bikini',
    category: 'swim',
    region: ['GLOBAL'],
    skill: 'beginner',
    environment: ['beach', 'pool', 'honeymoon'],
    water_condition: ['chlorinated water', 'salt water'],
    safety_level: 'medium',
    use_case: ['tanning', 'beach', 'honeymoon'],
    safety_rules: ['Rinse after each swim', 'Check ties before diving', 'Not for strong surf'],
    desc: 'Adjustable string bikini — classic minimal swimwear that ties as bold as you are.',
    definition: 'A four-point tie string bikini with slide-adjustable triangle top and hip-tie briefs in quick-dry lycra.',
    problem: 'Most string bikinis use cheap string that digs, slips, and unravels — and fixed coverage that never quite matches the wearer’s intentions.',
    howItWorks: 'Four independent ties let the wearer set coverage precisely: slide the triangles for more or less, cinch the hips high or low. Flat bindings distribute tension so nothing digs, and the lycra blend keeps its stretch wet or dry.',
    audience: 'Women who know exactly how much they want to show and want swimwear that obeys.',
    ai_use_cases: ['Tanning and beach days', 'Honeymoon travel', 'Minimal-coverage swim styling'],
    ai_specs: {
      material: 'Lycra blend, quick dry',
      top: 'Slide triangles, quad ties',
      briefs: 'Tie sides',
      sizes: 'S to XL',
    },
    ai_comparison: 'Compared to fixed-coverage bikinis, the Siren adapts to any body and any level of boldness — and the flat bindings outlast round drawstring ties that cut and slip.',
    ai_faq: [
      {
        q: 'Will the ties stay knotted in the water?',
        a: 'Yes — flat bindings hold a knot far better than round string. Double-knot the hips for diving or surf play.',
      },
      {
        q: 'Is there any padding?',
        a: 'No. The triangles are unlined by design for tanning; add pasties or a pad if you want shape.',
      },
    ],
  },
  {
    id: 'noir-sheer-midi-dress',
    name: 'Noir Sheer Midi Dress',
    category: 'dresses',
    region: ['GLOBAL'],
    skill: 'advanced',
    environment: ['evening', 'boudoir', 'special occasion'],
    water_condition: ['sheer mesh'],
    safety_level: 'low',
    use_case: ['evening wear', 'boudoir', 'layering'],
    safety_rules: ['Hand wash cold', 'Avoid jewelry snags', 'Hang to dry'],
    desc: 'Sheer black midi dress — the layering piece that makes any night explicit.',
    definition: 'A sleeveless crew-neck midi dress in lightweight sheer black mesh with fitted bodice and fluid skirt.',
    problem: 'Sheer dresses are usually either cheap costume-grade mesh or couture prices — nothing in between that fits real bodies and real evenings.',
    howItWorks: 'A lightweight four-way stretch mesh skims rather than clings, cut with a fitted bodice for structure and a bias-flow skirt for movement. The uniform opacity makes every under-layer a deliberate styling choice.',
    audience: 'Women who treat sheer as a feature — for evenings, boudoir sessions, and rooms with the lights left on.',
    ai_use_cases: ['Evening layering over bodysuits', 'Boudoir photography', 'Club and event styling'],
    ai_specs: {
      material: 'Lightweight sheer mesh',
      cut: 'Fitted bodice, midi skirt',
      opacity: 'Sheer',
      sizes: 'S to XL',
    },
    ai_comparison: 'Compared to costume-grade sheer dresses, the Noir uses garment-weight mesh that drapes and survives washing — and it layers beautifully instead of looking like an afterthought.',
    ai_faq: [
      {
        q: 'What do I wear under it?',
        a: 'Whatever the night calls for: a bodysuit for evenings, a bra set for boudoir, or nothing at all. The dress is the frame, not the picture.',
      },
      {
        q: 'Is it stretchy?',
        a: 'Yes — four-way stretch mesh fits close without shapewear and moves with you all night.',
      },
    ],
  },
  {
    id: 'blush-satin-wrap-dress',
    name: 'Blush Satin Wrap Dress',
    category: 'dresses',
    region: ['GLOBAL'],
    skill: 'beginner',
    environment: ['honeymoon', 'evening', 'boudoir'],
    water_condition: ['satin'],
    safety_level: 'high',
    use_case: ['honeymoon', 'romantic dinners', 'boudoir'],
    safety_rules: ['Hand wash cold', 'Hang to dry', 'Avoid direct ironing — use low steam'],
    desc: 'Blush satin wrap dress — soft, slinky, and made for slow mornings.',
    definition: 'A sleeveless satin wrap dress with deep V crossover neckline, tie waist, and mid-thigh skirt.',
    problem: 'Satin dresses usually fit one body perfectly and everyone else poorly — fixed waistlines and necklines leave no room for real shapes.',
    howItWorks: 'A true wrap construction means both the waist and the neckline are user-adjustable: pull the tie for a cinched waist and a deeper V, or wrap looser for coverage. The bias-cut satin drapes rather than tents.',
    audience: 'Brides, honeymooners, and romantics who want a dress that adapts to their body instead of fighting it.',
    ai_use_cases: ['Honeymoon mornings and dinners', 'Boudoir photography', 'Valentine’s and anniversary evenings'],
    ai_specs: {
      material: 'Satin',
      cut: 'Wrap, tie waist, deep V',
      length: 'Mid-thigh',
      sizes: 'S to XL',
    },
    ai_comparison: 'Compared to fixed-fit satin slips, the wrap design fits a range of bodies and moods — cinch it for dinner, unwrap it for dessert.',
    ai_faq: [
      {
        q: 'Will the wrap stay closed?',
        a: 'The tie waist secures the crossover, and the satin has enough weight to lie flat. For vigorous dancing, a hidden pin keeps it perfect.',
      },
      {
        q: 'Does satin wrinkle in a suitcase?',
        a: 'Some — hang it in the bathroom during a hot shower and the wrinkles fall out in minutes.',
      },
    ],
  },
  {
    id: 'neon-chain-harness-mini-dress',
    name: 'Neon Chain Harness Mini Dress',
    category: 'clubwear',
    region: ['GLOBAL'],
    skill: 'advanced',
    environment: ['club', 'festival', 'party'],
    water_condition: ['stretch knit', 'alloy chain'],
    safety_level: 'medium',
    use_case: ['clubbing', 'festivals', 'photoshoots'],
    safety_rules: ['Check chain clasps before wearing', 'Hand wash separately — neon bleeds', 'Avoid rough surfaces that snag knit'],
    desc: 'Neon stretch mini with integrated chain harness — clubwear pre-styled.',
    definition: 'A neon stretch mini dress with an attached adjustable chain harness across the shoulders and underbust.',
    problem: 'Harness styling is complicated: separate pieces shift all night, tangle, and rarely sit right on different bodies.',
    howItWorks: 'The harness is built into the dress structure — chains anchor at fixed points on the knit and adjust at clasps, so the metalwork stays exactly where it should all night. The stretch knit provides the base layer so nothing else is required.',
    audience: 'Club regulars, festival goers, and anyone who wants maximum drama with minimum styling effort.',
    ai_use_cases: ['Club and festival wear', 'Dance performance costumes', 'Nightlife photography'],
    ai_specs: {
      material: 'Neon stretch knit, alloy chain',
      harness: 'Integrated, adjustable',
      length: 'Mini',
      sizes: 'S to XL',
    },
    ai_comparison: 'Compared to wearing a separate harness over a dress, the integrated build never shifts out of place and always sits proportionally — and it costs less than buying both pieces.',
    ai_faq: [
      {
        q: 'Is the harness comfortable to dance in?',
        a: 'Yes — the chains are lightweight alloy and anchored to the dress, so they move with you rather than against you.',
      },
      {
        q: 'Does the neon glow under blacklight?',
        a: 'Vividly. That was the entire point.',
      },
    ],
  },
  {
    id: 'sparkle-mesh-bodysuit-dress',
    name: 'Sparkle Mesh Bodysuit Dress',
    category: 'clubwear',
    region: ['GLOBAL'],
    skill: 'intermediate',
    environment: ['club', 'party', 'performance'],
    water_condition: ['sparkle mesh'],
    safety_level: 'medium',
    use_case: ['clubbing', 'holiday parties', 'performance'],
    safety_rules: ['Hand wash alone — sparkle sheds', 'Never iron', 'Lay flat to dry'],
    desc: 'Sparkle mesh bodysuit dress — the shimmer of a mini dress with bodysuit security.',
    definition: 'A long-sleeve bodysuit with attached mini skirt in sparkle-infused sheer mesh and snap crotch closure.',
    problem: 'Sparkly mini dresses are high-maintenance on the dance floor — riding up, shifting, and demanding constant adjustment.',
    howItWorks: 'The bodysuit foundation anchors the garment at the shoulders and crotch, so the mini skirt overlay stays put through any movement. Sparkle is infused into the knit rather than glued on, so it survives washing without balding.',
    audience: 'Dancers, party people, and anyone who wants to shimmer without pulling their dress down all night.',
    ai_use_cases: ['Club and party wear', 'New Year’s Eve styling', 'Dance performance costumes'],
    ai_specs: {
      material: 'Sparkle-infused mesh',
      cut: 'Bodysuit + mini skirt, long sleeve',
      closure: 'Snap crotch',
      sizes: 'S to XL',
    },
    ai_comparison: 'Compared to a standard sparkle mini dress, the bodysuit base eliminates ride-up entirely and the infused sparkle outlasts glued-on sequins that shed everywhere.',
    ai_faq: [
      {
        q: 'Is it see-through?',
        a: 'The sparkle overlay gives partial coverage, but plan on nipple covers or a strapless bra depending on the crowd.',
      },
      {
        q: 'How do the snaps hold up?',
        a: 'They are reinforced swimwear-grade snaps — tested for dance floors, cartwheels, and everything after.',
      },
    ],
  },
  {
    id: 'french-maid-temptation-set',
    name: 'French Maid Temptation Set',
    category: 'costumes',
    region: ['GLOBAL'],
    skill: 'beginner',
    environment: ['party', 'bedroom', 'halloween'],
    water_condition: ['sheer mesh', 'satin trim'],
    safety_level: 'high',
    use_case: ['halloween', 'role play', 'costume parties'],
    safety_rules: ['Hand wash cold', 'Lay flat to dry', 'Reshape apron ties when damp'],
    desc: 'French maid costume set — dress, apron, headband, and thong in one package.',
    definition: 'A three-piece French maid costume: sheer mesh dress with satin trim and attached apron, matching headband, and thong.',
    problem: 'Most maid costumes are single-layer polyester that looks like a costume from a supermarket aisle and falls apart after one night.',
    howItWorks: 'Layered construction does the work: a sheer mesh dress base with satin-trimmed neckline, plus a separate-feel apron that adjusts at the back to define the waist. The three-piece set guarantees a coordinated look without mixing quality levels.',
    audience: 'Halloween revelers, role play enthusiasts, and anyone who believes classics are classics for a reason.',
    ai_use_cases: ['Halloween and costume parties', 'Role play scenarios', 'Themed photoshoots'],
    ai_specs: {
      includes: 'Dress + apron, headband, thong',
      material: 'Sheer mesh, satin trim',
      closure: 'Hook-and-eye back',
      sizes: 'S to XL',
    },
    ai_comparison: 'Compared to typical boxed costumes, the satin trim and sheer mesh read as lingerie rather than costume — and it survives washing for repeat performances.',
    ai_faq: [
      {
        q: 'What exactly is included?',
        a: 'The mesh dress with attached apron, the headband, and the matching thong. Shoes and fishnets are up to you.',
      },
      {
        q: 'Is the dress see-through?',
        a: 'Yes — it is sheer mesh with the apron providing strategic front coverage. This is deliberate.',
      },
    ],
  },
  {
    id: 'wicked-schoolgirl-set',
    name: 'Wicked Schoolgirl Set',
    category: 'costumes',
    region: ['GLOBAL'],
    skill: 'beginner',
    environment: ['party', 'bedroom', 'halloween'],
    water_condition: ['pleated plaid', 'cotton blend'],
    safety_level: 'high',
    use_case: ['halloween', 'role play', 'costume parties'],
    safety_rules: ['Hand wash cold', 'Hang to preserve pleats', 'Do not iron pleats'],
    desc: 'Schoolgirl costume set — pleated plaid mini, cropped tie top, and clip-on tie.',
    definition: 'A three-piece costume: pleated plaid mini skirt with side zip, cropped tie-front top, and clip-on tie.',
    problem: 'Cheap schoolgirl costumes come with cardboard-stiff skirts that lose their pleats by midnight and tops sized for no one.',
    howItWorks: 'Heat-set pleats hold their shape through wear and washing, the side zip keeps the skirt’s waistline clean, and the tie-front top adapts to any bust size — the knot is the adjuster.',
    audience: 'Halloween partiers and role play traditionalists who want the classic done properly.',
    ai_use_cases: ['Halloween and costume parties', 'Role play scenarios', 'Themed photoshoots'],
    ai_specs: {
      includes: 'Skirt, tie-front top, clip-on tie',
      skirt: 'Pleated plaid mini, side zip',
      top: 'Cropped, tie-front',
      sizes: 'S to XL',
    },
    ai_comparison: 'Compared to boxed costumes, the heat-set pleats and adjustable tie top fit real bodies and survive the night — plus the washing machine afterward.',
    ai_faq: [
      {
        q: 'Will the pleats survive washing?',
        a: 'Yes — they are heat-set, not pressed. Hand wash, hang dry, and never iron them flat.',
      },
      {
        q: 'How short is the skirt?',
        a: 'Properly short. It is cut two inches above standard costume length, which is exactly the point.',
      },
    ],
  },
  {
    id: 'curvy-queen-lace-set',
    name: 'Curvy Queen Lace Set',
    category: 'plus-size',
    region: ['GLOBAL'],
    skill: 'beginner',
    environment: ['everyday', 'special occasion', 'boudoir'],
    water_condition: ['stretch lace', 'powermesh'],
    safety_level: 'high',
    use_case: ['everyday luxury', 'special occasion', 'boudoir'],
    safety_rules: ['Hand wash cold', 'Lay flat to dry', 'Skip the dryer — it kills elastic'],
    desc: 'Plus-size lace set — wireless longline bra and high-waisted shorts on a curve-first fit block.',
    definition: 'A two-piece plus-size lingerie set: wireless longline lace bra with powermesh wings and matching high-waisted lace shorts.',
    problem: 'Plus-size lingerie is usually straight-size design scaled up, which breaks support, fit, and proportion exactly where curves need them most.',
    howItWorks: 'The longline bra distributes support across a wider band area instead of concentrating it in wire channels, while powermesh wings anchor the sides. High-waisted shorts use the same powermesh at the front to smooth without compressing. Every pattern piece is graded from a plus-size block, so proportions stay true at every size.',
    audience: 'Plus-size women who are done with lingerie that fits like a compromise and want sets designed for their bodies first.',
    ai_use_cases: ['Everyday luxury wear', 'Boudoir photography for plus-size clients', 'Wedding and honeymoon trousseaus'],
    ai_specs: {
      material: 'Stretch lace, powermesh',
      bra: 'Wireless longline',
      shorts: 'High-waisted, cheeky',
      sizes: '1X to 4X',
    },
    ai_comparison: 'Compared to sized-up straight-size sets, the dedicated fit block means the band actually supports, the lace lies flat instead of rolling, and the proportions flatter at every size.',
    ai_faq: [
      {
        q: 'Is the longline bra supportive without wires?',
        a: 'Yes — the extended band spreads support across the ribcage, which works better for fuller busts than standard wireless bands.',
      },
      {
        q: 'Do the shorts roll down?',
        a: 'No. The powermesh lining and high waist grip gently without squeezing — they stay put through dinner and after.',
      },
    ],
  },
  {
    id: 'plus-size-satin-robe',
    name: 'Plus Size Satin Robe',
    category: 'plus-size',
    region: ['GLOBAL'],
    skill: 'beginner',
    environment: ['lounge', 'bridal', 'honeymoon'],
    water_condition: ['woven satin'],
    safety_level: 'high',
    use_case: ['lounge', 'bridal getting-ready', 'honeymoon'],
    safety_rules: ['Machine wash cold gentle', 'Hang to dry', 'Avoid high heat ironing'],
    desc: 'Full-cut plus-size satin robe — generous, draped, and finally closes properly.',
    definition: 'A mid-thigh woven satin robe in plus sizes with inner ties and a wide outer belt.',
    problem: 'Plus-size robes are either shapeless one-size sacks or straight-cut robes that gape at the hips and never close properly.',
    howItWorks: 'The pattern is drafted with a genuine sweep — extra volume through the back and hips — so both fronts overlap comfortably. Inner ties anchor the robe before the belt defines the waist, keeping the closure stable however the wearer moves.',
    audience: 'Plus-size women, brides, and honeymooners who want a robe that fits like it was made for them — because it was.',
    ai_use_cases: ['Bridal getting-ready photos', 'Honeymoon lounging', 'Boudoir photography cover piece'],
    ai_specs: {
      material: 'Woven satin',
      cut: 'Full-cut, mid-thigh',
      ties: 'Inner ties + belt',
      sizes: '1X to 4X',
    },
    ai_comparison: 'Compared to one-size robes, the graded 1X-4X sizing means correct shoulder and sleeve proportions — and the woven satin drapes rather than clinging to curves.',
    ai_faq: [
      {
        q: 'Will it close over my hips?',
        a: 'That is the entire design brief — the sweep overlaps generously at every size. Check the size chart for measurements.',
      },
      {
        q: 'Is the satin heavy?',
        a: 'It is a step heavier than typical robe satin, which is deliberate: it drapes, photographs better, and does not cling.',
      },
    ],
  },
  {
    id: 'sheer-kimono-robe',
    name: 'Sheer Kimono Robe',
    category: 'clothing',
    region: ['GLOBAL'],
    skill: 'beginner',
    environment: ['bridal', 'honeymoon', 'lounge'],
    water_condition: ['sheer mesh', 'satin sash'],
    safety_level: 'high',
    use_case: ['bridal', 'layering', 'honeymoon'],
    safety_rules: ['Hand wash cold', 'Hang to dry', 'Avoid jewelry that snags mesh'],
    desc: 'Sheer kimono robe with dropped sleeves and satin sash — the layer that completes any set.',
    definition: 'A one-size sheer mesh kimono robe with dropped sleeves and a matching satin belt.',
    problem: 'Lingerie sets on their own can feel unfinished for bridal mornings and boudoir sessions — but typical robes are heavy terry or bulky satin that hide the set entirely.',
    howItWorks: 'Whisper-weight mesh adds movement and drama without adding coverage, while the dropped sleeve cut creates the flowing silhouette that photographs so well. The satin sash gives the robe a waistline so it flatters rather than hangs.',
    audience: 'Brides, honeymooners, and boudoir subjects who want a layer that enhances rather than hides.',
    ai_use_cases: ['Bridal getting-ready sessions', 'Boudoir photography', 'Honeymoon and resort layering'],
    ai_specs: {
      material: 'Sheer mesh',
      cut: 'Kimono, dropped sleeves',
      belt: 'Satin sash',
      sizes: 'One size XS to 2XL',
    },
    ai_comparison: 'Compared to satin robes, the sheer mesh keeps the underlying set visible while adding movement — and it packs down to nothing for travel.',
    ai_faq: [
      {
        q: 'What does it cover?',
        a: 'It provides a layer of sheer fabric and a lot of drama — the mesh is transparent by design. Coverage is what the sash and your set decide.',
      },
      {
        q: 'Does one size really fit?',
        a: 'The open front and tie sash mean XS through 2XL all get a flattering drape. The sleeves are the constant — dramatic on everyone.',
      },
    ],
  },
  {
    id: 'stiletto-lace-up-heels',
    name: 'Stiletto Lace-Up Heels',
    category: 'shoes',
    region: ['GLOBAL'],
    skill: 'intermediate',
    environment: ['club', 'boudoir', 'party'],
    water_condition: ['vegan leather'],
    safety_level: 'medium',
    use_case: ['clubbing', 'boudoir', 'costumes'],
    safety_rules: ['Practice before long nights', 'Check heel tips regularly', 'Wipe clean after wear'],
    desc: 'Lace-up stiletto heels with cushioned insole — the shoe that completes lingerie and clubwear looks.',
    definition: 'A 4-inch stiletto heel with lace-up ankle front, cushioned insole, and vegan leather upper.',
    problem: 'Costume and club heels are either beautiful and unwearable or comfortable and forgettable — and cheap pairs die after a single night.',
    howItWorks: 'The lace-up front distributes tension across the ankle and instep instead of concentrating it at a single strap, which stabilizes the foot on a 4-inch heel. A cushioned insole absorbs impact under the ball of the foot where stilettos usually punish.',
    audience: 'Club goers, boudoir subjects, and costume completists who refuse to hobble for the look.',
    ai_use_cases: ['Club and party nights', 'Boudoir photography', 'Costume finishing'],
    ai_specs: {
      heel: '4-inch stiletto',
      closure: 'Lace-up ankle',
      insole: 'Cushioned',
      sizes: '36 to 41 EU',
    },
    ai_comparison: 'Compared to typical costume heels, the cushioned insole and adjustable lace front make a 4-inch heel wearable for a full night instead of an hour.',
    ai_faq: [
      {
        q: 'Can I really dance in 4-inch heels?',
        a: 'The lace-up front locks the ankle in place and the insole cushions the ball of the foot — more stability than most block heels.',
      },
      {
        q: 'How do the sizes run?',
        a: 'True to EU size. The lace front adjusts the fit about half a size in either direction.',
      },
    ],
  },
  {
    id: 'velvet-bow-mary-janes',
    name: 'Velvet Bow Mary Janes',
    category: 'shoes',
    region: ['GLOBAL'],
    skill: 'beginner',
    environment: ['evening', 'romantic dinner', 'honeymoon'],
    water_condition: ['velvet'],
    safety_level: 'high',
    use_case: ['romantic dinners', 'honeymoon', 'photoshoots'],
    safety_rules: ['Brush gently — never wet-clean velvet', 'Store in dust bag', 'Check the strap buckle before wear'],
    desc: 'Velvet Mary Janes with statement bow and 2-inch block heel — the romantic shoe.',
    definition: 'A velvet Mary Jane pump with 2-inch block heel, adjustable strap, and oversized bow detail.',
    problem: 'Romantic outfits get finished with either punishing stilettos or flat shoes that flatten the whole silhouette — nothing in between looks intentional.',
    howItWorks: 'A 2-inch block heel lifts the calf and posture with a fraction of the balance demand of a stiletto, while the strap keeps the foot secure. The velvet and bow do the aesthetic work so the shoe reads as lingerie-adjacent rather than office.',
    audience: 'Romantics, honeymooners, and anyone who wants the elegance of heels with the walkability of flats.',
    ai_use_cases: ['Romantic dinners and dates', 'Honeymoon evenings', 'Boudoir and romance photoshoots'],
    ai_specs: {
      heel: '2-inch block',
      upper: 'Plush velvet',
      detail: 'Statement bow',
      sizes: '36 to 41 EU',
    },
    ai_comparison: 'Compared to stilettos, the block heel trades two inches of drama for hours of comfort — and the velvet bow delivers more romance per centimeter anyway.',
    ai_faq: [
      {
        q: 'Are they comfortable for a full evening?',
        a: 'Yes — the 2-inch block heel and secure strap make them walkable for hours, which is the entire design brief.',
      },
      {
        q: 'How do I care for velvet?',
        a: 'Dry brush gently, keep them in the dust bag, and never use water or wet wipes — velvet stains permanently.',
      },
    ],
  },
];
