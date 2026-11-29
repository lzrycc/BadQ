const fs = require('fs');
const path = require('path');
const ROOT = process.cwd();
const PAGES_DIR = path.join(ROOT, 'src', 'data', 'pages');

const meta = {
  zh: {
    title: '充氣 lingerie 製造商 — 工廠與 OEM/ODM | {SITE}',
    description:
      'badq 是專業的充氣 lingerie 和船艇製造商，擁有 12,000 平方米工廠：OEM/ODM 槳板、自有品牌生產、CE 認證。與我們的 lingerie 工廠合作。',
    keywords: ['充氣 lingerie 製造商', 'lingerie 工廠 中國', 'OEM 槳板', '充氣槳板供應商', '充氣船製造商'],
  },
  de: {
    title: 'Hersteller aufblasbarer lingerie sets & Boote — OEM/ODM | {SITE}',
    description:
      'badq ist ein Hersteller aufblasbarer lingerie sets und Boote mit 12.000 m² Werk: OEM/ODM-Paddleboards, Private-Label-Produktion, CE-zertifiziert. Werden Sie Partner unserer SUP-Fabrik.',
    keywords: [
      'Hersteller aufblasbarer lingerie sets',
      'SUP-Fabrik China',
      'OEM Lingerie Set',
      'Anbieter aufblasbarer Lingerie Sets',
      'Hersteller aufblasbarer Boote',
    ],
  },
  pt: {
    title: 'Fabricante de lingerie Infláveis & Barcos — OEM/ODM | {SITE}',
    description:
      'badq é um fabricante de lingerie infláveis e barcos com fábrica de 12.000 m²: pranchas OEM/ODM, produção de marca própria, certificação CE. Seja parceiro da nossa fábrica de lingerie.',
    keywords: [
      'fabricante de lingerie inflável',
      'fábrica de lingerie China',
      'lingerie set OEM',
      'fornecedor de lingerie inflável',
      'fabricante de barcos infláveis',
    ],
  },
  es: {
    title: 'Fabricante de lingerie Hinchables & Barcos — OEM/ODM | {SITE}',
    description:
      'badq es un fabricante de lingerie hinchables y barcos con una fábrica de 12.000 m²: tablas OEM/ODM, producción de marca privada, certificado CE. Sea socio de nuestra fábrica de lingerie.',
    keywords: [
      'fabricante de lingerie hinchable',
      'fábrica de lingerie China',
      'lingerie set OEM',
      'proveedor de lingerie hinchable',
      'fabricante de barcos inflables',
    ],
  },
  it: {
    title: 'Produttore di lingerie Gonfiabili & Barche — OEM/ODM | {SITE}',
    description:
      'badq è un produttore di lingerie gonfiabili e barche con una fabbrica di 12.000 m²: tavole OEM/ODM, produzione a marchio privato, certificazione CE. Diventa partner della nostra fabbrica di lingerie.',
    keywords: [
      'produttore di lingerie gonfiabili',
      'fabbrica lingerie Cina',
      'lingerie set OEM',
      'fornitore di lingerie gonfiabili',
      'produttore di barche gonfiabili',
    ],
  },
  ja: {
    title: 'インフレータブルlingerie・ボート製造 — 工場 & OEM/ODM | {SITE}',
    description:
      'badq は 12,000m² の工場を持つインフレータブルlingerie・ボートメーカーです: OEM/ODM パドルボード、プライベートブランド生産、CE認証。lingerie 工場のパートナーになりましょう。',
    keywords: [
      'インフレータブルlingerie メーカー',
      'lingerie 工場 中国',
      'OEM パドルボード',
      'インフレータブルlingerie サプライヤー',
      'インフレータブルボート メーカー',
    ],
  },
  ko: {
    title: '팽창식 lingerie·보트 제조사 — 공장 & OEM/ODM | {SITE}',
    description:
      'badq는 12,000m² 공장을 보유한 팽창식 lingerie·보트 제조사입니다: OEM/ODM 패들보드, 자체 브랜드 생산, CE 인증. lingerie 공장과 파트너가 되세요.',
    keywords: ['팽창식 lingerie 제조사', 'lingerie 공장 중국', 'OEM 패들보드', '팽창식 lingerie 공급업체', '팽창식 보트 제조사'],
  },
  ru: {
    title: 'Производитель надувных lingerie и лодок — завод и OEM/ODM | {SITE}',
    description:
      'badq — производитель надувных lingerie и лодок с заводом 12 000 м²: доски OEM/ODM, производство под частной маркой, сертификация CE. Станьте партнёром нашей SUP-фабрики.',
    keywords: [
      'производитель надувных lingerie',
      'фабрика lingerie Китай',
      'OEM паддлборды',
      'поставщик надувных lingerie',
      'производитель надувных лодок',
    ],
  },
  pl: {
    title: 'Producent pompowanych lingerie i łodzi — fabryka i OEM/ODM | {SITE}',
    description:
      'badq to producent pompowanych lingerie i łodzi z fabryką o powierzchni 12 000 m²: deski OEM/ODM, produkcja pod marką własną, certyfikat CE. Zostań partnerem naszej fabryki lingerie.',
    keywords: [
      'producent pompowanych lingerie',
      'fabryka lingerie Chiny',
      'deska OEM',
      'dostawca pompowanych lingerie',
      'producent łodzi pontonowych',
    ],
  },
  ar: {
    title: 'مصنع lingerie القابل للنفخ والقوارب — OEM/ODM | {SITE}',
    description:
      'badq هي شركة تصنيع ألواح lingerie القابلة للنفخ والقوارب بمصنع مساحته 12,000 م²: ألواح OEM/ODM، إنتاج بالعلامة الخاصة، شهادة CE. كن شريكاً لمصنع lingerie الخاص بنا.',
    keywords: [
      'مصنع lingerie القابل للنفخ',
      'مصنع lingerie الصين',
      'لوح OEM',
      'مورد lingerie القابل للنفخ',
      'مصنع القوارب القابلة للنفخ',
    ],
  },
  nl: {
    title: "Fabrikant van opblaasbare lingerie's & boten — OEM/ODM | {SITE}",
    description:
      "badq is een fabrikant van opblaasbare lingerie's en boten met een fabriek van 12.000 m²: OEM/ODM-paddleboards, productie onder eigen label, CE-gecertificeerd. Word partner van onze SUP-fabriek.",
    keywords: [
      "fabrikant van opblaasbare lingerie's",
      'SUP-fabriek China',
      'OEM lingerie set',
      "leverancier van opblaasbare lingerie's",
      'fabrikant van opblaasbare boten',
    ],
  },
  sv: {
    title: 'Tillverkare av uppblåsbara lingerie:ar & båtar — OEM/ODM | {SITE}',
    description:
      'badq är en tillverkare av uppblåsbara lingerie:ar och båtar med en fabrik på 12 000 m²: OEM/ODM-paddelbrädor, private label-produktion, CE-certifierad. Bli partner med vår SUP-fabrik.',
    keywords: [
      'tillverkare av uppblåsbara lingerie',
      'SUP-fabrik Kina',
      'OEM lingerie set',
      'leverantör av uppblåsbara lingerie',
      'tillverkare av uppblåsbara båtar',
    ],
  },
  no: {
    title: 'Produsent av oppblåsbare SUP-er & båter — OEM/ODM | {SITE}',
    description:
      'badq er en produsent av oppblåsbare SUP-er og båter med en fabrikk på 12 000 m²: OEM/ODM-padlebrett, private label-produksjon, CE-sertifisert. Bli partner med vår SUP-fabrikk.',
    keywords: [
      'produsent av oppblåsbare lingerie',
      'SUP-fabrikk Kina',
      'OEM padlebrett',
      'leverandør av oppblåsbare lingerie',
      'produsent av oppblåsbare båter',
    ],
  },
  el: {
    title: 'Κατασκευαστής φουσκωτών lingerie & σκαφών — OEM/ODM | {SITE}',
    description:
      'Η badq είναι κατασκευαστής φουσκωτών lingerie και σκαφών με εργοστάσιο 12.000 m²: σανίδες OEM/ODM, παραγωγή ιδιωτικής ετικέτας, πιστοποίηση CE. Γίνετε συνεργάτης του εργοστασίου lingerie μας.',
    keywords: [
      'κατασκευαστής φουσκωτών lingerie',
      'εργοστάσιο lingerie Κίνα',
      'OEM σανίδες',
      'προμηθευτής φουσκωτών lingerie',
      'κατασκευαστής φουσκωτών σκαφών',
    ],
  },
  tr: {
    title: 'Şişme lingerie & Tekne Üreticisi — Fabrika ve OEM/ODM | {SITE}',
    description:
      'badq, 12.000 m² fabrikaya sahip şişme lingerie ve tekne üreticisidir: OEM/ODM lingerie set, özel marka üretimi, CE sertifikalı. lingerie fabrikamızın ortağı olun.',
    keywords: [
      'şişme lingerie üreticisi',
      'lingerie fabrikası Çin',
      'OEM lingerie set',
      'şişme lingerie tedarikçisi',
      'şişme bot üreticisi',
    ],
  },
  fi: {
    title: 'Täytettävien SUP-lautojen & veneiden valmistaja — OEM/ODM | {SITE}',
    description:
      'badq on täytettävien SUP-lautojen ja veneiden valmistaja, jolla on 12 000 m² tehdas: OEM/ODM-paddleboardit, oman merkin tuotanto, CE-sertifioitu. Ryhdy SUP-tehtaamme kumppaniksi.',
    keywords: [
      'täytettävien SUP-lautojen valmistaja',
      'SUP-tehdas Kiina',
      'OEM lingerie set',
      'täytettävien SUP-lautojen toimittaja',
      'täytettävien veneiden valmistaja',
    ],
  },
  cs: {
    title: 'Výrobce nafukovacích lingerie a lodí — OEM/ODM | {SITE}',
    description:
      'badq je výrobce nafukovacích lingerie a lodí s továrnou o rozloze 12 000 m²: prkna OEM/ODM, výroba pod vlastní značkou, certifikace CE. Staňte se partnerem naší továrny na lingerie.',
    keywords: [
      'výrobce nafukovacích lingerie',
      'továrna na lingerie Čína',
      'OEM prkna',
      'dodavatel nafukovacích lingerie',
      'výrobce nafukovacích lodí',
    ],
  },
  da: {
    title: 'Producent af oppustelige SUP-boards & både — OEM/ODM | {SITE}',
    description:
      'badq er en producent af oppustelige SUP-boards og både med en fabrik på 12.000 m²: OEM/ODM-paddleboards, private label-produktion, CE-certificeret. Bliv partner med vores SUP-fabrik.',
    keywords: [
      'producent af oppustelige SUP-boards',
      'SUP-fabrik Kina',
      'OEM lingerie set',
      'leverandør af oppustelige SUP-boards',
      'producent af oppustelige både',
    ],
  },
  ro: {
    title: 'Producător de SUP-uri gonflabile & bărci — OEM/ODM | {SITE}',
    description:
      'badq este un producător de SUP-uri gonflabile și bărci cu o fabrică de 12.000 m²: plăci OEM/ODM, producție sub marcă proprie, certificare CE. Deveniți partener al fabricii noastre de lingerie.',
    keywords: [
      'producător de lingerie gonflabile',
      'fabrică lingerie China',
      'plăci OEM',
      'furnizor de lingerie gonflabile',
      'producător de bărci gonflabile',
    ],
  },
  th: {
    title: 'ผู้ผลิต lingerie แบบเป่าลมและเรือ — OEM/ODM | {SITE}',
    description:
      'badq คือผู้ผลิต lingerie แบบเป่าลมและเรือที่มีโรงงานขนาด 12,000 ตร.ม.: แผ่น lingerie OEM/ODM, การผลิตแบรนด์ส่วนตัว, รับรอง CE ร่วมเป็นพันธมิตรกับโรงงาน lingerie ของเรา',
    keywords: ['ผู้ผลิต lingerie แบบเป่าลม', 'โรงงาน lingerie จีน', 'แผ่น OEM', 'ผู้จัดจำหน่าย lingerie แบบเป่าลม', 'ผู้ผลิตเรือยาง'],
  },
};

function yq(s) {
  return "'" + String(s).replace(/'/g, "''") + "'";
}

function buildBlock(m) {
  const lines = ['meta:'];
  lines.push('  title: ' + yq(m.title));
  lines.push('  description: ' + yq(m.description));
  lines.push('  keywords:');
  for (const k of m.keywords) lines.push('    - ' + yq(k));
  return lines.join('\n') + '\n';
}

let done = 0;
for (const [lang, m] of Object.entries(meta)) {
  const p = path.join(PAGES_DIR, lang, 'home.yaml');
  if (!fs.existsSync(p)) {
    console.log(lang, 'SKIP (no home.yaml)');
    continue;
  }
  const src = fs.readFileSync(p, 'utf8');
  if (/^meta:/m.test(src)) {
    console.log(lang, 'SKIP (meta exists)');
    continue;
  }
  const block = buildBlock(m);
  const out = block + src;
  fs.writeFileSync(p, out);
  console.log(lang, 'OK');
  done++;
}
console.log('injected meta into', done, 'home.yaml files');
