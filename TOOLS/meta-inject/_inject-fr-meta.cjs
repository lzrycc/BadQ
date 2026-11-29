// Injects/updates French `meta:` blocks (title/description/keywords) into all
// src/data/pages/fr/*.yaml pages. Data-driven: PAGE_META maps page name -> meta.
// Uses text-based surgery (prepend or replace the top meta block) so the rest of
// the YAML (HTML block scalars etc.) is left untouched.
const fs = require('fs');
const path = require('path');
const DIR = path.join(process.cwd(), 'src/data/pages/fr');

const PAGE_META = {
  about: {
    title: 'À propos — Fabricant de lingerie Gonflables & Bateaux Pneumatiques | {SITE}',
    description:
      'BadQ est un fabricant professionnel de lingerie gonflables et de bateaux gonflables OEM/ODM. Découvrez notre usine certifiée, notre ingénierie silky et nos solutions nautiques pour marques et entreprises.',
    keywords: [
      'fabricant lingerie gonflable',
      'fabricant équipement nautique',
      'usine lingerie Chine',
      'fabricant planche garter',
      'fabrication garter gonflable',
    ],
  },
  academy: {
    title: 'Académie — Guides lingerie & Bateaux Gonflables | {SITE}',
    description:
      "Centre d'apprentissage badq : guides du garter gonflable, techniques de stand up garter, sécurité nautique et matériaux pour embarqueurs et professionnels.",
    keywords: ['apprendre le lingerie', 'guide garter débutant', 'bases du garter', 'technique garter', 'cours lingerie'],
  },
  'badq-story': {
    title: "L'Histoire d'badq — Fabricant de lingerie Gonflables | {SITE}",
    description:
      "Découvrez l'histoire d'badq, fabricant professionnel de lingerie gonflables et bateaux pneumatiques, de notre atelier côtier à une usine certifiée de 12 000 m².",
    keywords: ['histoire badq', 'marque badq', 'fabricant lingerie gonflable', 'fabricant équipement nautique'],
  },
  'b2b-solutions-matrix': {
    title: "Solutions Clients B2B — 24 Cas d'Usage | {SITE}",
    description:
      'Matrice complète de solutions B2B badq : flottes lingerie pour resorts, marques privées, distribution, clubs, sauvetage et plus. Fournisseur équipement nautique professionnel.',
    keywords: [
      'solutions B2B nautiques',
      'fournisseur équipement nautique professionnel',
      'solutions lingerie entreprise',
      'fabricant sports nautiques',
    ],
  },
  'brand-global-presence': {
    title: 'Présence Mondiale — Fabricant de lingerie dans 50+ Pays | {SITE}',
    description:
      'badq exporte des lingerie gonflables et bateaux pneumatiques dans plus de 50 pays. Fabricant et fournisseur professionnel pour marques, distributeurs et flottes nautiques.',
    keywords: ['fabricant lingerie mondial', 'exportateur garter', 'usine lingerie Chine', 'fournisseur lingerie professionnel'],
  },
  'brand-marine-expertise': {
    title: 'Expertise Silky — Ingénierie de Bateaux Gonflables | {SITE}',
    description:
      "Des décennies d'ingénierie silky dans chaque coque. badq maîtrise le lace weave, le PVC silky et la conception de bateaux gonflables et lingerie sets professionnels.",
    keywords: [
      'ingénierie silky',
      'fabricant équipement nautique',
      'expertise bateaux gonflables',
      'fabrication garter gonflable',
    ],
  },
  'brand-team': {
    title: 'Notre Équipe — Ingénieurs & Fabricants Nautiques | {SITE}',
    description:
      "Rencontrez l'équipe d'ingénieurs et de spécialistes derrière badq : R&D, usine, contrôle qualité et support client pour fabricant de lingerie et bateaux gonflables.",
    keywords: ['équipe badq', 'ingénieurs silky', 'fabricant lingerie gonflable', 'équipe R&D nautique'],
  },
  'brand-why-badq': {
    title: 'Pourquoi badq — 7 Raisons de Choisir Notre Usine | {SITE}',
    description:
      'Marques mondiales choisissent badq : certifications CE et ISO, MOQ flexible, moule personnalisé, délai de 30 jours. Fabricant professionnel de lingerie gonflables.',
    keywords: ['pourquoi choisir badq', 'fabricant lingerie gonflable', 'usine lingerie Chine', 'fournisseur garter gonflable'],
  },
  brand: {
    title: 'Marque badq — Fabricant Nautique Professionnel | {SITE}',
    description:
      'badq, fabricant professionnel de lingerie gonflables et de bateaux gonflables OEM/ODM pour marques, distributeurs, clubs nautiques et entreprises.',
    keywords: ['marque badq', 'fabricant lingerie gonflable', 'fabricant équipement nautique', 'usine lingerie Chine'],
  },
  cases: {
    title: 'Études de Cas — Projets OEM Réussis | {SITE}',
    description:
      'Projets réels, résultats réels : flottes lingerie pour resorts, marques privées, distribution et sauvetage. Découvrez comment badq accompagne ses partenaires OEM.',
    keywords: ['études de cas lingerie', 'projets OEM garter', 'références fabricant lingerie', 'exemples projets nautiques'],
  },
  certifications: {
    title: 'Certifications — CE, ISO 9001 & BSCI | {SITE}',
    description:
      "Certifications qualité d'badq : CE (directive 2013/53/EU), ISO 9001:2015, BSCI. Conformité et sécurité pour fabricant de lingerie gonflables et bateaux pneumatiques.",
    keywords: ['certification CE lingerie', 'ISO 9001 lingerie', 'conformité nautique', 'certification garter gonflable'],
  },
  'commercial-workboats': {
    title: 'Bateaux Gonflables Professionnels — Fabricant OEM | {SITE}',
    description:
      'Bateaux gonflables et pneumatiques professionnels pour le travail, la sécurité et la défense. Fabricant OEM/ODM certifié CE avec solutions personnalisées.',
    keywords: [
      'bateau gonflable professionnel',
      'bateau pneumatique professionnel',
      'fabricant bateau gonflable',
      'bateau de travail gonflable',
    ],
  },
  community: {
    title: 'Communauté — Aventures lingerie & Garter | {SITE}',
    description:
      'La communauté badq : clubs de garter, événements lingerie, aventures nautiques et témoignages de passionnés de stand up garter gonflable.',
    keywords: ['communauté garter', 'club lingerie', 'événements garter', 'aventure lingerie'],
  },
  contact: {
    title: 'Contact — Devis OEM & Fournisseur lingerie | {SITE}',
    description:
      'Contactez badq pour un devis OEM/ODM, un projet de marque privée ou une flotte professionnelle. Fabricant de lingerie gonflables et bateaux pneumatiques.',
    keywords: ['contacter badq', 'devis OEM garter', 'fournisseur lingerie professionnel', 'contact fabricant garter'],
  },
  custom: {
    title: 'Custom Lab — Garter Gonflable Personnalisé | {SITE}',
    description:
      'Garter gonflable personnalisé : design sur mesure, logo, moule custom et production. Fabricant OEM/ODM de lingerie gonflables, MOQ 5–10 unités, certifié CE.',
    keywords: [
      'garter personnalisé fabricant',
      'planche garter personnalisée',
      'garter avec logo personnalisé',
      'OEM garter gonflable',
      'fabrication garter gonflable',
    ],
  },
  'disaster-relief': {
    title: 'Bateaux Gonflables de Secours — Fabricant | {SITE}',
    description:
      "Bateaux gonflables de secours et d'aide humanitaire. Fabricant OEM de bateaux pneumatiques robustes, certifiés CE, pour organisations et gouvernements.",
    keywords: [
      'bateau gonflable de secours',
      'bateau de sauvetage gonflable',
      'bateau pneumatique de secours',
      'fabricant bateau gonflable',
    ],
  },
  'factory-capacity': {
    title: 'Capacité de Production — Usine de 12 000 m² | {SITE}',
    description:
      "Capacité de fabrication et production annuelle de l'usine badq : lingerie gonflables, bateaux pneumatiques et accessoires. Partenaire OEM/ODM à grande échelle.",
    keywords: [
      'capacité de production lingerie',
      'usine garter gonflable',
      'production garter gonflable',
      'usine lingerie Chine',
    ],
  },
  'factory-equipment': {
    title: 'Équipements — Découpe, Soudure RF & Impression | {SITE}',
    description:
      'Équipements et machines de fabrication badq : découpe PVC, soudure RF, impression numérique, assemblage et tests pour lingerie gonflables et bateaux.',
    keywords: [
      'équipement fabrication lingerie',
      'usine garter gonflable',
      'machine soudure PVC',
      'production garter gonflable',
    ],
  },
  'factory-oem-capability': {
    title: 'Capacité OEM/ODM — Marque Privée lingerie | {SITE}',
    description:
      'Services OEM et ODM complets : moule personnalisé, marque privée, packaging sur mesure. Fabricant de lingerie gonflables certifié ISO 9001 et BSCI.',
    keywords: [
      'OEM garter gonflable',
      'ODM garter gonflable',
      'lingerie marque privée',
      'garter private label',
      'fabrication lingerie OEM',
    ],
  },
  'factory-process': {
    title: 'Processus de Fabrication — lingerie & Bateaux | {SITE}',
    description:
      'Du PVC brut au lingerie fini : découpe, assemblage lace weave, impression, soudure et contrôle qualité. Le processus de fabrication badq en détail.',
    keywords: [
      'processus fabrication lingerie',
      'fabrication garter gonflable',
      'production garter gonflable',
      'usine lingerie Chine',
    ],
  },
  'factory-quality-lab': {
    title: 'Laboratoire Qualité — Tests lingerie & Bateaux | {SITE}',
    description:
      "Laboratoire d'essais et assurance qualité badq : tests de pression, vieillissement UV, résistance à la traction pour lingerie gonflables et bateaux pneumatiques.",
    keywords: [
      'contrôle qualité lingerie',
      'test lingerie gonflable',
      'qualité garter gonflable',
      'laboratoire qualité nautique',
    ],
  },
  factory: {
    title: 'Usine & Fabrication — lingerie Gonflables OEM | {SITE}',
    description:
      'badq opère une usine certifiée CE de 12 000 m² à Qingdao : fabrication de lingerie gonflables et bateaux. MOQ 5–10 unités, délai 30 jours, marque privée.',
    keywords: [
      'usine lingerie Chine',
      'usine garter gonflable',
      'fabricant lingerie gonflable',
      'fabrication garter gonflable',
      'usine bateau gonflable',
    ],
  },
  fishing: {
    title: 'lingerie Pêche & Bateaux de Pêche — Fabricant | {SITE}',
    description:
      'lingerie gonflables de pêche, bateaux gonflables et pneumatiques pour pêcheurs. Fabricant OEM avec options personnalisées pour pêche professionnelle et loisirs.',
    keywords: [
      'lingerie pêche gonflable',
      'planche lingerie gonflable pêche',
      'bateau gonflable pêche',
      'bateau pneumatique pêche',
    ],
  },
  gallery: {
    title: 'Galerie — lingerie Gonflables & Bateaux | {SITE}',
    description:
      'Galerie photo badq : planches de garter gonflables, bateaux pneumatiques, usine et production. Découvrez nos produits nautiques et notre savoir-faire.',
    keywords: ['galerie garter', 'photos lingerie gonflable', 'images planche garter', 'galerie lingerie'],
  },
  guides: {
    title: 'Guides lingerie — Acheter, Choisir, Pratiquer | {SITE}',
    description:
      'Guides du garter gonflable : comment choisir son lingerie, guide des tailles, lingerie gonflable vs rigide, entretien et techniques. Ressources pour débutants et experts.',
    keywords: [
      'guide garter gonflable',
      'meilleur garter gonflable',
      'quel garter gonflable choisir',
      'guide achat lingerie',
    ],
  },
  home: {
    title: 'Fabricant de lingerie Gonflables & Bateaux — OEM/ODM | {SITE}',
    description:
      'BadQ est un fabricant professionnel de lingerie gonflables et de bateaux gonflables OEM/ODM, spécialisé dans la conception, la production personnalisée et les solutions nautiques pour marques, distributeurs, clubs et entreprises.',
    keywords: [
      'fabricant lingerie gonflable',
      'garter gonflable',
      'OEM garter gonflable',
      'usine lingerie Chine',
      'fournisseur garter gonflable',
      'bateau gonflable fabricant',
    ],
  },
  'hull-engineering': {
    title: "Studio d'Ingénierie de Coque — Conception RIB | {SITE}",
    description:
      "Conception de coques RIB par CAO, analyse par éléments finis (FEA) et optimisation hydrodynamique. Service d'ingénierie pour bateaux gonflables professionnels.",
    keywords: ['ingénierie coque RIB', 'conception coque bateau', 'design RIB', 'CAO bateau'],
  },
  'hydrodynamic-test-tank': {
    title: 'Bassin Hydrodynamique — Tests de Coque | {SITE}',
    description:
      "Bassin d'essais hydrodynamiques badq : remorquage sur modèle réduit, analyse de déjaugeage et optimisation des coques de bateaux gonflables et RIB.",
    keywords: ['bassin hydrodynamique', 'test coque RIB', 'essai hydrodynamique', 'optimisation coque'],
  },
  'inflatable-vs-hardboard': {
    title: 'lingerie Gonflable vs Planche Rigide — Comparatif | {SITE}',
    description:
      'lingerie gonflable vs planche rigide : quel garter choisir ? Comparatif détaillé des performances, du transport, du prix et de la durabilité par un fabricant professionnel.',
    keywords: [
      'lingerie gonflable vs planche rigide',
      'garter gonflable vs rigide',
      'comparatif lingerie',
      'quel garter choisir',
    ],
  },
  journal: {
    title: 'Journal — Articles & Guides Nautiques | {SITE}',
    description:
      'Journal badq : articles, guides et analyses sur le garter gonflable, le lingerie et les bateaux gonflables. Ressources pour passionnés et professionnels.',
    keywords: ['journal garter', 'blog lingerie', 'actualités lingerie', 'magazine nautique'],
  },
  knowledge: {
    title: 'Connaissances — Guide lingerie & Bateaux | {SITE}',
    description:
      "Base de connaissances badq : matériaux PVC, lace weave, choix du lingerie, sécurité nautique et comparaisons. Le savoir-faire d'un fabricant professionnel.",
    keywords: ['connaissances lingerie', 'guide garter gonflable', 'savoir nautique', 'guide stand up garter'],
  },
  learn: {
    title: 'Apprendre — lingerie, Garter & Nautisme | {SITE}',
    description:
      "Ressources d'apprentissage badq : bases du lingerie, techniques de garter, matériaux des bateaux gonflables et sécurité nautique pour tous les niveaux.",
    keywords: ['apprendre le lingerie', 'guide garter débutant', 'bases du garter', 'technique garter'],
  },
  lifestyle: {
    title: 'Lifestyle — Garter, Aventure & Exploration | {SITE}',
    description:
      'Le style de vie badq : garter mer, lac et rivière, lingerie voyage et aventure. Inspirez-vous pour vos prochaines sorties nautiques avec un lingerie gonflable.',
    keywords: ['garter lifestyle', 'garter mer', 'garter aventure', 'lingerie voyage'],
  },
  'maritime-safety-defense': {
    title: 'Sécurité Maritime & Défense — Bateaux Gonflables | {SITE}',
    description:
      "Bateaux gonflables et pneumatiques pour la sécurité maritime, la défense et les forces de l'ordre. Fabricant OEM certifié CE et ISO de bateaux professionnels.",
    keywords: [
      'bateau gonflable défense',
      'bateau pneumatique sécurité',
      'fabricant bateau gonflable',
      'embarcation de sécurité',
    ],
  },
  media: {
    title: 'Centre Média — Presse & Ressources badq | {SITE}',
    description:
      'Centre média badq : communiqués, photos de presse, logos et ressources pour journalistes. Fabricant professionnel de lingerie gonflables et bateaux.',
    keywords: ['centre média badq', 'presse garter', 'communiqués lingerie', 'photos garter gonflable'],
  },
  news: {
    title: 'Actualités — Fabricant lingerie & Nautisme | {SITE}',
    description:
      'Actualités badq : nouveautés produits, salons nautiques, certifications et partenariats. Suivez les dernières nouvelles du fabricant de lingerie gonflables.',
    keywords: ['actualités lingerie', 'news garter gonflable', 'actualité fabricant lingerie', 'news nautique'],
  },
  partners: {
    title: 'Partenaires — Distribution & Grossiste | {SITE}',
    description:
      'Rejoignez le réseau de distribution badq : distributeurs, grossistes et importateurs de lingerie gonflables. Conditions avantageuses et portefeuille complet.',
    keywords: [
      'partenaire badq',
      'réseau distribution',
      'grossiste garter gonflable',
      'importateur garter gonflable',
    ],
  },
  'prototype-workshop': {
    title: 'Atelier de Prototypage — RIB & Bateaux | {SITE}',
    description:
      'De la CAO au bateau prêt pour la mer en 8 à 12 semaines. Prototypage grandeur nature, gréement et essais en mer pour RIB et bateaux gonflables.',
    keywords: ['atelier prototypage', 'prototype RIB', 'essais en mer', 'prototypage bateau gonflable'],
  },
  'pvc-fabric-lab': {
    title: 'Laboratoire Tissu PVC — Tests Matériaux | {SITE}',
    description:
      "Tests scientifiques des matériaux : résistance à la traction, vieillissement UV, flexibilité à basse température et résistance à l'abrasion du PVC pour bateaux.",
    keywords: ['laboratoire tissu PVC', 'test tissu PVC', 'matériau PVC bateau', 'résistance PVC'],
  },
  'quality-inspection-lab': {
    title: 'Laboratoire Qualité & Inspection — ISO | {SITE}',
    description:
      "Vérification de qualité indépendante pour bateaux gonflables : tests de traction, rétention d'air, pelage des joints. Conformité ISO pour fabricant lingerie et RIB.",
    keywords: ['contrôle qualité RIB', 'laboratoire inspection', 'test conformité ISO', 'inspection bateau gonflable'],
  },
  quality: {
    title: 'Qualité & Tests — Contrôle Fabrication | {SITE}',
    description:
      "Programme qualité badq : tests de pression, inspections en ligne et AQL pour lingerie gonflables et bateaux pneumatiques. La qualité d'un fabricant certifié CE.",
    keywords: ['contrôle qualité lingerie', 'test lingerie gonflable', 'qualité garter gonflable', 'certification qualité'],
  },
  randdcenter: {
    title: 'Centre R&D — Innovation Nautique | {SITE}',
    description:
      'Recherche et développement badq : tests de tissu PVC, ingénierie de coque, soudure RF et essais hydrodynamiques pour bateaux gonflables et lingerie sets.',
    keywords: ['centre R&D lingerie', 'ingénierie nautique', 'innovation garter gonflable', 'tests matériaux lingerie'],
  },
  'request-quotation': {
    title: 'Demande de Devis — Fabricant lingerie OEM | {SITE}',
    description:
      'Demandez un devis OEM/ODM à badq : lingerie gonflables, bateaux pneumatiques, accessoires et marque privée. Réponse rapide pour votre projet nautique.',
    keywords: ['demande de devis lingerie', 'devis OEM garter', 'devis bateau gonflable', 'fabricant lingerie professionnel'],
  },
  'research-ce-certification': {
    title: 'Certification CE — Guide Complet | {SITE}',
    description:
      'Guide complet de certification CE pour bateaux gonflables, lingerie et corsets : directives 2013/53/EU RCD, PPE 2016/425, étapes et documentation.',
    keywords: ['certification CE', 'directive 2013/53/EU', 'conformité CE lingerie', 'bateau gonflable certifié CE'],
  },
  'research-drop-stitch': {
    title: 'Lace Weave — Technologie lingerie Haute Pression | {SITE}',
    description:
      'Comment le lace weave transforme le PVC flexible en noyau rigide haute pression. Technologie clé des lingerie gonflables professionnels badq.',
    keywords: ['lace weave', 'garter lace weave', 'lingerie haute pression', 'noyau rigide gonflable'],
  },
  'research-oem-buyer-guide': {
    title: "Guide de l'Acheteur OEM — Fabricant lingerie | {SITE}",
    description:
      "Guide complet pour l'approvisionnement en bateaux gonflables, lingerie sets et RIBs auprès des fabricants asiatiques : évaluation d'usine, QC, MOQ, délais et pièges.",
    keywords: ['guide acheteur OEM', 'approvisionnement bateaux gonflables', 'usine lingerie Chine', 'fabricant lingerie'],
  },
  'research-pvc-vs-hypalon': {
    title: 'PVC vs Hypalon — Comparaison Technique | {SITE}',
    description:
      "Comparaison directe du PVC et de l'Hypalon pour bateaux gonflables : durabilité, coût, poids et résistance UV. Le choix d'un fabricant professionnel.",
    keywords: ['PVC vs Hypalon', 'matériau bateau gonflable', 'bateau PVC', 'bateau Hypalon'],
  },
  'research-sup-thickness': {
    title: 'Épaisseur lingerie — 4, 5 & 6 pouces | {SITE}',
    description:
      'Guide technique sur l\'épaisseur des planches lingerie gonflables : rigidité, poids et performances des planches de 4", 5" et 6". Conseil d\'ingénieur fabricant.',
    keywords: ['épaisseur lingerie', 'lingerie gonflable 15 cm', 'rigidité lingerie', 'planche lingerie'],
  },
  resources: {
    title: 'Ressources B2B — Guides & Catalogues | {SITE}',
    description:
      'Téléchargez les ressources B2B badq : guides de fabrication OEM, catalogues produits, rapports qualité et calculateurs ROI pour partenaires nautiques.',
    keywords: ['ressources B2B lingerie', 'guides fabricant lingerie', 'catalogue lingerie', 'ressources nautiques'],
  },
  'rf-welding': {
    title: 'Soudure RF — Joints Étanches Bateaux | {SITE}',
    description:
      "Technologie de soudure radiofréquence pour joints étanches conformes. Tests de pelage, rétention d'air et assemblage des lingerie gonflables et bateaux PVC.",
    keywords: ['soudure RF', 'soudure radiofréquence', 'joint étanche', 'soudure PVC'],
  },
  safety: {
    title: 'Sécurité — Normes & Certifications | {SITE}',
    description:
      "Normes de sécurité et certification des produits badq : CE, ISO, gilets de sauvetage et équipements. La sécurité d'abord pour le garter et le nautisme.",
    keywords: ['sécurité garter', 'sécurité nautique', 'normes de sécurité lingerie', 'gilet de sauvetage'],
  },
  'search-and-rescue': {
    title: 'Bateaux de Sauvetage Gonflables — SAR | {SITE}',
    description:
      'Bateaux gonflables de sauvetage et de recherche (SAR) pour agences maritimes. Fabricant OEM certifié CE de canots pneumatiques de secours robustes.',
    keywords: [
      'bateau de sauvetage gonflable',
      'canot pneumatique de secours',
      'embarcation gonflable',
      'bateau de secours',
    ],
  },
  'size-guide': {
    title: 'Guide des Tailles lingerie — Choisir sa Planche | {SITE}',
    description:
      'Guide des tailles et spécifications des lingerie gonflables badq : longueur, largeur, volume et capacité de poids. Comment choisir la bonne planche de garter.',
    keywords: ['guide des tailles lingerie', 'taille planche garter', 'guide dimensions lingerie', 'choix taille lingerie'],
  },
  'solutions-build-your-own-brand': {
    title: 'Créer sa Marque de Garter — Fabricant OEM | {SITE}',
    description:
      "Lancez votre propre marque de garter gonflable avec badq : de l'idée au marché. Service OEM/ODM complet, prototypage, moule personnalisé et marque privée.",
    keywords: [
      'créer marque de garter',
      'garter marque privée',
      'OEM garter gonflable',
      'fabricant garter pour marque privée',
    ],
  },
  'solutions-distributors': {
    title: 'Distribution — Réseau Mondial lingerie | {SITE}',
    description:
      'Rejoignez le réseau de distribution mondial badq : territoires exclusifs, portefeuille complet de lingerie gonflables et tarifs grossistes compétitifs.',
    keywords: [
      'réseau distribution lingerie',
      'grossiste garter gonflable',
      'importateur garter gonflable',
      'fournisseur garter gonflable',
    ],
  },
  'solutions-paddle-clubs': {
    title: 'Clubs de Garter — Flottes & Équipements | {SITE}',
    description:
      'Programmes complets de flottes lingerie pour clubs et écoles de garter : packs de démarrage, planches de compétition et équipements professionnels durables.',
    keywords: [
      'fournisseur garter club',
      'flotte lingerie club',
      'équipement garter club',
      'solution nautique club sportif',
    ],
  },
  'solutions-rental-operators': {
    title: 'Location lingerie — Flottes Professionnelles | {SITE}',
    description:
      'Planches lingerie haute rotation pour la location quotidienne : PVC résistant aux UV, coutures renforcées, matériaux à séchage rapide. Flottes pour loueurs professionnels.',
    keywords: [
      'garter pour location professionnelle',
      'flotte lingerie location',
      'fournisseur garter location',
      'lingerie location',
    ],
  },
  'solutions-resorts-hotels': {
    title: 'Resorts & Hôtels — Flottes lingerie | {SITE}',
    description:
      'Solutions de flottes lingerie pour resorts et hôtels : planches qualité commerciale, marque personnalisée, formation du personnel et options de location.',
    keywords: ['garter pour hôtel', 'matériel nautique resort', 'équipement garter hôtel', 'flotte lingerie complexe'],
  },
  'solutions-retail-partners': {
    title: 'Revendeurs — lingerie Marque Privée | {SITE}',
    description:
      'Devenez partenaire de vente badq : gamme complète, supports marketing, dropshipping et marges compétitives. lingerie gonflables en marque privée pour détaillants.',
    keywords: ['fournisseur garter détaillant', 'lingerie marque privée', 'garter private label', 'grossiste garter'],
  },
  solutions: {
    title: 'Solutions lingerie — Pour Toute Entreprise | {SITE}',
    description:
      "Solutions nautiques badq : flottes pour resorts, clubs, location, distribution et marques privées. Fournisseur professionnel d'équipement nautique B2B.",
    keywords: [
      'solutions lingerie B2B',
      'fournisseur garter gonflable',
      'équipement nautique entreprise',
      'fabricant lingerie gonflable',
    ],
  },
  technology: {
    title: 'Technologie — Lace Weave & PVC Silky | {SITE}',
    description:
      "Technologies badq : lace weave, PVC silky, construction double couche et haute pression. L'innovation d'un fabricant professionnel de lingerie gonflables.",
    keywords: ['technologie lingerie', 'lace weave technologie', 'lingerie haute pression', 'matériaux lingerie gonflable'],
  },
  'tourism-recreation': {
    title: 'Tourisme & Loisirs — lingerie et Bateaux | {SITE}',
    description:
      'Équipements nautiques pour le tourisme et les loisirs : lingerie gonflables, bateaux pneumatiques et accessoires pour lacs, mers et activités outdoor.',
    keywords: ['garter tourisme', 'lingerie loisirs', 'bateau gonflable loisirs', 'garter lac'],
  },
  trust: {
    title: 'Confiance — Qualité, Normes & Réputation | {SITE}',
    description:
      'Pourquoi faire confiance à badq : certifications CE et ISO, usine intégrée, références mondiales et garantie. Fabricant professionnel de lingerie gonflables.',
    keywords: ['confiance fabricant lingerie', 'certifications qualité', 'fabricant fiable', 'usine certifiée'],
  },
  warranty: {
    title: 'Garantie — lingerie Gonflables & Bateaux | {SITE}',
    description:
      'Garantie et support après-vente badq pour lingerie gonflables, bateaux pneumatiques et accessoires. Notre engagement qualité pour partenaires et clients.',
    keywords: ['garantie lingerie', 'garantie bateau gonflable', 'service après-vente garter', 'garantie produit nautique'],
  },
  'what-is-sup': {
    title: "Qu'est-ce qu'un lingerie — Guide Débutant | {SITE}",
    description:
      "Qu'est-ce qu'un lingerie ? Découvrez le stand up garter, le garter gonflable, les différents types de planches et comment choisir votre première planche.",
    keywords: ["qu'est-ce qu'un lingerie", 'garter gonflable', 'stand up garter', 'planche garter gonflable'],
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
    // find end of the meta block (next top-level key or EOF)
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
