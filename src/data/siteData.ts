export type ServiceCategory = 'all' | 'electro' | 'ftv_smart' | 'security';

export type DemandOption =
  | 'Cenová ponuka: Elektroinštalácia (Dom / Byt / Hala)'
  | 'Cenová ponuka: Fotovoltika (FTV) na kľúč'
  | 'Cenová ponuka: Inteligentná domácnosť (Smart Home)'
  | 'Cenová ponuka: Kamerový & Zabezpečovací systém'
  | 'Odborná revízia a prehliadka (OPaOS) do 1000V';

export interface ServiceItem {
  id: string;
  categories: Exclude<ServiceCategory, 'all'>[];
  badge: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  details: string[];
  demandType: DemandOption;
  iconKey:
    | 'building'
    | 'sun'
    | 'home'
    | 'camera'
    | 'shield'
    | 'document'
    | 'switchboard'
    | 'flame'
    | 'bolt';
}

export interface ProjectReference {
  title: string;
  description: string;
}

export interface LocationItem {
  city: string;
  eta: string;
  note: string;
}

export const COMPANY_INFO = {
  name: 'EL-Mik elektro s.r.o.',
  ico: '53 118 732',
  foundedYear: 2008,
  phoneDisplay: '+421 918 118 613',
  phoneShort: '0918 118 613',
  phoneHref: 'tel:+421918118613',
  email: 'elmikelektro@gmail.com',
  facebookUrl: 'https://www.facebook.com/profile.php?id=100057544655448',
  addressStreet: 'Lipová 1293/13',
  addressCity: '059 01 Spišská Belá',
  addressCountry: 'Slovenská republika',
  workingHours: 'Pondelok – Sobota: 07:00 – 19:00',
  logoUrl: '/logo.png',
  heroRightBgUrl: '/images/hero-electrical.webp',
  heroLeftOverlayUrl: '/images/service-switchboards.webp',
  aboutImageUrl: '/images/about-electrician.webp',
  projectsBgUrl: '/images/projects-switchboard.webp',
  projectsMainUrl: '/images/projects-switchboard.webp',
  careerTeamUrl: '/images/service-switchboards.webp',
};

