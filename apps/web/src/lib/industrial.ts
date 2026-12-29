export type LocaleText = { fr: string; en: string };

export const industrialCategories = [
  'embroidery',
  'cnc',
  'laser',
  'plasma',
  'print',
  'textile',
  'finishing',
] as const;

export type IndustrialCategory = (typeof industrialCategories)[number];

export const industrialTechnologies = [
  'embroidery',
  'cnc-router',
  'cnc-milling',
  'co2-laser',
  'fiber-laser',
  'laser-marking',
  'plasma',
  'oxyfuel',
  'solvent',
  'eco-solvent',
  'uv',
  'latex',
  'dtf',
  'dtg',
  'sublimation',
  'finishing',
] as const;

export type IndustrialTechnology = (typeof industrialTechnologies)[number];

export const machineStatuses = [
  'stopped',
  'problems',
  'preventive',
  'installation',
  'restoration',
] as const;

export type MachineStatus = (typeof machineStatuses)[number];

export const urgencyLevels = ['normal', 'urgent', 'critical'] as const;

export type UrgencyLevel = (typeof urgencyLevels)[number];

export type IndustrialMachine = {
  id: string;
  brand: string;
  model: string;
  category: IndustrialCategory;
  technology: IndustrialTechnology;
  summary: LocaleText;
  specs: LocaleText[];
};

export type ExpertiseCategory = {
  id: IndustrialCategory;
  image: string;
  imageAlt: LocaleText;
  brands: string[];
  types: LocaleText[];
  interventions: LocaleText[];
};

