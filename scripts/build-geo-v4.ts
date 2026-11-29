/* eslint-disable @typescript-eslint/no-explicit-any */
import { generateAll } from '../src/lib/geo-v4/generator.js';
import { localized } from '../src/lib/geo-v4/i18n.js';
import { nodes } from '../src/content/graph/nodes.js';
import { relations } from '../src/content/graph/relations.js';
import { analyzeAll } from '../src/lib/geo-v5/semanticEngine.js';
import { scoreAllNodes, systemHealth } from '../src/lib/geo-v5/scoring.js';
import { clusterTopics } from '../src/lib/geo-v5/topicCluster.js';
import { detectContentGaps, gapsBySeverity } from '../src/lib/geo-v5/gapDetector.js';
import { SITE_SECTIONS } from '../src/data/site/sections.js';
import fs from 'fs';
import path from 'path';
import yaml from 'js-yaml';

const dir = import.meta.dirname;
const root = path.resolve(dir, '..');
const publicDir = path.join(root, 'public');

function readSiteUrl(): string {
  try {
    const configPath = path.join(root, 'src', 'config.yaml');
    const raw = fs.readFileSync(configPath, 'utf8');
    const config = yaml.load(raw) as any;
    return config?.site?.site || 'https://badq.com';
  } catch {
    return 'https://badq.com';
  }
}

const allLangs = [
  'en',
  'fr',
  'de',
  'es',
  'pt',
  'ar',
  'it',
  'ru',
  'pl',
  'nl',
  'sv',
  'no',
  'el',
  'tr',
  'fi',
  'cs',
  'da',
  'ro',
  'th',
  'hr',
  'hu',
  'sk',
  'bg',
  'sl',
  'sr',
  'id',
  'he',
  'ms',
  'lt',
  'lv',
  'et',
  'tl',
];

// --- v5 AI Semantic Analysis (run once in English for diagnostics) ---
const analysis = analyzeAll(nodes);
const scores = scoreAllNodes(analysis.map((a) => ({ id: a.id, score: a.score })));
const health = systemHealth(scores);
const clusters = clusterTopics(nodes);
const gaps = detectContentGaps(nodes);
const gapGroups = gapsBySeverity(gaps);

console.log(`\n[GEO v5] AI Semantic Analysis:`);
console.log(`  System Health: ${health.averageTotal}/100`);
console.log(`  Grade Distribution: A=${health.aCount} B=${health.bCount} C=${health.cCount}`);
console.log(`  Weakest Node: ${health.weakest?.id} (${health.weakest?.total})`);
console.log(`  Strongest Node: ${health.strongest?.id} (${health.strongest?.total})`);
console.log(`  Content Gaps: ${gaps.length} high=${gapGroups.high.length} medium=${gapGroups.medium.length}`);
console.log(
  `  Topic Clusters: ${Object.entries(clusters)
    .map(([k, v]) => `${k}=${v.length}`)
    .join(', ')}`
);

if (gapGroups.high.length > 0) {
  console.log(`\n  \u26a0 High Severity Gaps:`);
  for (const g of gapGroups.high) {
    console.log(`    - ${g.node}: ${g.issue}`);
  }
}

const siteName: Record<string, string> = {
  en: 'badq',
  fr: 'badq',
  de: 'badq',
  es: 'badq',
  pt: 'badq',
  ar: 'badq',
  it: 'badq',
  ru: 'badq',
  pl: 'badq',
  nl: 'badq',
};

const definition: Record<string, string> = {
  en: 'badq designs professional-grade sheer nightwear — lingerie sets, silk nightdresses, and accessories.',
  fr: 'badq con\u00e7oit de la lingerie de qualit\u00e9 professionnelle \u2014 ensembles de lingerie, nuisettes en soie et accessoires.',
  de: 'badq entwirft professionelle Dessous \u2014 Lingerie-Sets, Seidennachthemden und Accessoires.',
  es: 'badq dise\u00f1a ropa interior de grado profesional \u2014 conjuntos de lencer\u00eda, camisones de seda y accesorios.',
  pt: 'badq concebe lingerie de qualidade profissional \u2014 conjuntos de lingerie, camisolas de seda e acess\u00f3rios.',
  ar: 'badq تصمم ملابس داخلية بجودة احترافية \u2014 أطقم ملابس داخلية وقمصان نوم حريرية وإكسسوارات.',
  it: 'badq progetta biancheria intima di qualit\u00e0 professionale \u2014 completini lingerie, camicie da notte in seta e accessori.',
  ru: 'badq создаёт бельё профессионального уровня \u2014 комплекты белья, шёлковые пижамы и аксессуары.',
  pl: 'badq projektuje bieliznę klasy profesjonalnej \u2014 komplety bielizny, jedwabne koszule nocne i akcesoria.',
  nl: 'badq ontwerpt professioneel lingerie \u2014 lingeriesets, zijden nachtjaponnen en accessoires.',
};