export const SERVICE_FILTERS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'Všetky služby' },
  { id: 'electro', label: 'Elektroinštalácie & Revízie' },
  { id: 'ftv_smart', label: 'Fotovoltika (FTV) & Smart Home' },
  { id: 'security', label: 'Kamery & Zabezpečenie' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'service-detail-1',
    categories: ['electro'],
    badge: 'Elektroinštalácie',
    title: 'Kompletné elektroinštalácie (Domy, Byty & Haly)',
    description:
      'Silnoprúdové a slaboprúdové rozvody pre novostavby, rekonštrukcie rodinných domov, bytov, apartmánov a priemyselných objektov.',
    image: '/images/service-installations.webp',
    imageAlt: 'Elektroinštalácie Kežmarok a Spišská Belá',
    details: [
      'Novostavby rodinných domov, bytov a priemyselných hál',
      'Výmena starých hliníkových rozvodov za meď',
      'Dovoz elektroinštalačného materiálu priamo na stavbu',
    ],
    demandType: 'Cenová ponuka: Elektroinštalácia (Dom / Byt / Hala)',
    iconKey: 'building',
  },
  {
    id: 'service-detail-2',
    categories: ['ftv_smart'],
    badge: 'Fotovoltika (FTV)',
    title: 'Fotovoltika (FTV) na kľúč pre domy a firmy',
    description:
      'Návrh, montáž a zapojenie fotovoltických elektrární, hybridných meničov a batériových úložísk vrátane revízie a pripojenia.',
    image: '/images/service-photovoltaics.webp',
    imageAlt: 'Fotovoltika Kežmarok a Spišská Belá',
    details: [
      'Hybridné FTV systémy s batériovým úložiskom a virtuálnou batériou',
      'Prepojenie FTV s ohrevom TÚV a nabíjaním elektromobilov (Wallbox)',
      'Kompletná elektro-revízia a dokumentácia pre distribučnú sústavu',
    ],
    demandType: 'Cenová ponuka: Fotovoltika (FTV) na kľúč',
    iconKey: 'sun',
  },
  {
    id: 'service-detail-3',
    categories: ['ftv_smart'],
    badge: 'Smart Home',
    title: 'Inteligentné riadenie domácnosti (Smart Home)',
    description:
      'Moderná inteligentná elektroinštalácia – automatizácia osvetlenia, tienenia, kúrenia, prístupu a riadenie spotreby z FTV.',
    image: '/images/service-smarthome.webp',
    imageAlt: 'Inteligentná domácnosť Smart Home Kežmarok a Poprad',
    details: [
      'Ovládanie svetiel, žalúzií, kúrenia a brány cez mobilnú aplikáciu',
      'Individuálne scény (odchod z domu, nočný režim, dovolenka)',
    ],
    demandType: 'Cenová ponuka: Inteligentná domácnosť (Smart Home)',
    iconKey: 'home',
  },
  {
    id: 'service-detail-4',
    categories: ['security'],
    badge: 'Kamery & Alarmy',
    title: 'Kamerové (CCTV) & Zabezpečovacie systémy (Alarmy)',
    description:
      'Návrh a certifikovaná montáž IP kamerových systémov s mobilným náhľadom a elektronických zabezpečovacích systémov pre domy, penzióny a firmy.',
    image: '/images/service-cctv.webp',
    imageAlt: 'Kamerové a zabezpečovacie systémy CCTV a alarmy Kežmarok a Spišská Belá',
    details: [
      'IP kamery s vysokým rozlíšením, nočným videním a živým náhľadom v mobile',
      'Drôtové aj bezdrôtové alarmy s detektormi pohybu, dymu a zaplavenia',
      'Certifikovaná montáž držiteľom licencie na technickú službu (SBS)',
    ],
    demandType: 'Cenová ponuka: Kamerový & Zabezpečovací systém',
    iconKey: 'shield',
  },
  {
    id: 'service-detail-5',
    categories: ['electro'],
    badge: 'Revízie OPaOS',
    title: 'Odborné prehliadky a revízie do 1000V',
    description:
      'Východiskové a periodické revízne správy elektrických zariadení a bleskozvodov pre kolaudácie, poisťovne a prevádzky.',
    image: '/images/service-inspections.webp',
    imageAlt: 'Revízie elektroinštalácií Kežmarok a Spišská Belá',
    details: [
      'Kolaudačné revízne správy pre domy, byty, FTV a firmy',
      'Meranie impedancie slučiek, izolačných odporov a prúdových chráničov',
      'Revízie bleskozvodov a odstraňovanie zistených závad',
    ],
    demandType: 'Odborná revízia a prehliadka (OPaOS) do 1000V',
    iconKey: 'document',
  },
  {
    id: 'service-detail-6',
    categories: ['electro', 'ftv_smart'],
    badge: 'Elektrické vykurovanie',
    title: 'Elektrické podlahové kúrenie & Ohrev odkvapov',
    description:
      'Inštalácia elektrického podlahového vykurovania a protimrazovej ochrany strešných žľabov, zvodov a príjazdových ciest.',
    image: '/images/service-heating.webp',
    imageAlt: 'Elektrické podlahové kúrenie a ohrev žľabov Tatry',
    details: [
      'Vykurovacie rohože a káble s presnou zónovou reguláciou',
      'Ochrana žľabov a odkvapov pred zamŕzaním pre tatranský región',
      'Možnosť prepojenia so Smart Home a fotovoltikou',
    ],
    demandType: 'Cenová ponuka: Elektroinštalácia (Dom / Byt / Hala)',
    iconKey: 'flame',
  },
];

