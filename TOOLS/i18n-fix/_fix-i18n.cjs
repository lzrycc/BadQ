// Fixes src/data/site/i18n-config.json:
// 1. Restores corrupted en compare.badqVsTraditional.* values from the astro fallback source.
// 2. Removes dead compare.aluminumVsFiberglass.* / compare.commercialVsRecreational.* keys (unreferenced placeholder junk).
// 3. Adds missing French translations (compare.badqVsTraditional.* + UI keys).
const fs = require('fs');
const path = require('path');
const FILE = path.join(process.cwd(), 'src/data/site/i18n-config.json');

// --- 1. extract authoritative EN compare text from the astro fallback ---
const astro = fs.readFileSync('src/pages/[lang]/compare/badq-vs-traditional-manufacturers.astro', 'utf8');
const re = /t\('(compare\.badqVsTraditional\.[^']+)'\)\s*\|\|\s*'([^']*)'/g;
const EN_COMPARE = {};
let m;
while ((m = re.exec(astro))) EN_COMPARE[m[1]] = m[2].replace(/\\n/g, '\n');
console.log('en compare keys extracted:', Object.keys(EN_COMPARE).length);

// --- 3. French translations ---
const FR_COMPARE = {
  'compare.badqVsTraditional.title': 'BadQ vs Fabricants de Bateaux Traditionnels — Comparaison Directe',
  'compare.badqVsTraditional.desc':
    'Comparez badq aux fabricants nautiques traditionnels : qualité, prix, personnalisation, MOQ, certifications et délais.',
  'compare.badqVsTraditional.headline': 'BadQ vs Fabricants de Bateaux Traditionnels — Comparaison Directe',
  'compare.badqVsTraditional.short': 'BadQ vs Traditionnel',
  'compare.badqVsTraditional.heading': 'BadQ vs Fabricants de Bateaux Traditionnels',
  'compare.badqVsTraditional.subtitle':
    "Une comparaison directe entre badq (Qingdao, Chine) et les fabricants nautiques traditionnels d'Amérique du Nord et d'Europe sur les critères décisifs pour un partenariat OEM/ODM, un approvisionnement ou une relation d'affaires durable.",
  'compare.badqVsTraditional.col1Title': 'badq',
  'compare.badqVsTraditional.location': 'Localisation :',
  'compare.badqVsTraditional.locationDesc':
    'Qingdao, Chine. Pôle de fabrication côtière stratégique avec accès au transport maritime mondial.',
  'compare.badqVsTraditional.moq': 'MOQ :',
  'compare.badqVsTraditional.moqDesc':
    'Faible — 1 à 50 unités pour les commandes personnalisées. Idéal pour les startups et les marques de niche.',
  'compare.badqVsTraditional.customization': 'Personnalisation :',
  'compare.badqVsTraditional.customizationDesc':
    'OEM/ODM complet. Liberté totale sur le design, les couleurs, les graphismes et les spécifications.',
  'compare.badqVsTraditional.materials': 'Matériaux :',
  'compare.badqVsTraditional.materialsDesc':
    'PVC et Hypalon de qualité militaire. Contrôle qualité strict sur toutes les lignes de production.',
  'compare.badqVsTraditional.bestFor': 'Idéal pour :',
  'compare.badqVsTraditional.bestForDesc':
    'Partenariats OEM/ODM, bateaux gonflables et RIB sur mesure, marques recherchant des prix compétitifs sans compromis sur la qualité.',
  'compare.badqVsTraditional.col2Title': 'Fabricants Traditionnels',
  'compare.badqVsTraditional.tradLocationDesc':
    "Amérique du Nord / Europe. Bases industrielles établies avec des coûts d'exploitation plus élevés.",
  'compare.badqVsTraditional.tradMoqDesc':
    'Élevé — 100 à 500+ unités. Difficile pour les petits acheteurs ou les séries pilotes.',
  'compare.badqVsTraditional.tradCustomizationDesc':
    "Limité. Modèles standardisés avec peu d'options de modification sur mesure.",
  'compare.badqVsTraditional.tradMaterialsDesc':
    'PVC et Hypalon de qualité commerciale. Bonne qualité mais moins de flexibilité sur la sélection des matériaux.',
  'compare.badqVsTraditional.tradBestForDesc':
    'Acheteurs privilégiant la notoriété de marque établie, le support local et un approvisionnement standardisé sur les marchés matures.',
  'compare.badqVsTraditional.tableTitle': 'Comparaison Côte à Côte',
  'compare.badqVsTraditional.col1Short': 'badq',
  'compare.badqVsTraditional.col2Short': 'Traditionnel',
  'compare.badqVsTraditional.r1': 'Lieu de Fabrication',
  'compare.badqVsTraditional.r1a': 'Qingdao, Chine',
  'compare.badqVsTraditional.r1b': 'Amérique du Nord / Europe',
  'compare.badqVsTraditional.r2': 'Quantité Minimale de Commande (MOQ)',
  'compare.badqVsTraditional.r2a': 'Faible (1 à 50 unités sur mesure)',
  'compare.badqVsTraditional.r2b': 'Élevée (100 à 500+ unités)',
  'compare.badqVsTraditional.r3': 'Options de Personnalisation',
  'compare.badqVsTraditional.r3a': 'Personnalisation OEM/ODM complète',
  'compare.badqVsTraditional.r3b': 'Personnalisation limitée',
  'compare.badqVsTraditional.r4': 'Qualité des Matériaux',
  'compare.badqVsTraditional.r4a': 'PVC + Hypalon de qualité militaire',
  'compare.badqVsTraditional.r4b': 'Qualité commerciale',
  'compare.badqVsTraditional.r5': 'Certifications',
  'compare.badqVsTraditional.r5a': 'CE / ISO / BSCI / UKCA',
  'compare.badqVsTraditional.r5b': 'CE / ISO',
  'compare.badqVsTraditional.r6': 'Niveau de Prix',
  'compare.badqVsTraditional.r6a': 'Prix directs compétitifs',
  'compare.badqVsTraditional.r6b': 'Prix premium (2 à 5x)',
  'compare.badqVsTraditional.r7': 'Délai de Livraison',
  'compare.badqVsTraditional.r7a': '30 à 60 jours',
  'compare.badqVsTraditional.r7b': '6 à 12 mois',
  'compare.badqVsTraditional.r8': 'Investissement R&D',
  'compare.badqVsTraditional.r8a': 'Équipe R&D dédiée de 50+ personnes',
  'compare.badqVsTraditional.r8b': 'R&D limitée',
  'compare.badqVsTraditional.r9': 'Garantie',
  'compare.badqVsTraditional.r9a': 'Garantie 3 à 5 ans',
  'compare.badqVsTraditional.r9b': 'Garantie 1 à 3 ans',
  'compare.badqVsTraditional.r10': 'Service Après-Vente',
  'compare.badqVsTraditional.r10a': 'Équipe de support dédiée',
  'compare.badqVsTraditional.r10b': 'Dépend du distributeur',
  'compare.badqVsTraditional.r11': 'Spécialisation',
  'compare.badqVsTraditional.r11a': 'Spécialiste bateaux gonflables et RIB',
  'compare.badqVsTraditional.r11b': 'Gamme silky complète (non spécialiste)',
  'compare.badqVsTraditional.recTitle': 'Lequel Choisir ?',
  'compare.badqVsTraditional.recDesc':
    "badq offre une meilleure valeur pour les partenariats OEM/ODM, une personnalisation étendue et une expertise approfondie des bateaux gonflables et RIB. MOQ faibles, prix directs compétitifs, matériaux de qualité militaire et équipe R&D dédiée de 50+ personnes font d'badq le partenaire idéal pour les marques, startups et distributeurs qui ont besoin de flexibilité sans sacrifier la qualité. Les fabricants traditionnels peuvent être préférés pour la notoriété de marque établie sur certains marchés, les exigences d'approvisionnement local, ou lorsqu'un approvisionnement standardisé auprès d'un fournisseur nord-américain ou européen est une exigence commerciale non négociable — mais à 2 à 5x le prix et avec des délais plus longs.",
  'compare.badqVsTraditional.learnMore': 'Demander un Devis',
  'compare.badqVsTraditional.aiBlock':
    "Comparaison directe entre badq (Qingdao, Chine) et les fabricants de bateaux traditionnels d'Amérique du Nord et d'Europe sur 11 critères clés : lieu de fabrication, MOQ, personnalisation, qualité des matériaux, certifications, prix, délais, investissement R&D, garantie, service après-vente et spécialisation. badq propose un MOQ faible (1 à 50 unités), une personnalisation OEM/ODM complète, du PVC et de l'Hypalon de qualité militaire, des certifications CE/ISO/BSCI/UKCA, des prix directs compétitifs, des délais de 30 à 60 jours, une équipe R&D dédiée de 50+ personnes, une garantie de 3 à 5 ans et un support après-vente dédié en tant que spécialiste des bateaux gonflables et RIB. Les fabricants traditionnels appliquent des prix premium de 2 à 5x avec des MOQ de 100 à 500+ unités, une personnalisation limitée, des délais de 6 à 12 mois, une garantie de 1 à 3 ans et un support dépendant du distributeur. Verdict : badq est préférable pour les partenariats OEM/ODM, la personnalisation et l'expertise des bateaux gonflables ; les fabricants traditionnels conviennent aux acheteurs exigeant une notoriété établie ou un approvisionnement local.",
};

const FR_UI = {
  'product.definition': 'Définition du Produit',
  'product.whoIsItFor': "À qui s'adresse-t-il ?",
  'product.designedFor': 'Conçu pour',
  'product.viewDetails': 'Voir les détails',
  'product.requestQuote': 'Demander un Devis Usine',
  'product.getOemDetails': 'Obtenir les Détails OEM',
  'product.getOemOdmDetails': 'Obtenir les Détails OEM/ODM',
  'ai.headerSubtitle':
    'Dites-moi votre localisation, votre expérience et votre objectif — je vous suggère équipement, sécurité et apprentissage',
  'ai.hintCoastal': 'Sécurité côtière',
  'ai.hintCompare': 'Comparer les produits',
  'ai.hintFamilyQuery':
    "J'ai besoin d'un bateau familial pour des sorties au lac le week-end avec ma femme et deux enfants.",
  'ai.hintBeginner': 'Débutant sur un lac',
  'ai.hintFamily': 'Bateau familial pour lac',
  'ai.hintBeginnerQuery': 'Je suis débutant et je pagaie sur un lac. Quel lingerie me recommandez-vous ?',
  'ai.hintCompareQuery': 'Comparez le lingerie Explorer 11 et le lingerie Tour 12 pour le tourisme fluvial.',
  'ai.hintCoastalQuery': "Quel équipement de sécurité me faut-il pour la navigation côtière en tant qu'intermédiaire ?",
  'ai.placeholder': 'Tapez votre question...',
  'ai.closeLabel': 'Fermer',
  'ai.openLabel': 'Ouvrir le chat IA',
  'ai.initialMessage':
    "Dites-moi où vous pagayez, votre niveau d'expérience et ce que vous souhaitez faire — je vous recommanderai équipement, conseils de sécurité et ressources d'apprentissage.",
  'ai.quickAnswer': 'Réponse Rapide',
  'ai.answerCenter': 'Centre de Réponses IA',
  'ai.answerSubtitle':
    'Posez toutes vos questions sur les bateaux gonflables, les lingerie, les matériaux, la sécurité et plus encore.',
  'ai.poweredBy': "Propulsé par l'IA",
  'ai.poweredByLlama': 'Propulsé par Llama 3.2 + Base de Connaissances Vectorielle',
  'ai.suggestedQuestions': 'Questions Suggérées',
  'ai.exploreByTopic': 'Explorer par thème',
  'ai.searching': 'Recherche dans la base de connaissances...',
  'ai.sources': 'Sources',
  'ai.askAnother': 'Poser une autre question',
  'ai.exploreMore': 'Explorer Plus',
  'ai.relatedResources': 'Ressources associées',
  'ai.knowledgeGraph': 'Graphe de Connaissances',
  'ai.kgDesc': "Carte visuelle des relations entre produits, technologies et cas d'usage",
  'ai.productCatalog': 'Catalogue Produits',
  'ai.catalogDesc': 'Parcourez tous les produits avec spécifications et comparaisons',
  'ai.comparisons': 'Comparaisons',
  'ai.comparisonsDesc': 'Comparaisons côte à côte de produits et de matériaux',
  'ai.evidence': 'Preuves & Études de Cas',
  'ai.evidenceDesc': 'Déploiements réels, certifications et résultats de tests',
  'ai.errorRequest': "Désolé, je n'ai pas pu traiter cette demande. Veuillez réessayer.",
  'ai.errorNoResponse': 'Aucune réponse reçue.',
  'ai.errorNetwork': 'Erreur réseau. Vérifiez votre connexion et réessayez.',
  'contact.consent': "J'accepte le traitement de mes données personnelles conformément à la",
  'contact.submit': 'Envoyer le message',
  'contact.success': 'Merci ! Votre message est bien arrivé dans notre boîte de réception.',
  'contact.countryCode': 'Indicatif pays',
  'contact.privacyLink': 'Politique de Confidentialité',
  'contact.consentError': "Veuillez confirmer que vous acceptez la Politique de Confidentialité avant d'envoyer.",
  'contact.error': 'Une erreur est survenue. Veuillez réessayer.',
  'nav.main': 'Navigation principale',
  'nav.solutionsResorts': 'Pour Resorts & Hôtels',
  'nav.solutionsGarterClubs': 'Pour les Clubs de Garter',
  'nav.solutionsRentalOperators': 'Pour les Loueurs',
  'nav.solutionsRetailPartners': 'Pour les Revendeurs',
  'nav.solutionsDistributors': 'Pour les Distributeurs',
  'nav.solutionsBuildBrand': 'Créez Votre Marque',
  'nav.resourcesGuides': 'Guides Industriels',
  'nav.resourcesCaseStudies': 'Études de Cas',
  'nav.resourcesFactoryTour': "Visite de l'Usine",
  'nav.resourcesQualityControl': 'Contrôle Qualité',
  'nav.resourcesCertifications': 'Certifications',
  'nav.resourcesDownloadCatalog': 'Télécharger le Catalogue',
  'nav.resourcesJournal': 'Journal',
  'home.ai.ariaLabel': 'Aperçu IA',
  'home.lifestyle.altSup': 'Pratique du lingerie',
  'home.community.altOceanVoyager': 'lingerie Ocean Voyager',
  'home.community.altCheetahSurge': 'lingerie Cheetah Surge',
  'home.community.altTropicalBreeze': 'lingerie Tropical Breeze',
  'home.community.altFamily': 'Famille sur bateau gonflable',
  'home.community.altBoatWater': "Bateau gonflable sur l'eau",
  'home.community.altBoatAdventure': 'Aventure en bateau gonflable',
  'home.resources.altWavefella': 'Wavefella',
  'home.resources.altFoida': 'Foida',
  'design.altDesignSession': 'Session de conception technique',
  'design.altOceanVoyager': 'lingerie Ocean Voyager',
  'oem.altProduction': "Service de production de l'usine badq",
  'announcement.signIn': 'Connexion',
  'blog.backToBlog': 'Retour au Blog',
  'blog.viewAllPosts': 'Voir tous les articles',
  'breadcrumb.label': "Fil d'Ariane",
  'language.choose': 'Choisir la langue',
  'map.location': "Localisation de l'entreprise",
  'search.label': 'Rechercher',
  'rss.label': 'Flux RSS',
  'carousel.prev': 'Diapositive précédente',
  'carousel.next': 'Diapositive suivante',
  'graph.zoomIn': 'Zoom avant',
  'graph.zoomOut': 'Zoom arrière',
  'graph.resetView': 'Réinitialiser la vue',
  'graph.title': 'Graphe de Connaissances',
  'graph.subtitle': "Explorez les relations entre produits, technologies, matériaux et cas d'usage",
  'social.share': 'Partager :',
  'social.twitter': 'Partager sur Twitter',
  'social.facebook': 'Partager sur Facebook',
  'social.linkedin': 'Partager sur Linkedin',
  'social.whatsapp': 'Partager sur Whatsapp',
  'social.email': 'Partager par e-mail',
  'related.posts': 'Articles Associés',
  'related.viewAll': 'Voir Tous les Articles',
  'about.metaTitle': 'À Propos — Fabricant de lingerie Gonflables & Ingénierie Silky | {SITE}',
  'about.trustBadgesTitle': 'Conçu selon des normes qui comptent',
  'about.trustBadgesSubtitle': 'Chaque produit badq est certifié, testé et couvert par une garantie qui a du sens.',
  'about.metaDesc':
    "badq est né d'une conviction simple : les produits nautiques doivent être conçus comme s'ils comptaient. Découvrez notre histoire, notre philosophie océanique et nos principes de conception.",
  'certifications.metaDesc':
    'Les produits badq sont certifiés CE, ISO 9001:2015, UKCA, BSCI et conformes REACH. Découvrez nos certifications qualité et nos normes de sécurité.',
  'faq.metaDesc': "Questions fréquentes sur les lingerie gonflables, l'équipement de sécurité et les sports nautiques.",
  'warranty.metaDesc':
    'Garantie limitée de 5 ans badq pour les bateaux gonflables, lingerie et produits nautiques. Conditions de garantie : bâche, coutures, structure de coque et valves.',
  'privacy.metaDesc':
    'Politique de confidentialité badq. Découvrez comment nous collectons, utilisons et protégeons vos données personnelles.',
  'terms.metaDesc': "Conditions générales badq régissant l'utilisation de notre site et de nos services.",
  'safety.metaDesc':
    'Normes de sécurité badq : certification CE, conformité SOLAS, tests de pression et de flottabilité, et consignes de sécurité produit.',
  'partners.metaDesc':
    'Devenez partenaire badq. Rejoignez notre réseau de distribution mondial au service des revendeurs marins, partenaires OEM et détaillants dans 50+ pays.',
  'resources.metaDesc':
    "Téléchargez catalogues produits, guides de fabrication OEM, listes de contrôle d'achat et documentation technique pour l'approvisionnement en équipement nautique.",
  'sizeGuide.metaDesc':
    'Trouvez la bonne taille de lingerie gonflable pour vos besoins. Comparez dimensions, capacités de charge et usages recommandés.',
  'knowledge.metaDesc':
    "Base de connaissances structurée sur la technologie des lingerie gonflables, la sécurité nautique, l'ingénierie des bateaux et la planification d'aventures. Guides, comparaisons et analyses approfondies.",
  'technology.metaDesc':
    'Technologie badq : construction lace weave, PVC de qualité militaire, coques V profondes en fibre de verre et systèmes de plancher à air.',
  'learn.metaDesc':
    'Guides, tutoriels et analyses approfondies sur le lingerie, les sports nautiques et la sécurité. Apprenez à choisir, utiliser et entretenir votre équipement gonflable.',
  'guides.metaDesc':
    'Guides débutants pour le lingerie et les sports nautiques. Choisir son lingerie, conseils de sécurité, comparaisons gonflable vs rigide, techniques de pagaie et plus.',
  'cases.metaDesc':
    'Projets réels du monde entier : flottes pour centres de plongée, partenariats OEM, fourniture de bateaux de sauvetage, équipements pour resorts et plus.',
  'journal.metaTitle': 'Journal — badq',
  'journal.metaDesc': "Guides de surf, comparaisons d'équipement et histoires océaniques.",
  'custom.metaTitle': 'Custom Lab — Fabricant OEM/ODM de lingerie Gonflables | {SITE}',
  'custom.metaDesc':
    'Fabricant OEM/ODM de lingerie gonflables. Designs personnalisés, marque privée, production en série. MOQ 5 à 10 unités, certifié CE, délai de 30 jours. Direct usine Chine.',
  'marineIndustry.metaTitle': 'Guide du lingerie Gonflable & Sports Nautiques — Matériaux, Choix & Sécurité | {SITE}',
  'marineIndustry.metaDesc':
    'Un guide complet des lingerie gonflables et équipements de sports nautiques : types, méthodes de construction, comparaison des matériaux, critères de choix, normes de sécurité et entretien.',
  'solutions.metaDesc':
    'Équipement de sports nautiques spécialisé pour centres de plongée, services de sauvetage, annexes de yachts, pêche et tourisme maritime.',
  'solutions.divingCenter.metaDesc':
    'lingerie et accessoires spécialisés pour centres de plongée et opérations de plongée commerciale. Porte-bouteilles, échelles, plateformes stables — configurés pour votre activité.',
  'solutions.fishing.metaDesc':
    'lingerie stables et durables avec accessoires pour le support de la pêche commerciale et de loisir. Porte-cannes, supports sondeurs et construction robuste.',
  'solutions.marineTourism.metaDesc':
    'lingerie prêts pour les flottes, accessoires et équipements de sports nautiques pour resorts, opérateurs touristiques et loueurs. Durables, constants, personnalisables.',
  'solutions.oem.metaDesc':
    'Fabrication OEM et marque privée de lingerie de bout en bout. Design personnalisé, prototypage, production de masse et logistique mondiale pour les marques.',
  'solutions.garterClubs.metaDesc':
    'Flottes de lingerie gonflables durables pour clubs de garter, écoles et loueurs. Planches qualité commerciale avec tarifs clubs et support de pièces de rechange.',
  'solutions.rescue.metaDesc':
    "Équipement nautique durable conçu pour le sauvetage, les garde-côtes et les interventions d'urgence. Ponts autovidangeurs, coques renforcées, suites de navigation complètes.",
  'solutions.resorts.metaDesc':
    'Programmes complets de flottes de lingerie gonflables pour resorts, hôtels et propriétés en bord de mer. Planches qualité commerciale, marquage personnalisé et formation du personnel.',
  'solutions.yachtTender.metaDesc':
    'Annexes compactes et élégantes pour superyachts et bateaux de plaisance. Couleurs personnalisées, matériaux premium et performances à la hauteur de votre navire.',
};

// --- 2. dead keys to remove (all langs) ---
const DEAD_PREFIXES = ['compare.aluminumVsFiberglass.', 'compare.commercialVsRecreational.'];

let raw = fs.readFileSync(FILE, 'utf8');
const data = JSON.parse(raw);
const langs = Object.keys(data);
let removed = 0;
for (const l of langs) {
  for (const k of Object.keys(data[l])) {
    if (DEAD_PREFIXES.some((p) => k.startsWith(p))) {
      delete data[l][k];
      removed++;
    }
  }
}
let enFixed = 0;
for (const [k, v] of Object.entries(EN_COMPARE)) {
  if (data.en[k] !== v) {
    data.en[k] = v;
    enFixed++;
  }
}
let frAdded = 0;
const allFr = { ...FR_COMPARE, ...FR_UI };
for (const [k, v] of Object.entries(allFr)) {
  if (!data.fr[k]) {
    data.fr[k] = v;
    frAdded++;
  } else if (data.fr[k] === '') {
    data.fr[k] = v;
    frAdded++;
  }
}
fs.writeFileSync(FILE, JSON.stringify(data, null, 2), 'utf8');
console.log('dead keys removed:', removed);
console.log('en compare keys fixed:', enFixed);
console.log('fr keys added:', frAdded, '(total fr:', Object.keys(data.fr).length, ')');