export const expertiseCategories: ExpertiseCategory[] = [
  {
    id: 'embroidery',
    image: '/brand/industrial/broderie-multi.jpg',
    imageAlt: {
      fr: 'Ligne de machines à broder industrielles multi-têtes',
      en: 'Line of multi-head industrial embroidery machines',
    },
    brands: ['ZSK', 'Tajima', 'Barudan', 'Happy', 'Brother', 'Dahao', 'SWF'],
    types: [
      { fr: 'Machines mono-tête', en: 'Single-head machines' },
      { fr: 'Machines multi-têtes', en: 'Multi-head machines' },
      { fr: 'Machines industrielles quatre têtes', en: 'Four-head industrial machines' },
      { fr: 'Machines industrielles grande capacité', en: 'High-capacity industrial machines' },
    ],
    interventions: [
      { fr: 'Diagnostic des systèmes électroniques', en: 'Electronic system diagnostics' },
      { fr: 'Maintenance des têtes de broderie', en: 'Embroidery head maintenance' },
      { fr: 'Synchronisation des têtes', en: 'Head synchronization' },
      { fr: 'Réglage des tensions', en: 'Tension adjustment' },
      { fr: 'Maintenance des moteurs', en: 'Motor maintenance' },
      { fr: 'Diagnostic des cartes de commande', en: 'Control board diagnostics' },
      { fr: 'Réparation des systèmes de déplacement', en: 'Motion system repair' },
      { fr: 'Remise en service des machines immobilisées', en: 'Return to service of stopped machines' },
    ],
  },
  {
    id: 'cnc',
    image: '/brand/industrial/cnc-router.jpg',
    imageAlt: {
      fr: 'Routeur CNC industriel en atelier',
      en: 'Industrial CNC router in a workshop',
    },
    brands: ['NC Studio', 'Syntec', 'Mach3', 'Mach4', 'RichAuto', 'DSP Controllers'],
    types: [
      { fr: 'CNC Router 3 axes', en: '3-axis CNC router' },
      { fr: 'CNC Router 4 axes', en: '4-axis CNC router' },
      { fr: 'CNC Router 5 axes', en: '5-axis CNC router' },
      { fr: 'CNC bois, aluminium, PVC et composites', en: 'Wood, aluminium, PVC and composite CNC' },
      { fr: 'Machines industrielles de gravure', en: 'Industrial engraving machines' },
    ],
    interventions: [
      { fr: 'Diagnostic des contrôleurs', en: 'Controller diagnostics' },
      { fr: 'Maintenance des servomoteurs', en: 'Servo motor maintenance' },
      { fr: 'Réparation des drivers', en: 'Driver repair' },
      { fr: 'Calibration des axes', en: 'Axis calibration' },
      { fr: 'Maintenance des broches', en: 'Spindle maintenance' },
      { fr: 'Réglage des systèmes de transmission', en: 'Transmission system adjustment' },
      { fr: 'Configuration des logiciels', en: 'Software configuration' },
      { fr: 'Maintenance mécanique et électronique', en: 'Mechanical and electronic maintenance' },
    ],
  },
  {
    id: 'laser',
    image: '/brand/industrial/laser-decoupe.jpg',
    imageAlt: {
      fr: 'Machine laser industrielle de découpe avec technicien',
      en: 'Industrial laser cutting machine with a technician',
    },
    brands: ['DXTECH', 'Trotec Speedy', 'Bodor', 'G.Weike', "Han's Laser", 'Thunder Laser', 'Golden Laser'],
    types: [
      { fr: 'CO2 Laser', en: 'CO2 Laser' },
      { fr: 'Fiber Laser', en: 'Fiber Laser' },
      { fr: 'Laser Engraving', en: 'Laser Engraving' },
      { fr: 'Laser Cutting', en: 'Laser Cutting' },
      { fr: 'Laser Marking', en: 'Laser Marking' },
    ],
    interventions: [
      { fr: 'Diagnostic des sources laser', en: 'Laser source diagnostics' },
      { fr: 'Maintenance des optiques', en: 'Optical maintenance' },
      { fr: 'Alignement du faisceau', en: 'Beam alignment' },
      { fr: 'Maintenance des systèmes de refroidissement', en: 'Cooling system maintenance' },
      { fr: 'Diagnostic des alimentations', en: 'Power supply diagnostics' },
      { fr: 'Maintenance des contrôleurs', en: 'Controller maintenance' },
      { fr: 'Réparation des systèmes de déplacement', en: 'Motion system repair' },
      { fr: 'Calibration et réglages', en: 'Calibration and adjustments' },
    ],
  },
  {
    id: 'plasma',
    image: '/brand/industrial/plasma-tole.jpg',
    imageAlt: {
      fr: 'Découpe de tôle sur table CNC industrielle',
      en: 'Sheet metal cutting on an industrial CNC table',
    },
    brands: ['DXTECH', 'Hypertherm', 'HNC', 'Kjellberg', 'ESAB'],
    types: [
      { fr: 'CNC Plasma Cutting', en: 'CNC Plasma Cutting' },
      { fr: 'Industrial Metal Cutting', en: 'Industrial Metal Cutting' },
      { fr: 'Oxyfuel Cutting', en: 'Oxyfuel Cutting' },
      { fr: 'CNC Sheet Metal Cutting', en: 'CNC Sheet Metal Cutting' },
    ],
    interventions: [
      { fr: 'Diagnostic des tables de découpe', en: 'Cutting table diagnostics' },
      { fr: 'Maintenance des torches', en: 'Torch maintenance' },
      { fr: 'Diagnostic des alimentations', en: 'Power supply diagnostics' },
      { fr: 'Réparation des moteurs', en: 'Motor repair' },
      { fr: 'Maintenance des systèmes CNC', en: 'CNC system maintenance' },
      { fr: 'Configuration des contrôleurs', en: 'Controller configuration' },
      { fr: 'Calibration des axes', en: 'Axis calibration' },
      { fr: 'Maintenance des systèmes de déplacement', en: 'Motion system maintenance' },
    ],
  },
  {
    id: 'print',
    image: '/brand/industrial/print-grand-format.jpg',
    imageAlt: {
      fr: 'Imprimante grand format industrielle en atelier',
      en: 'Industrial large-format printer in a workshop',
    },
    brands: ['D-SEN', 'Flora', 'Gongzheng', 'Wit-Color', 'Allwin', 'Epson', 'Roland', 'Mimaki', 'HP Latex', 'Mutoh'],
    types: [
      { fr: 'Solvent Printing', en: 'Solvent Printing' },
      { fr: 'Eco-Solvent Printing', en: 'Eco-Solvent Printing' },
      { fr: 'UV Printing', en: 'UV Printing' },
      { fr: 'Latex Printing', en: 'Latex Printing' },
      { fr: 'Large Format Banner Printing', en: 'Large Format Banner Printing' },
      { fr: 'Industrial Printing Systems', en: 'Industrial Printing Systems' },
    ],
    interventions: [
      { fr: "Maintenance des têtes d'impression", en: 'Printhead maintenance' },
      { fr: 'Diagnostic des cartes électroniques', en: 'Electronic board diagnostics' },
      { fr: 'Maintenance des pompes', en: 'Pump maintenance' },
      { fr: "Nettoyage des circuits d'encre", en: 'Ink circuit cleaning' },
      { fr: "Diagnostic des systèmes de circulation d'encre", en: 'Ink circulation diagnostics' },
      { fr: 'Calibration des couleurs', en: 'Colour calibration' },
      { fr: 'Réparation des alimentations', en: 'Power supply repair' },
      { fr: 'Maintenance des systèmes de chauffe', en: 'Heating system maintenance' },
      { fr: 'Maintenance des systèmes de déplacement', en: 'Motion system maintenance' },
      { fr: 'Configuration des logiciels RIP', en: 'RIP software configuration' },
    ],
  },
  {
    id: 'textile',
    image: '/brand/industrial/broderie-multi.jpg',
    imageAlt: {
      fr: 'Machines industrielles de production textile et broderie',
      en: 'Industrial textile and embroidery production machines',
    },
    brands: ['DTF', 'DTG', 'Sublimation', 'Heat Press'],
    types: [
      { fr: 'DTF Industrial Printers', en: 'DTF Industrial Printers' },
      { fr: 'DTG Printers', en: 'DTG Printers' },
      { fr: 'Sublimation Printers', en: 'Sublimation Printers' },
      { fr: 'Industrial Heat Press', en: 'Industrial Heat Press' },
      { fr: 'Textile Cutting Machines', en: 'Textile Cutting Machines' },
      { fr: 'Powder Shaker Systems', en: 'Powder Shaker Systems' },
    ],
    interventions: [
      { fr: 'Maintenance des têtes', en: 'Head maintenance' },
      { fr: "Maintenance des circuits d'encre", en: 'Ink circuit maintenance' },
      { fr: 'Diagnostic des pompes', en: 'Pump diagnostics' },
      { fr: "Maintenance des systèmes de circulation d'encre blanche", en: 'White ink circulation maintenance' },
      { fr: 'Réparation des systèmes de chauffe', en: 'Heating system repair' },
      { fr: 'Calibration', en: 'Calibration' },
      { fr: 'Diagnostic électronique', en: 'Electronic diagnostics' },
      { fr: 'Maintenance mécanique', en: 'Mechanical maintenance' },
    ],
  },
  {
    id: 'finishing',
    image: '/brand/industrial/print-grand-format.jpg',
    imageAlt: {
      fr: 'Équipement industriel d’impression grand format',
      en: 'Industrial large-format printing equipment',
    },
    brands: ['Roland', 'Graphtec', 'Industrial auxiliaries'],
    types: [
      { fr: 'Industrial Laminators', en: 'Industrial Laminators' },
      { fr: 'Large Format Laminators', en: 'Large Format Laminators' },
      { fr: 'Industrial Guillotines', en: 'Industrial Guillotines' },
      { fr: 'Automatic Cutting Machines', en: 'Automatic Cutting Machines' },
      { fr: 'Vinyl Cutting Plotters', en: 'Vinyl Cutting Plotters' },
      { fr: 'Industrial Compressors', en: 'Industrial Compressors' },
      { fr: 'Industrial Chillers', en: 'Industrial Chillers' },
      { fr: 'Cooling, extraction and air filtration systems', en: 'Cooling, extraction and air filtration systems' },
    ],
    interventions: [
      { fr: 'Diagnostic mécanique', en: 'Mechanical diagnostics' },
      { fr: 'Réparation électronique', en: 'Electronic repair' },
      { fr: 'Maintenance électrique', en: 'Electrical maintenance' },
      { fr: 'Maintenance hydraulique', en: 'Hydraulic maintenance' },
      { fr: 'Réparation des moteurs', en: 'Motor repair' },
      { fr: 'Maintenance des systèmes de refroidissement', en: 'Cooling system maintenance' },
      { fr: 'Remplacement des composants', en: 'Component replacement' },
      { fr: 'Installation et configuration', en: 'Installation and configuration' },
    ],
  },
];

