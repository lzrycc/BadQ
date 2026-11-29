export type ProductCategorySlug =
  | 'lingerie-sets'
  | 'babydolls-slips'
  | 'teddies-bodysuits'
  | 'silk-nightwear'
  | 'garters-hosiery'
  | 'bodystockings'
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
    category: 'garters-hosiery',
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
    category: 'garters-hosiery',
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
    category: 'lingerie-sets',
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
    category: 'lingerie-sets',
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
    category: 'lingerie-sets',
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
    category: 'lingerie-sets',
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
    category: 'lingerie-sets',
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
    category: 'silk-nightwear',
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
    category: 'babydolls-slips',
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
    category: 'teddies-bodysuits',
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
    category: 'lingerie-sets',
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
    category: 'babydolls-slips',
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
    category: 'lingerie-sets',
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
    category: 'teddies-bodysuits',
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
    category: 'bodystockings',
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
    category: 'lingerie-sets',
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
    category: 'babydolls-slips',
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
    category: 'babydolls-slips',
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
    category: 'silk-nightwear',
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
];