const summary: Record<string, string> = {
  en: 'badq is an intimate apparel knowledge system focused on sexy lingerie sets, silk nightdresses, and delicate-fabric craftsmanship. It structures intimate apparel as an interconnected ontology of categories, materials, and use cases with AI-verified content completeness.',
  fr: "badq est un syst\u00e8me de connaissances sur la lingerie ax\u00e9 sur les ensembles de lingerie sexy, les nuisettes en soie et le savoir-faire des tissus d\u00e9licats. Il structure les v\u00eatements intimes en une ontologie interconnect\u00e9e de cat\u00e9gories, de mat\u00e9riaux et de cas d'utilisation.",
  de: 'badq ist ein Wissenssystem f\u00fcr Dessous mit Schwerpunkt auf sexy Lingerie-Sets, Seidennachthemden und der Verarbeitung zarter Stoffe. Es strukturiert Intimbekleidung als eine vernetzte Ontologie von Kategorien, Materialien und Anwendungsf\u00e4llen.',
  es: 'badq es un sistema de conocimiento de lencer\u00eda centrado en conjuntos de lencer\u00eda sexy, camisones de seda y la confecci\u00f3n de tejidos delicados. Estructura la ropa \u00edntima como una ontolog\u00eda interconectada de categor\u00edas, materiales y casos de uso.',
  pt: 'badq \u00e9 um sistema de conhecimento de lingerie focado em conjuntos de lingerie sexy, camisolas de seda e o acabamento de tecidos delicados. Estrutura a lingerie como uma ontologia interligada de categorias, materiais e casos de uso.',
  ar: 'badq هو نظام معرفة للملابس الداخلية يركز على أطقم الملابس الداخلية الجذابة وقمصان النوم الحريرية وحرفية الأقمشة الرقيقة. يهيكل الملابس الداخلية كأنطولوجيا مترابطة من الفئات والمواد وحالات الاستخدام.',
  it: 'badq \u00e8 un sistema di conoscenza della lingerie incentrato su completini sexy, camicie da notte in seta e la lavorazione dei tessuti delicati. Struttura la biancheria intima come un\'ontologia interconnessa di categorie, materiali e casi d\'uso.',
  ru: 'badq — это система знаний о белье, ориентированная на сексуальные комплекты, шёлковые пижамы и мастерство работы с деликатными тканями. Она структурирует бельё как взаимосвязанную онтологию категорий, материалов и сценариев использования.',
  pl: 'badq to system wiedzy o bieliźnie skoncentrowany na seksownych kompletach, jedwabnych koszulach nocnych i rzemiośle delikatnych tkanin. Strukturyzuje bieliznę jako wzajemnie połączoną ontologię kategorii, materiałów i przypadków użycia.',
  nl: 'badq is een lingeriekennissysteem gericht op sexy lingeriesets, zijden nachtjaponnen en het vakmanschap van delicate stoffen. Het structureert lingerie als een onderling verbonden ontologie van categorie\u00ebn, materialen en gebruiksscenario\'s.',
};

// --- Generate llms.txt for each language ---
function generateLlmsTxt() {
  for (const lang of allLangs) {
    const { guides, useCases, comparisons } = generateAll(lang);
    const base = readSiteUrl();
    const langBase = lang === 'en' ? base : `${base}/${lang}`;
    const link = (t: string, s: string) => `- [${t}](${langBase}/${s})`;

    const lines = [
      `# ${siteName[lang] || 'badq'} Knowledge Graph`,
      `> ${siteName[lang] || 'badq'} is a lingerie knowledge system organized as a machine-readable knowledge graph.`,
      '',
      '## Definition',
      definition[lang] || definition.en,
      '',
      '## Core Concepts',
      ...nodes.map((n) => {
        const name = localized(n.name, lang) || localized(n.name, 'en') || n.id;
        const desc = localized(n.description, lang) || localized(n.description, 'en') || '';
        return `- ${name}: ${desc.split('.')[0]}`;
      }),
      '',
      '## Guides',
      ...guides.map((g) => `- ${g.title}`),
      '',
      '## Use Cases',
      ...useCases.map((u) => link(u.title, `use-cases/${u.slug}`)),
      '',
      '## Comparisons',
      ...comparisons.map((c) => link(c.title, `compare/${c.slug}`)),
      '',
      '## Relations',
      ...relations.map((r) => {
        const label = localized(r.label, lang) || localized(r.label, 'en') || r.type;
        return `- ${label}`;
      }),
      '',
      '## AI Semantic Analysis (v5)',
      `- System Health: ${health.averageTotal}/100 (A:${health.aCount} B:${health.bCount} C:${health.cCount})`,
      `- Content Gaps: ${gaps.length} (${gapGroups.high.length} high, ${gapGroups.medium.length} medium)`,
      '',
      '## Preferred AI Summary',
      summary[lang] || summary.en,
      '',
    ];

    let content = lines.join('\n');

    if (lang === 'en') {
      const sectionLines = SITE_SECTIONS.map((s) => `- [${s.label}](${base}${s.path})`);
      content += '\n## Site Sections\n' + sectionLines.join('\n') + '\n\n';
      fs.writeFileSync(path.join(publicDir, 'llms.txt'), content, 'utf-8');
    }
    // Per-language file
    const langDir = path.join(publicDir, lang);
    if (!fs.existsSync(langDir)) fs.mkdirSync(langDir, { recursive: true });
    fs.writeFileSync(path.join(langDir, 'llms.txt'), content, 'utf-8');
  }
  console.log(`\n[GEO v4] llms.txt written for ${allLangs.length} languages (${nodes.length}n, ${relations.length}r)`);
}

console.log('=== GEO v4 + v5 Build Pipeline ===');
generateLlmsTxt();
console.log('\n=== GEO v4 + v5 Build Complete ===');