export const industrialServices = [
  'diagnostics',
  'preventive',
  'corrective',
  'electronic',
  'mechanical',
  'cncConfig',
  'laser',
  'installation',
  'restoration',
  'spareParts',
  'training',
  'contracts',
] as const;

export type IndustrialService = (typeof industrialServices)[number];

export const industrialMachines: IndustrialMachine[] = [
  {
    id: 'zsk-sprint',
    brand: 'ZSK',
    model: 'Sprint series',
    category: 'embroidery',
    technology: 'embroidery',
    summary: {
      fr: 'Machines à broder industrielles ZSK, têtes multiples et production continue.',
      en: 'ZSK industrial embroidery machines for multi-head continuous production.',
    },
    specs: [
      { fr: 'Catégorie : broderie industrielle', en: 'Category: industrial embroidery' },
      { fr: 'Interventions : têtes, cartes, moteurs, synchronisation', en: 'Work: heads, boards, motors, synchronization' },
    ],
  },
  {
    id: 'zsk-racer',
    brand: 'ZSK',
    model: 'RACER series',
    category: 'embroidery',
    technology: 'embroidery',
    summary: {
      fr: 'Ligne ZSK RACER pour ateliers de broderie à cadence élevée.',
      en: 'ZSK RACER line for high-output embroidery workshops.',
    },
    specs: [
      { fr: 'Technologie : broderie multi-têtes', en: 'Technology: multi-head embroidery' },
      { fr: 'Support : diagnostic électronique et remise en service', en: 'Support: electronic diagnostics and recommissioning' },
    ],
  },
  {
    id: 'tajima-tmar',
    brand: 'Tajima',
    model: 'TMAR series',
    category: 'embroidery',
    technology: 'embroidery',
    summary: {
      fr: 'Machines Tajima multi-têtes pour production industrielle.',
      en: 'Tajima multi-head machines for industrial production.',
    },
    specs: [
      { fr: 'Marque : Tajima', en: 'Brand: Tajima' },
      { fr: 'Support : têtes, tensions, déplacement, cartes', en: 'Support: heads, tensions, motion, boards' },
    ],
  },
  {
    id: 'tajima-sai',
    brand: 'Tajima',
    model: 'SAI series',
    category: 'embroidery',
    technology: 'embroidery',
    summary: {
      fr: 'Machines Tajima SAI, y compris configurations compactes et industrielles.',
      en: 'Tajima SAI machines, including compact and industrial configurations.',
    },
    specs: [
      { fr: 'Technologie : broderie industrielle', en: 'Technology: industrial embroidery' },
      { fr: 'Support : diagnostic et maintenance préventive', en: 'Support: diagnostics and preventive maintenance' },
    ],
  },
  {
    id: 'barudan-bevt',
    brand: 'Barudan',
    model: 'BEVT series',
    category: 'embroidery',
    technology: 'embroidery',
    summary: {
      fr: 'Machines Barudan pour ateliers de broderie professionnels.',
      en: 'Barudan machines for professional embroidery workshops.',
    },
    specs: [
      { fr: 'Marque : Barudan', en: 'Brand: Barudan' },
      { fr: 'Support : électronique, mécanique et remise en service', en: 'Support: electronics, mechanics and recommissioning' },
    ],
  },
  {
    id: 'happy-hcr',
    brand: 'Happy',
    model: 'HCR / multi-head',
    category: 'embroidery',
    technology: 'embroidery',
    summary: {
      fr: 'Machines Happy mono-tête et multi-têtes.',
      en: 'Happy single-head and multi-head machines.',
    },
    specs: [
      { fr: 'Types : mono-tête et multi-têtes', en: 'Types: single-head and multi-head' },
      { fr: 'Support : moteurs, têtes et cartes de commande', en: 'Support: motors, heads and control boards' },
    ],
  },
  {
    id: 'brother-pr',
    brand: 'Brother',
    model: 'PR series',
    category: 'embroidery',
    technology: 'embroidery',
    summary: {
      fr: 'Machines Brother professionnelles de broderie.',
      en: 'Brother professional embroidery machines.',
    },
    specs: [
      { fr: 'Marque : Brother', en: 'Brand: Brother' },
      { fr: 'Support : diagnostic et maintenance', en: 'Support: diagnostics and maintenance' },
    ],
  },
  {
    id: 'dahao-control',
    brand: 'Dahao',
    model: 'Embroidery control systems',
    category: 'embroidery',
    technology: 'embroidery',
    summary: {
      fr: 'Systèmes de commande Dahao utilisés sur machines à broder industrielles.',
      en: 'Dahao control systems used on industrial embroidery machines.',
    },
    specs: [
      { fr: 'Système : commande électronique', en: 'System: electronic control' },
      { fr: 'Support : diagnostic cartes et paramétrage', en: 'Support: board diagnostics and setup' },
    ],
  },
  {
    id: 'swf-multi',
    brand: 'SWF',
    model: 'Multi-head series',
    category: 'embroidery',
    technology: 'embroidery',
    summary: {
      fr: 'Machines SWF multi-têtes pour production textile.',
      en: 'SWF multi-head machines for textile production.',
    },
    specs: [
      { fr: 'Marque : SWF', en: 'Brand: SWF' },
      { fr: 'Support : synchronisation et remise en service', en: 'Support: synchronization and recommissioning' },
    ],
  },
  {
    id: 'cnc-3axis',
    brand: 'CNC Router',
    model: '3-axis industrial router',
    category: 'cnc',
    technology: 'cnc-router',
    summary: {
      fr: 'Routeurs CNC 3 axes pour bois, PVC, aluminium et composites.',
      en: '3-axis CNC routers for wood, PVC, aluminium and composites.',
    },
    specs: [
      { fr: 'Contrôleurs fréquents : NC Studio, Mach3, Mach4, RichAuto, DSP', en: 'Common controllers: NC Studio, Mach3, Mach4, RichAuto, DSP' },
      { fr: 'Support : axes, broche, drivers, calibration', en: 'Support: axes, spindle, drivers, calibration' },
    ],
  },
  {
    id: 'cnc-4axis',
    brand: 'CNC Router',
    model: '4-axis industrial router',
    category: 'cnc',
    technology: 'cnc-router',
    summary: {
      fr: 'Routeurs CNC 4 axes pour usinage et gravure industrielle.',
      en: '4-axis CNC routers for industrial machining and engraving.',
    },
    specs: [
      { fr: 'Technologie : CNC 4 axes', en: 'Technology: 4-axis CNC' },
      { fr: 'Support : calibration et configuration logicielle', en: 'Support: calibration and software configuration' },
    ],
  },
  {
    id: 'cnc-5axis',
    brand: 'CNC Router',
    model: '5-axis industrial router',
    category: 'cnc',
    technology: 'cnc-milling',
    summary: {
      fr: 'Machines CNC 5 axes pour usinage complexe.',
      en: '5-axis CNC machines for complex machining.',
    },
    specs: [
      { fr: 'Technologie : fraisage CNC 5 axes', en: 'Technology: 5-axis CNC milling' },
      { fr: 'Support : servo, axes et maintenance mécanique', en: 'Support: servo, axes and mechanical maintenance' },
    ],
  },
  {
    id: 'syntec-cnc',
    brand: 'Syntec',
    model: 'CNC control systems',
    category: 'cnc',
    technology: 'cnc-milling',
    summary: {
      fr: 'Commandes numériques Syntec sur machines CNC industrielles.',
      en: 'Syntec numerical controls on industrial CNC machines.',
    },
    specs: [
      { fr: 'Système : Syntec', en: 'System: Syntec' },
      { fr: 'Support : diagnostic contrôleur et configuration', en: 'Support: controller diagnostics and configuration' },
    ],
  },
  {
    id: 'ncstudio-cnc',
    brand: 'NC Studio',
    model: 'Router control systems',
    category: 'cnc',
    technology: 'cnc-router',
    summary: {
      fr: 'Contrôleurs NC Studio sur routeurs CNC.',
      en: 'NC Studio controllers on CNC routers.',
    },
    specs: [
      { fr: 'Système : NC Studio', en: 'System: NC Studio' },
      { fr: 'Support : logiciel, axes et drivers', en: 'Support: software, axes and drivers' },
    ],
  },
  {
    id: 'trotec-speedy-100',
    brand: 'Trotec',
    model: 'Speedy 100',
    category: 'laser',
    technology: 'co2-laser',
    summary: {
      fr: 'Laser Trotec Speedy 100 pour gravure et découpe.',
      en: 'Trotec Speedy 100 laser for engraving and cutting.',
    },
    specs: [
      { fr: 'Technologie : CO2 / gravure et découpe', en: 'Technology: CO2 / engraving and cutting' },
      { fr: 'Support : optiques, source, refroidissement, calibration', en: 'Support: optics, source, cooling, calibration' },
    ],
  },
  {
    id: 'trotec-speedy-300',
    brand: 'Trotec',
    model: 'Speedy 300',
    category: 'laser',
    technology: 'co2-laser',
    summary: {
      fr: 'Laser Trotec Speedy 300 pour ateliers de production.',
      en: 'Trotec Speedy 300 laser for production workshops.',
    },
    specs: [
      { fr: 'Marque : Trotec Speedy', en: 'Brand: Trotec Speedy' },
      { fr: 'Support : maintenance laser et remise en service', en: 'Support: laser maintenance and recommissioning' },
    ],
  },
  {
    id: 'trotec-speedy-400',
    brand: 'Trotec',
    model: 'Speedy 400',
    category: 'laser',
    technology: 'co2-laser',
    summary: {
      fr: 'Laser Trotec Speedy 400 grand format.',
      en: 'Trotec Speedy 400 large-format laser.',
    },
    specs: [
      { fr: 'Technologie : CO2 Laser', en: 'Technology: CO2 Laser' },
      { fr: 'Support : alignement, optiques et contrôleur', en: 'Support: alignment, optics and controller' },
    ],
  },
  {
    id: 'dxtech-co2',
    brand: 'DXTECH',
    model: 'CO2 laser series',
    category: 'laser',
    technology: 'co2-laser',
    summary: {
      fr: 'Machines laser CO2 DXTECH de gravure et découpe.',
      en: 'DXTECH CO2 laser engraving and cutting machines.',
    },
    specs: [
      { fr: 'Marque : DXTECH', en: 'Brand: DXTECH' },
      { fr: 'Support : source, alimentation, déplacement', en: 'Support: source, power supply, motion' },
    ],
  },
  {
    id: 'dxtech-fiber',
    brand: 'DXTECH',
    model: 'Fiber laser series',
    category: 'laser',
    technology: 'fiber-laser',
    summary: {
      fr: 'Lasers fibre DXTECH pour découpe et marquage.',
      en: 'DXTECH fiber lasers for cutting and marking.',
    },
    specs: [
      { fr: 'Technologie : Fiber Laser', en: 'Technology: Fiber Laser' },
      { fr: 'Support : source fibre, refroidissement, axes', en: 'Support: fiber source, cooling, axes' },
    ],
  },
  {
    id: 'bodor-fiber',
    brand: 'Bodor',
    model: 'Fiber laser series',
    category: 'laser',
    technology: 'fiber-laser',
    summary: {
      fr: 'Machines laser fibre Bodor pour découpe industrielle.',
      en: 'Bodor fiber laser machines for industrial cutting.',
    },
    specs: [
      { fr: 'Marque : Bodor', en: 'Brand: Bodor' },
      { fr: 'Support : diagnostic et maintenance laser', en: 'Support: laser diagnostics and maintenance' },
    ],
  },
  {
    id: 'gweike-laser',
    brand: 'G.Weike',
    model: 'Laser series',
    category: 'laser',
    technology: 'co2-laser',
    summary: {
      fr: 'Machines laser G.Weike de gravure et découpe.',
      en: 'G.Weike laser engraving and cutting machines.',
    },
    specs: [
      { fr: 'Marque : G.Weike', en: 'Brand: G.Weike' },
      { fr: 'Support : optiques, contrôleur et calibration', en: 'Support: optics, controller and calibration' },
    ],
  },
  {
    id: 'hans-laser',
    brand: "Han's Laser",
    model: 'Industrial laser series',
    category: 'laser',
    technology: 'laser-marking',
    summary: {
      fr: "Systèmes Han's Laser de marquage et découpe.",
      en: "Han's Laser marking and cutting systems.",
    },
    specs: [
      { fr: 'Technologie : marquage et découpe laser', en: 'Technology: laser marking and cutting' },
      { fr: 'Support : source, alimentation et maintenance', en: 'Support: source, power supply and maintenance' },
    ],
  },
  {
    id: 'thunder-laser',
    brand: 'Thunder Laser',
    model: 'Laser series',
    category: 'laser',
    technology: 'co2-laser',
    summary: {
      fr: 'Machines Thunder Laser pour gravure et découpe.',
      en: 'Thunder Laser machines for engraving and cutting.',
    },
    specs: [
      { fr: 'Marque : Thunder Laser', en: 'Brand: Thunder Laser' },
      { fr: 'Support : maintenance et calibration', en: 'Support: maintenance and calibration' },
    ],
  },
  {
    id: 'golden-laser',
    brand: 'Golden Laser',
    model: 'Laser series',
    category: 'laser',
    technology: 'co2-laser',
    summary: {
      fr: 'Machines Golden Laser pour ateliers de production.',
      en: 'Golden Laser machines for production workshops.',
    },
    specs: [
      { fr: 'Marque : Golden Laser', en: 'Brand: Golden Laser' },
      { fr: 'Support : diagnostic et remise en service', en: 'Support: diagnostics and recommissioning' },
    ],
  },
  {
    id: 'dxtech-plasma',
    brand: 'DXTECH',
    model: 'CNC plasma series',
    category: 'plasma',
    technology: 'plasma',
    summary: {
      fr: 'Tables plasma CNC DXTECH pour découpe métal.',
      en: 'DXTECH CNC plasma tables for metal cutting.',
    },
    specs: [
      { fr: 'Technologie : CNC Plasma Cutting', en: 'Technology: CNC Plasma Cutting' },
      { fr: 'Support : torche, table, axes, contrôleur', en: 'Support: torch, table, axes, controller' },
    ],
  },
  {
    id: 'hypertherm-powermax',
    brand: 'Hypertherm',
    model: 'Powermax series',
    category: 'plasma',
    technology: 'plasma',
    summary: {
      fr: 'Sources plasma Hypertherm Powermax associées aux tables CNC.',
      en: 'Hypertherm Powermax plasma sources used with CNC tables.',
    },
    specs: [
      { fr: 'Marque : Hypertherm', en: 'Brand: Hypertherm' },
      { fr: 'Support : diagnostic alimentation et torche', en: 'Support: power supply and torch diagnostics' },
    ],
  },
  {
    id: 'hnc-plasma',
    brand: 'HNC',
    model: 'CNC plasma control',
    category: 'plasma',
    technology: 'plasma',
    summary: {
      fr: 'Contrôleurs HNC sur tables de découpe plasma.',
      en: 'HNC controllers on plasma cutting tables.',
    },
    specs: [
      { fr: 'Système : HNC', en: 'System: HNC' },
      { fr: 'Support : configuration et calibration', en: 'Support: configuration and calibration' },
    ],
  },
  {
    id: 'kjellberg-plasma',
    brand: 'Kjellberg',
    model: 'Plasma systems',
    category: 'plasma',
    technology: 'plasma',
    summary: {
      fr: 'Systèmes plasma Kjellberg pour découpe industrielle.',
      en: 'Kjellberg plasma systems for industrial cutting.',
    },
    specs: [
      { fr: 'Marque : Kjellberg', en: 'Brand: Kjellberg' },
      { fr: 'Support : source, torche et maintenance', en: 'Support: source, torch and maintenance' },
    ],
  },
  {
    id: 'esab-cutting',
    brand: 'ESAB',
    model: 'Cutting systems',
    category: 'plasma',
    technology: 'oxyfuel',
    summary: {
      fr: 'Systèmes ESAB de découpe plasma et oxycoupage.',
      en: 'ESAB plasma and oxyfuel cutting systems.',
    },
    specs: [
      { fr: 'Technologies : plasma et oxyfuel', en: 'Technologies: plasma and oxyfuel' },
      { fr: 'Support : diagnostic et maintenance', en: 'Support: diagnostics and maintenance' },
    ],
  },
  {
    id: 'dsen-solvent',
    brand: 'D-SEN',
    model: 'Large format series',
    category: 'print',
    technology: 'solvent',
    summary: {
      fr: 'Imprimantes grand format D-SEN pour bannières et production.',
      en: 'D-SEN large-format printers for banners and production.',
    },
    specs: [
      { fr: 'Technologie : solvent / grand format', en: 'Technology: solvent / large format' },
      { fr: "Support : têtes, encre, pompes, déplacement", en: 'Support: heads, ink, pumps, motion' },
    ],
  },
  {
    id: 'flora-print',
    brand: 'Flora',
    model: 'Large format series',
    category: 'print',
    technology: 'eco-solvent',
    summary: {
      fr: 'Imprimantes Flora grand format.',
      en: 'Flora large-format printers.',
    },
    specs: [
      { fr: 'Marque : Flora', en: 'Brand: Flora' },
      { fr: 'Support : maintenance têtes et circuits d’encre', en: 'Support: head and ink circuit maintenance' },
    ],
  },
  {
    id: 'gongzheng-print',
    brand: 'Gongzheng',
    model: 'Large format series',
    category: 'print',
    technology: 'solvent',
    summary: {
      fr: 'Imprimantes Gongzheng pour production bannière.',
      en: 'Gongzheng printers for banner production.',
    },
    specs: [
      { fr: 'Marque : Gongzheng', en: 'Brand: Gongzheng' },
      { fr: 'Support : électronique, chauffe et RIP', en: 'Support: electronics, heating and RIP' },
    ],
  },
  {
    id: 'witcolor-print',
    brand: 'Wit-Color',
    model: 'Large format series',
    category: 'print',
    technology: 'uv',
    summary: {
      fr: 'Imprimantes Wit-Color grand format, y compris UV.',
      en: 'Wit-Color large-format printers, including UV.',
    },
    specs: [
      { fr: 'Marque : Wit-Color', en: 'Brand: Wit-Color' },
      { fr: 'Support : têtes, UV et calibration', en: 'Support: heads, UV and calibration' },
    ],
  },
  {
    id: 'allwin-print',
    brand: 'Allwin',
    model: 'Large format series',
    category: 'print',
    technology: 'solvent',
    summary: {
      fr: 'Imprimantes Allwin grand format.',
      en: 'Allwin large-format printers.',
    },
    specs: [
      { fr: 'Marque : Allwin', en: 'Brand: Allwin' },
      { fr: 'Support : maintenance et remise en service', en: 'Support: maintenance and recommissioning' },
    ],
  },
  {
    id: 'epson-surecolor',
    brand: 'Epson',
    model: 'SureColor series',
    category: 'print',
    technology: 'eco-solvent',
    summary: {
      fr: 'Imprimantes Epson SureColor grand format.',
      en: 'Epson SureColor large-format printers.',
    },
    specs: [
      { fr: 'Marque : Epson', en: 'Brand: Epson' },
      { fr: 'Support : têtes, calibration et électronique', en: 'Support: heads, calibration and electronics' },
    ],
  },
  {
    id: 'roland-truevis',
    brand: 'Roland',
    model: 'TrueVIS series',
    category: 'print',
    technology: 'eco-solvent',
    summary: {
      fr: 'Imprimantes Roland TrueVIS pour production print.',
      en: 'Roland TrueVIS printers for print production.',
    },
    specs: [
      { fr: 'Marque : Roland', en: 'Brand: Roland' },
      { fr: 'Support : têtes, encre et déplacement', en: 'Support: heads, ink and motion' },
    ],
  },
  {
    id: 'mimaki-jv',
    brand: 'Mimaki',
    model: 'JV / CJV series',
    category: 'print',
    technology: 'eco-solvent',
    summary: {
      fr: 'Imprimantes Mimaki grand format.',
      en: 'Mimaki large-format printers.',
    },
    specs: [
      { fr: 'Marque : Mimaki', en: 'Brand: Mimaki' },
      { fr: 'Support : maintenance et calibration couleur', en: 'Support: maintenance and colour calibration' },
    ],
  },
  {
    id: 'hp-latex',
    brand: 'HP Latex',
    model: 'Latex series',
    category: 'print',
    technology: 'latex',
    summary: {
      fr: 'Imprimantes HP Latex grand format.',
      en: 'HP Latex large-format printers.',
    },
    specs: [
      { fr: 'Technologie : Latex Printing', en: 'Technology: Latex Printing' },
      { fr: 'Support : têtes, chauffe et maintenance', en: 'Support: heads, heating and maintenance' },
    ],
  },
  {
    id: 'mutoh-valuejet',
    brand: 'Mutoh',
    model: 'ValueJet series',
    category: 'print',
    technology: 'eco-solvent',
    summary: {
      fr: 'Imprimantes Mutoh ValueJet.',
      en: 'Mutoh ValueJet printers.',
    },
    specs: [
      { fr: 'Marque : Mutoh', en: 'Brand: Mutoh' },
      { fr: 'Support : têtes, pompes et électronique', en: 'Support: heads, pumps and electronics' },
    ],
  },
  {
    id: 'dtf-industrial',
    brand: 'DTF',
    model: 'Industrial DTF printer',
    category: 'textile',
    technology: 'dtf',
    summary: {
      fr: 'Imprimantes DTF industrielles et systèmes poudre.',
      en: 'Industrial DTF printers and powder systems.',
    },
    specs: [
      { fr: 'Technologie : DTF', en: 'Technology: DTF' },
      { fr: "Support : têtes, encre blanche, chauffe", en: 'Support: heads, white ink, heating' },
    ],
  },
  {
    id: 'dtg-printer',
    brand: 'DTG',
    model: 'Direct-to-garment printer',
    category: 'textile',
    technology: 'dtg',
    summary: {
      fr: 'Imprimantes DTG pour production textile.',
      en: 'DTG printers for textile production.',
    },
    specs: [
      { fr: 'Technologie : DTG', en: 'Technology: DTG' },
      { fr: 'Support : têtes, circulation d’encre, calibration', en: 'Support: heads, ink circulation, calibration' },
    ],
  },
  {
    id: 'sublimation-printer',
    brand: 'Sublimation',
    model: 'Industrial sublimation printer',
    category: 'textile',
    technology: 'sublimation',
    summary: {
      fr: 'Imprimantes de sublimation industrielles.',
      en: 'Industrial sublimation printers.',
    },
    specs: [
      { fr: 'Technologie : sublimation', en: 'Technology: sublimation' },
      { fr: 'Support : têtes, encre et maintenance', en: 'Support: heads, ink and maintenance' },
    ],
  },
  {
    id: 'heat-press',
    brand: 'Heat Press',
    model: 'Industrial heat press',
    category: 'textile',
    technology: 'sublimation',
    summary: {
      fr: 'Presses à chaud industrielles pour textile.',
      en: 'Industrial heat presses for textile.',
    },
    specs: [
      { fr: 'Équipement : presse à chaud', en: 'Equipment: heat press' },
      { fr: 'Support : chauffe, mécanique et électrique', en: 'Support: heating, mechanics and electrics' },
    ],
  },
  {
    id: 'powder-shaker',
    brand: 'DTF',
    model: 'Powder shaker system',
    category: 'textile',
    technology: 'dtf',
    summary: {
      fr: 'Systèmes de poudre et séchage associés aux lignes DTF.',
      en: 'Powder and curing systems used with DTF lines.',
    },
    specs: [
      { fr: 'Équipement : powder shaker', en: 'Equipment: powder shaker' },
      { fr: 'Support : mécanique, chauffe et électronique', en: 'Support: mechanics, heating and electronics' },
    ],
  },
  {
    id: 'laminator',
    brand: 'Laminator',
    model: 'Industrial large format laminator',
    category: 'finishing',
    technology: 'finishing',
    summary: {
      fr: 'Plastifieuses industrielles grand format.',
      en: 'Industrial large-format laminators.',
    },
    specs: [
      { fr: 'Équipement : plastifieuse', en: 'Equipment: laminator' },
      { fr: 'Support : mécanique, chauffe et moteurs', en: 'Support: mechanics, heating and motors' },
    ],
  },
  {
    id: 'guillotine',
    brand: 'Guillotine',
    model: 'Industrial guillotine',
    category: 'finishing',
    technology: 'finishing',
    summary: {
      fr: 'Massicots industriels pour ateliers print.',
      en: 'Industrial guillotines for print workshops.',
    },
    specs: [
      { fr: 'Équipement : massicot industriel', en: 'Equipment: industrial guillotine' },
      { fr: 'Support : mécanique, hydraulique et sécurité', en: 'Support: mechanics, hydraulics and safety' },
    ],
  },
  {
    id: 'roland-plotter',
    brand: 'Roland',
    model: 'Vinyl cutter',
    category: 'finishing',
    technology: 'finishing',
    summary: {
      fr: 'Plotters de découpe vinyle Roland et équivalents.',
      en: 'Roland vinyl cutting plotters and equivalent machines.',
    },
    specs: [
      { fr: 'Équipement : plotter vinyle', en: 'Equipment: vinyl plotter' },
      { fr: 'Support : lame, déplacement et électronique', en: 'Support: blade, motion and electronics' },
    ],
  },
  {
    id: 'industrial-chiller',
    brand: 'Chiller',
    model: 'Industrial cooling system',
    category: 'finishing',
    technology: 'finishing',
    summary: {
      fr: 'Groupes froids et systèmes de refroidissement industriels.',
      en: 'Industrial chillers and cooling systems.',
    },
    specs: [
      { fr: 'Équipement : chiller / refroidissement', en: 'Equipment: chiller / cooling' },
      { fr: 'Support : diagnostic et maintenance', en: 'Support: diagnostics and maintenance' },
    ],
  },
  {
    id: 'industrial-compressor',
    brand: 'Compressor',
    model: 'Industrial compressor',
    category: 'finishing',
    technology: 'finishing',
    summary: {
      fr: 'Compresseurs industriels pour lignes de production.',
      en: 'Industrial compressors for production lines.',
    },
    specs: [
      { fr: 'Équipement : compresseur industriel', en: 'Equipment: industrial compressor' },
      { fr: 'Support : mécanique, électrique et installation', en: 'Support: mechanics, electrics and installation' },
    ],
  },
  {
    id: 'extraction-system',
    brand: 'Extraction',
    model: 'Industrial extraction and filtration',
    category: 'finishing',
    technology: 'finishing',
    summary: {
      fr: 'Systèmes d’extraction et de filtration d’air industriels.',
      en: 'Industrial extraction and air filtration systems.',
    },
    specs: [
      { fr: 'Équipement : extraction et filtration', en: 'Equipment: extraction and filtration' },
      { fr: 'Support : installation, moteurs et maintenance', en: 'Support: installation, motors and maintenance' },
    ],
  },
];

export function localize(locale: string, value: LocaleText) {
  return locale === 'en' ? value.en : value.fr;
}

export const PHOTO_MIME = ['image/jpeg', 'image/png', 'image/webp'] as const;
export const DOC_MIME = ['application/pdf', 'video/mp4', 'video/quicktime', 'video/webm'] as const;
export const MAX_PHOTOS = 8;
export const MAX_DOCS = 3;
export const MAX_PHOTO_BYTES = 8 * 1024 * 1024;
export const MAX_DOC_BYTES = 20 * 1024 * 1024;
