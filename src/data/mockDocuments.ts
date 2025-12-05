import { Document } from '../types';

export const mockDocuments: Document[] = [
  // ÉCONOMIE
  {
    id: "doc-001",
    title: "Analyse de l'impact des TIC sur la croissance économique",
    type: "Master",
    author: "Aminata Kouassi",
    supervisor: "Pr. Jean-Baptiste Koffi",
    university: "Université Félix Houphouët-Boigny – UFR Sciences Éco",
    country: "Côte d'Ivoire",
    academicYear: "2022-2023",
    defenseDate: "2023-07-18",
    abstract:
      "Cette étude explore comment l'intégration des technologies de l'information et de la communication influence la croissance économique en Afrique de l'Ouest.",
    keywords: ["TIC", "croissance", "économie", "Sciences Économiques"],
    coverImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
    price: 3000,
    isPaid: false,
    fileUrl: "/files/tic-master.pdf"
  },
  {
    id: "doc-eco-002",
    title: "Microfinance et réduction de la pauvreté rurale",
    type: "Thèse",
    author: "Kouamé Michel",
    supervisor: "Pr. Ahoua N'Doli",
    university: "Université Alassane Ouattara (UAO)",
    country: "Côte d'Ivoire",
    academicYear: "2023-2024",
    defenseDate: "2024-02-10",
    abstract: "Analyse de l'efficacité des institutions de microfinance dans l'autonomisation des femmes en milieu rural ivoirien.",
    keywords: ["Microfinance", "Pauvreté", "Développement", "Sciences Économiques"],
    coverImage: "data:image/webp;base64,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",
    price: 4000,
    isPaid: false,
    fileUrl: "/files/microfinance.pdf"
  },
  
  // PÉDAGOGIE / Lettres
  {
    id: "doc-002",
    title: "Méthodes pédagogiques modernes en Afrique francophone",
    type: "Licence",
    author: "Mariam Toure",
    supervisor: "Dr. Yao Kouadio",
    university: "Université Peleforo Gon Coulibaly – UFR Lettres",
    country: "Côte d'Ivoire",
    academicYear: "2021-2022",
    defenseDate: "2022-08-12",
    abstract:
      "Travail d'analyse sur la transformation des méthodes pédagogiques modernes et leur adoption dans les systèmes éducatifs africains.",
    keywords: ["pédagogie", "éducation", "enseignement", "Lettres"],
    coverImage: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2070&auto=format&fit=crop",
    price: 2000,
    isPaid: false,
    fileUrl: "/files/pedagogie-licence.pdf"
  },

  // TÉLÉCOMS / Informatique
  {
    id: "doc-003",
    title: "Optimisation des réseaux mobiles 4G",
    type: "Doctorat",
    author: "Seydou Diarra",
    supervisor: "Pr. Adama Coulibaly",
    university: "INPHB – Génie Télécoms",
    country: "Côte d'Ivoire",
    academicYear: "2020-2023",
    defenseDate: "2023-12-03",
    abstract:
      "Une étude approfondie sur les mécanismes d’optimisation des réseaux 4G dans les zones urbaines africaines.",
    keywords: ["4G", "réseaux", "télécommunications", "Informatique"],
    coverImage: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=2070&auto=format&fit=crop",
    price: 5000,
    isPaid: false,
    fileUrl: "/files/reseau-4g-doctorat.pdf"
  },

  // DROIT
  {
    id: "doc-004",
    title: "La protection des données personnelles en droit ivoirien",
    type: "Master",
    author: "Koffi N'Dri",
    supervisor: "Pr. Alice Yapo",
    university: "Université Félix Houphouët-Boigny – UFR Sciences Juridiques",
    country: "Côte d'Ivoire",
    academicYear: "2023-2024",
    defenseDate: "2024-02-15",
    abstract: "Analyse juridique du cadre réglementaire de la protection des données à caractère personnel face aux enjeux du numérique en Côte d'Ivoire.",
    keywords: ["Droit", "Données personnelles", "Numérique", "RGPD"],
    coverImage: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=2012&auto=format&fit=crop",
    price: 3500,
    isPaid: false,
    fileUrl: "/files/droit-donnees.pdf"
  },
  {
    id: "doc-droit-002",
    title: "Le foncier rural et la sécurité juridique en Côte d'Ivoire",
    type: "Doctorat",
    author: "Me. Sylvie Konan",
    supervisor: "Pr. Francis Wodié",
    university: "Université Félix Houphouët-Boigny (UFHB)",
    country: "Côte d'Ivoire",
    academicYear: "2022-2023",
    defenseDate: "2023-11-20",
    abstract: "Étude critique de la loi sur le foncier rural et ses implications pour la paix sociale et l'investissement agricole.",
    keywords: ["Droit", "Foncier", "Rural", "Sécurité"],
    coverImage: "https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=2070&auto=format&fit=crop",
    price: 5500,
    isPaid: false,
    fileUrl: "/files/droit-foncier.pdf"
  },

  // INFORMATIQUE
  {
    id: "doc-005",
    title: "Développement d'une IA pour le diagnostic du paludisme",
    type: "Ingénieur",
    author: "Grace Ouedraogo",
    supervisor: "Dr. Ibrahim Cissé",
    university: "Institut National Polytechnique (INPHB)",
    country: "Côte d'Ivoire",
    academicYear: "2023-2024",
    defenseDate: "2024-06-20",
    abstract: "Conception d'un modèle de Deep Learning capable de détecter les parasites du paludisme sur des images microscopiques avec une précision de 95%.",
    keywords: ["Informatique", "IA", "Santé", "Deep Learning"],
    coverImage: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=2070&auto=format&fit=crop",
    price: 4500,
    isPaid: false,
    fileUrl: "/files/ia-paludisme.pdf"
  },
  {
    id: "doc-info-002",
    title: "Sécurité des systèmes d'information bancaires",
    type: "Master",
    author: "Jean-Marc Yapi",
    supervisor: "Dr. Brice Effoh",
    university: "Université Virtuelle de Côte d'Ivoire (UVCI)",
    country: "Côte d'Ivoire",
    academicYear: "2023-2024",
    defenseDate: "2024-01-15",
    abstract: "Audit de sécurité et proposition d'une architecture Zero Trust pour les banques en ligne dans l'espace UEMOA.",
    keywords: ["Informatique", "Cybersécurité", "Banque", "Réseaux"],
    coverImage: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1470&auto=format&fit=crop",
    price: 3500,
    isPaid: false,
    fileUrl: "/files/secu-banque.pdf"
  },

  // MÉDECINE
  {
    id: "doc-006",
    title: "Prévalence de l'hypertension artérielle à Abidjan",
    type: "Thèse de Médecine",
    author: "Dr. Marc Konan",
    supervisor: "Pr. Solange Amon",
    university: "Université Félix Houphouët-Boigny – UFR Sciences Médicales",
    country: "Côte d'Ivoire",
    academicYear: "2022-2023",
    defenseDate: "2023-11-10",
    abstract: "Étude épidémiologique sur les facteurs de risque et la prévalence de l'hypertension artérielle dans les communes d'Abidjan.",
    keywords: ["Médecine", "Santé Publique", "Cardiologie", "Abidjan"],
    coverImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop",
    price: 5000,
    isPaid: false,
    fileUrl: "/files/these-medecine.pdf"
  },
  {
    id: "doc-med-002",
    title: "Prise en charge du diabète gestationnel au CHU de Cocody",
    type: "Mémoire",
    author: "Dr. Sarah Bamba",
    supervisor: "Pr. Yao Boin",
    university: "Université Félix Houphouët-Boigny (UFHB)",
    country: "Côte d'Ivoire",
    academicYear: "2021-2022",
    defenseDate: "2022-12-05",
    abstract: "Évaluation des protocoles de suivi des femmes enceintes diabétiques et impact sur la santé néonatale.",
    keywords: ["Médecine", "Diabète", "Gynécologie", "Santé"],
    coverImage: "https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?q=80&w=2072&auto=format&fit=crop",
    price: 3000,
    isPaid: false,
    fileUrl: "/files/diabete-gest.pdf"
  },

  // GÉNIE CIVIL
  {
    id: "doc-007",
    title: "Durabilité des routes bitumées en zone tropicale humide",
    type: "Master",
    author: "Yacouba Fofana",
    supervisor: "Pr. Michel Beda",
    university: "Institut National Polytechnique (INPHB) – ESTP",
    country: "Côte d'Ivoire",
    academicYear: "2021-2022",
    defenseDate: "2022-09-05",
    abstract: "Analyse des pathologies des chaussées bitumées en Côte d'Ivoire et propositions de mélanges plus résistants aux fortes pluies.",
    keywords: ["Génie Civil", "Routes", "Bitume", "Infrastructures"],
    coverImage: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop",
    price: 3000,
    isPaid: false,
    fileUrl: "/files/genie-civil.pdf"
  },
  {
    id: "doc-gc-002",
    title: "Béton écologique à base de déchets plastiques recyclés",
    type: "Ingénieur",
    author: "Hermann Kouassi",
    supervisor: "Dr. Eric Soro",
    university: "Institut National Polytechnique (INPHB)",
    country: "Côte d'Ivoire",
    academicYear: "2023-2024",
    defenseDate: "2024-05-30",
    abstract: "Formulation et caractérisation mécanique d'un nouveau type de béton intégrant des granulats de plastique recyclé pour la construction durable.",
    keywords: ["Génie Civil", "Matériaux", "Écologie", "Recyclage"],
    coverImage: "https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?q=80&w=2069&auto=format&fit=crop",
    price: 4000,
    isPaid: false,
    fileUrl: "/files/beton-eco.pdf"
  },

  // GÉOGRAPHIE
  {
    id: "doc-008",
    title: "Urbanisation et gestion des déchets à Bouaké",
    type: "Master",
    author: "Aissata Diallo",
    supervisor: "Dr. Kouamé N'Guessan",
    university: "Université Alassane Ouattara (UAO)",
    country: "Côte d'Ivoire",
    academicYear: "2022-2023",
    defenseDate: "2023-05-15",
    abstract: "Étude de l'impact de l'expansion urbaine sur les stratégies de collecte et de traitement des déchets ménagers dans la ville de Bouaké.",
    keywords: ["Géographie", "Urbanisme", "Environnement", "Bouaké"],
    coverImage: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=2070&auto=format&fit=crop",
    price: 2500,
    isPaid: false,
    fileUrl: "/files/geo-bouake.pdf"
  },

  // SOCIOLOGIE
  {
    id: "doc-009",
    title: "Les dynamiques de la famille monoparentale à Yopougon",
    type: "Master",
    author: "Clarisse Zahui",
    supervisor: "Pr. Francis Akindès",
    university: "Université Félix Houphouët-Boigny – Institut d'Ethno-Sociologie",
    country: "Côte d'Ivoire",
    academicYear: "2023-2024",
    defenseDate: "2024-01-20",
    abstract: "Enquête sociologique sur les défis économiques et éducatifs des familles monoparentales dans la commune de Yopougon.",
    keywords: ["Sociologie", "Famille", "Abidjan", "Société"],
    coverImage: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2070&auto=format&fit=crop",
    price: 2500,
    isPaid: false,
    fileUrl: "/files/socio-famille.pdf"
  },

  // MATHÉMATIQUES
  {
    id: "doc-010",
    title: "Modélisation stochastique des prix du cacao",
    type: "Doctorat",
    author: "Kouassi Yves",
    supervisor: "Pr. Saliou Touré",
    university: "Université Nangui Abrogoua (UNA)",
    country: "Côte d'Ivoire",
    academicYear: "2021-2024",
    defenseDate: "2024-03-10",
    abstract: "Application des équations différentielles stochastiques pour prédire la volatilité des prix du cacao sur le marché international.",
    keywords: ["Mathématiques", "Finance", "Cacao", "Modélisation"],
    coverImage: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2070&auto=format&fit=crop",
    price: 5000,
    isPaid: false,
    fileUrl: "/files/maths-cacao.pdf"
  },

  // AGRICULTURE
  {
    id: "doc-011",
    title: "Amélioration de la productivité de l'anacarde",
    type: "Ingénieur Agronome",
    author: "Moussa Kone",
    supervisor: "Dr. Siaka Traoré",
    university: "Institut National Polytechnique (INPHB) – ESA",
    country: "Côte d'Ivoire",
    academicYear: "2022-2023",
    defenseDate: "2023-10-05",
    abstract: "Techniques agro-écologiques pour optimiser le rendement des plantations d'anacarde dans le nord de la Côte d'Ivoire.",
    keywords: ["Agriculture", "Anacarde", "Agronomie", "Développement Durable"],
    coverImage: "https://images.unsplash.com/photo-1625246333195-58f21a708d68?q=80&w=1974&auto=format&fit=crop",
    price: 3500,
    isPaid: false,
    fileUrl: "/files/agro-anacarde.pdf"
  },
  {
    id: "doc-agro-002",
    title: "Culture hors-sol de la tomate en zone péri-urbaine",
    type: "Licence",
    author: "Fatou Cissé",
    supervisor: "Dr. Paul Yao",
    university: "Université Nangui Abrogoua (UNA)",
    country: "Côte d'Ivoire",
    academicYear: "2023-2024",
    defenseDate: "2024-07-12",
    abstract: "Rentabilité économique et technique de la production de tomates sous serre à Songon.",
    keywords: ["Agriculture", "Maraîchage", "Tomate", "Économie"],
    coverImage: "https://images.unsplash.com/photo-1592841200221-a6898f307baa?q=80&w=2070&auto=format&fit=crop",
    price: 2000,
    isPaid: false,
    fileUrl: "/files/tomate-hors-sol.pdf"
  },
  
  // PHYSIQUE
  {
    id: "doc-012",
    title: "Énergie solaire photovoltaïque en milieu rural",
    type: "Master",
    author: "Jean-Luc Bitty",
    supervisor: "Pr. David Monnet",
    university: "Université Félix Houphouët-Boigny – UFR SSMT",
    country: "Côte d'Ivoire",
    academicYear: "2023-2024",
    defenseDate: "2024-04-12",
    abstract: "Dimensionnement et optimisation de mini-réseaux solaires pour l'électrification des villages isolés en Côte d'Ivoire.",
    keywords: ["Physique", "Énergie", "Solaire", "Électricité"],
    coverImage: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2072&auto=format&fit=crop",
    price: 3000,
    isPaid: false,
    fileUrl: "/files/physique-solaire.pdf"
  }
];