export const REALIZED_PROJECTS: ProjectReference[] = [
  {
    title: 'Elektroinštalácie rodinných domov a novostavieb, Spišská Belá & Kežmarok',
    description:
      'Kompletná silnoprúdová a slaboprúdová kabeláž, domové rozvádzače, bleskozvody a revízne správy.',
  },
  {
    title: 'Apartmánové domy a penzióny, Vysoké Tatry & Ždiar',
    description:
      'Inteligentné riadenie domácnosti (Smart Home), elektrické podlahové kúrenie, ohrev žľabov a kamerové systémy.',
  },
  {
    title: 'Fotovoltické elektrárne (FTV) na kľúč, okres Kežmarok & Poprad',
    description:
      'Montáž fotovoltických panelov, hybridných meničov, batériových úložísk a kompletné oživenie s revíziou.',
  },
  {
    title: 'Zabezpečovacie a kamerové systémy (CCTV), región Spiš',
    description:
      'Inštalácia alarmov a IP kamier s mobilným náhľadom pre rodinné domy, sklady a prevádzky.',
  },
  {
    title: 'Odborné prehliadky a revízie (OPaOS) do 1000V',
    description:
      'Východiskové a periodické revízie elektrických zariadení a bleskozvodov pre kolaudácie a firmy.',
  },
];

export const CERTIFIED_BRANDS: string[] = [
  'HAGER',
  'SCHNEIDER',
  'LEGRAND',
  'EATON',
  'OBO BETTERMANN',
  'SCHRACK',
];

export const LOCATIONS: LocationItem[] = [
  {
    city: 'Spišská Belá',
    eta: 'okres Kežmarok',
    note: 'Kompletné elektroinštalácie, fotovoltika (FTV) a revízie',
  },
  {
    city: 'Kežmarok',
    eta: 'okres Kežmarok',
    note: 'Elektroinštalácie, fotovoltika, kamery, alarmy a revízie',
  },
  {
    city: 'Poprad',
    eta: 'okres Poprad',
    note: 'Domy, byty, Smart Home, fotovoltika a priemyselné rozvody',
  },
  {
    city: 'Vysoké Tatry',
    eta: 'tatranský región',
    note: 'Hotely, apartmány, ohrev žľabov, Smart Home a CCTV',
  },
  {
    city: 'Stará Ľubovňa',
    eta: 'okres Stará Ľubovňa',
    note: 'Elektroinštalácie, bleskozvody, FTV a revízie do 1000V',
  },
  {
    city: 'Veľká Lomnica',
    eta: 'okres Kežmarok',
    note: 'Novostavby, rezidencie, Smart Home a fotovoltika',
  },
  {
    city: 'Huncovce',
    eta: 'okres Kežmarok',
    note: 'Elektroinštalácie, zabezpečovacie systémy a revízie',
  },
  {
    city: 'Slovenská Ves',
    eta: 'okres Kežmarok',
    note: 'Bleskozvody, prípojky a domové elektroinštalácie',
  },
  {
    city: 'Tatranská Kotlina',
    eta: 'Vysoké Tatry',
    note: 'Penzióny, kamerové systémy a elektrické vykurovanie',
  },
  {
    city: 'Lendak',
    eta: 'okres Kežmarok',
    note: 'Rodinné domy, fotovoltika a elektrické prípojky',
  },
  {
    city: 'Ždiar',
    eta: 'Belianske Tatry',
    note: 'Ubytovacie zariadenia, ohrev odkvapov a alarmy',
  },
  {
    city: 'Tatranská Javorina',
    eta: 'Vysoké Tatry',
    note: 'Horské objekty, elektroinštalácie a revízie',
  },
  {
    city: 'Červený Kláštor',
    eta: 'Pieniny',
    note: 'Rekreačné objekty, kamery a bleskozvody',
  },
  {
    city: 'Podolínec',
    eta: 'okres Stará Ľubovňa',
    note: 'Elektro revízie, fotovoltika a montáže',
  },
];

export const DEMAND_PILLS: { label: string; value: DemandOption }[] = [
  {
    label: 'Elektroinštalácia',
    value: 'Cenová ponuka: Elektroinštalácia (Dom / Byt / Hala)',
  },
  {
    label: 'Fotovoltika (FTV)',
    value: 'Cenová ponuka: Fotovoltika (FTV) na kľúč',
  },
  {
    label: 'Smart Home',
    value: 'Cenová ponuka: Inteligentná domácnosť (Smart Home)',
  },
  {
    label: 'Kamery & Alarmy',
    value: 'Cenová ponuka: Kamerový & Zabezpečovací systém',
  },
  {
    label: 'Revízia OPaOS',
    value: 'Odborná revízia a prehliadka (OPaOS) do 1000V',
  },
];
