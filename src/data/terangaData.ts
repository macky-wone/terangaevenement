export type ServiceId = 'mariages' | 'ceremonies' | 'conferences' | 'professionnels';

export interface ServiceOffer {
  id: ServiceId;
  index: string;
  title: string;
  category: 'Privé' | 'Professionnel';
  shortSummary: string;
  description: string;
  image: string;
  imageAlt: string;
  capacityRange: string;
  leadTime: string;
  deliverables: string[];
}

export interface KeyMetric {
  value: string;
  label: string;
  context: string;
}

export interface AdvantageItem {
  index: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  eventType: string;
  outcome: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_MEDIA = {
  src: '/src/assets/images/hero_teranga_reception_1796586371733.jpg',
  alt: 'Réception en bord de mer à Dakar organisée par Teranga Events, tables dressées aux bougies et orchidées blanches au crépuscule',
};

export const ABOUT_MEDIA = {
  src: '/src/assets/images/about_teranga_craft_1796586372235.jpg',
  alt: 'Directrice événementielle de Teranga Events ajustant les couverts en laiton et la décoration florale sur une table en travertin',
};

export const SERVICES: ServiceOffer[] = [
  {
    id: 'mariages',
    index: '01.',
    title: 'Mariages sur mesure',
    category: 'Privé',
    shortSummary:
      'Direction artistique, scénographie florale et coordination complète de votre union, des fiançailles jusqu’au brunch du lendemain.',
    description:
      'Nous concevons des réceptions nuptiales qui honorent vos traditions familiales tout en affirmant une esthétique contemporaine. De la recherche du lieu d’exception à la gestion des prestataires et du protocole le jour J, chaque étape est orchestrée avec sérénité.',
    image: '/src/assets/images/service_mariages_1796586372455.jpg',
    imageAlt: 'Cérémonie de mariage face à l’océan avec arche florale blanche et voilages ivoire',
    capacityRange: '60 à 600 invités',
    leadTime: 'Préparation 4 à 12 mois',
    deliverables: [
      'Direction artistique, planches d’ambiance et scénographie florale',
      'Sélection du lieu, traiteur gastronomique et arts de la table',
      'Coordination complète des cérémonies civile, religieuse et traditionnelle',
      'Régie dédiée le jour J avec présence de deux chefs de projet',
    ],
  },
  {
    id: 'ceremonies',
    index: '02.',
    title: 'Cérémonies & réceptions privées',
    category: 'Privé',
    shortSummary:
      'Baptêmes, anniversaires, dîners de famille et célébrations culturelles pensés dans le respect des usages et du sens de l’accueil.',
    description:
      'La Teranga prend tout son sens lorsqu’une famille réunit ses proches. Nous transformons cours privées, villas et jardins en lieux chaleureux où la lumière, la gastronomie et l’hospitalité créent des souvenirs durables.',
    image: '/src/assets/images/service_ceremonies_1796586373848.jpg',
    imageAlt: 'Cour intérieure illuminée de lanternes en laiton pour une cérémonie familiale et dîner de gala',
    capacityRange: '30 à 350 invités',
    leadTime: 'Préparation 1 à 4 mois',
    deliverables: [
      'Aménagement d’espaces privés, mobilier et mise en lumière chaleureuse',
      'Accueil des invités, protocole familial et gestion des flux',
      'Menus sur mesure mêlant gastronomie locale et signatures contemporaines',
      'Animation musicale acoustique, sonorisation et captation photo/vidéo',
    ],
  },
  {
    id: 'conferences',
    index: '03.',
    title: 'Conférences & sommets',
    category: 'Professionnel',
    shortSummary:
      'Production technique, scénographie de scène, gestion des intervenants et accueil des délégations pour vos forums et colloques.',
    description:
      'Pour les institutions, organisations internationales et entreprises qui réunissent décideurs et experts, nous garantissons une exécution rigoureuse : acoustique maîtrisée, traduction simultanée, signalétique claire et accueil protocolaire sans faille.',
    image: '/src/assets/images/service_conferences_1796586374490.jpg',
    imageAlt: 'Auditorium de conférence moderne en bois acoustique accueillant des dirigeants et intervenants',
    capacityRange: '80 à 1 200 participants',
    leadTime: 'Préparation 2 à 8 mois',
    deliverables: [
      'Scénographie de scène, captation multicaméra et traduction simultanée',
      'Gestion des accréditations, badges et accueil protocolaire VIP',
      'Coordination logistique des intervenants, pauses café et déjeuners',
      'Conducteur minute par minute et régie technique complète',
    ],
  },
  {
    id: 'professionnels',
    index: '04.',
    title: 'Événements professionnels',
    category: 'Professionnel',
    shortSummary:
      'Lancements de produits, séminaires de direction, soirées de gala et cocktails d’affaires alignés sur l’image de votre marque.',
    description:
      'Chaque prise de parole publique engage la réputation de votre entreprise. Nous bâtissons des expériences corporate fluides et mémorables qui valorisent vos équipes, fidélisent vos partenaires et servent vos objectifs commerciaux.',
    image: '/src/assets/images/service_corporate_1796586375313.jpg',
    imageAlt: 'Cocktail d’affaires au coucher du soleil sur une terrasse architecturale face à l’Atlantique',
    capacityRange: '25 à 500 participants',
    leadTime: 'Préparation 3 semaines à 4 mois',
    deliverables: [
      'Conception de l’expérience de marque et habillage spatial',
      'Privatisation de lieux singuliers à Dakar, Saly ou Saint-Louis',
      'Cocktails dinatoires, dîners de gala et service hôtelier dédié',
      'Suivi budgétaire transparent et bilan post-événement',
    ],
  },
];

export const KEY_METRICS: KeyMetric[] = [
  {
    value: '340+',
    label: 'Événements orchestrés',
    context: 'Mariages, sommets et galas produits depuis 2018',
  },
  {
    value: '98,4 %',
    label: 'Satisfaction clients',
    context: 'Évaluée par enquête post-événement sur les 5 dernières années',
  },
  {
    value: '48 h',
    label: 'Délai de proposition',
    context: 'Premier cadrage budgétaire et planning transmis sous 2 jours ouvrés',
  },
  {
    value: '45',
    label: 'Partenaires certifiés',
    context: 'Traiteurs, fleuristes, lieux et régisseurs audités au Sénégal',
  },
];

export const ADVANTAGES: AdvantageItem[] = [
  {
    index: '01.',
    title: 'L’esprit de la Teranga allié à la rigueur',
    description:
      'Nous associons la chaleur de l’hospitalité sénégalaise à une méthodologie de production exigeante : rétroplannings partagés, conducteurs détaillés et plans de secours validés en amont.',
  },
  {
    index: '02.',
    title: 'Un interlocuteur unique de bout en bout',
    description:
      'Un directeur de projet dédié pilote l’ensemble de vos prestataires, négocie les contrats et reste présent sur le terrain du montage jusqu’au départ du dernier invité.',
  },
  {
    index: '03.',
    title: 'Transparence budgétaire totale',
    description:
      'Chaque poste de dépense est chiffré clairement avant validation, sans frais cachés. Vous gardez une maîtrise complète de votre enveloppe à chaque étape de la préparation.',
  },
  {
    index: '04.',
    title: 'Réseau local d’excellence',
    description:
      'Nous collaborons avec des artisans fleuristes, chefs traiteurs, lieux d’exception et techniciens audiovisuels triés sur le volet à Dakar, sur la Petite-Côte et à Saint-Louis.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'mariage-saly',
    quote:
      'Nous organisions un mariage franco-sénégalais de 280 invités depuis Paris et redoutions la logistique à distance. Teranga Events a coordonné nos trois cérémonies avec une précision remarquable et une attention sincère envers nos familles.',
    author: 'Aïssatou & Julien Ndiaye',
    role: 'Mariés',
    organization: 'Réception sur la Petite-Côte, Saly',
    eventType: 'Mariage sur mesure',
    outcome: '3 cérémonies · 280 invités · 0 retard sur le conducteur',
  },
  {
    id: 'sommet-dakar',
    quote:
      'Pour notre forum annuel sur l’investissement en Afrique de l’Ouest, il nous fallait une régie irréprochable pour 650 délégués et 18 intervenants internationaux. L’équipe a assuré l’accueil VIP, la traduction simultanée et la technique sans le moindre accroc.',
    author: 'Mamadou Lamine Sow',
    role: 'Directeur des opérations',
    organization: 'Forum Atlantique Invest, Dakar',
    eventType: 'Conférence internationale',
    outcome: '650 participants · 2 jours · 97 % de satisfaction délégués',
  },
  {
    id: 'gala-corporate',
    quote:
      'À l’occasion des 20 ans de notre groupe bancaire, nous voulions sortir des formats institutionnels classiques. La scénographie imaginée face à l’océan et la qualité du service ont marqué durablement nos clients et collaborateurs.',
    author: 'Khady Bâ',
    role: 'Directrice de la communication',
    organization: 'Groupe Horizon Finance Sénégal',
    eventType: 'Événement professionnel',
    outcome: '320 invités corporate · Dîner de gala aux Almadies',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'delai',
    question: 'Combien de temps à l’avance faut-il contacter Teranga Events ?',
    answer:
      'Pour un mariage ou une conférence de plus de 200 personnes, nous recommandons de nous contacter entre 4 et 10 mois avant la date souhaitée afin de sécuriser les meilleurs lieux et prestataires. Pour un événement professionnel ou une cérémonie privée plus intime, nous intervenons également sur des délais de 3 à 8 semaines.',
  },
  {
    id: 'zones',
    question: 'Dans quelles zones géographiques intervenez-vous ?',
    answer:
      'Notre agence est basée à Dakar (Plateau & Almadies) et nous produisons des événements dans tout le Sénégal : Dakar, Diamniadio, Saly et la Petite-Côte, Saint-Louis, le Sine-Saloum ainsi que la Casamance. Nous accompagnons également des clients de la diaspora à distance par visioconférence.',
  },
  {
    id: 'devis',
    question: 'Comment se déroule l’établissement d’un devis ?',
    answer:
      'Après réception de votre demande via le formulaire, un chef de projet vous contacte sous 48 heures ouvrées pour un premier échange découverte gratuit de 30 minutes. Nous vous remettons ensuite une proposition détaillée poste par poste, adaptée à vos priorités et à votre enveloppe.',
  },
  {
    id: 'partiel',
    question: 'Proposez-vous uniquement une organisation complète ou aussi une coordination le jour J ?',
    answer:
      'Nous proposons trois formules modulables : l’organisation intégrale clé en main, l’accompagnement partiel (scénographie, recherche de prestataires ou régie technique) et la coordination complète du jour J si vous avez déjà réservé vos propres prestataires.',
  },
  {
    id: 'budget',
    question: 'Y a-t-il un budget minimum pour faire appel à votre agence ?',
    answer:
      'Nos prestations s’adaptent à l’ampleur de chaque projet, du séminaire de direction de 25 personnes au sommet international de 1 200 participants. Nos honoraires sont définis en toute transparence dès le premier devis, au forfait ou au pourcentage selon la nature de l’événement.',
  },
];

export const AGENCY_CONTACT = {
  address: '14 Rue Carnot, Plateau, Dakar, Sénégal',
  phone: '+221 33 822 45 90',
  mobile: '+221 77 640 18 25',
  email: 'contact@teranga-events.sn',
  hours: 'Lundi au vendredi : 9 h 00 – 18 h 30 · Samedi sur rendez-vous',
};
