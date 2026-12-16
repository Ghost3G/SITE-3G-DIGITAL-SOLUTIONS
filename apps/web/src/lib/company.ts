export const company = {
  name: '3G DIGITAL SOLUTIONS',
  shortName: '3G',
  tagline: {
    fr: 'Solutions digitales sur mesure',
    en: 'Custom digital solutions',
  },
  location: {
    fr: 'Kinshasa · République Démocratique du Congo',
    en: 'Kinshasa · Democratic Republic of the Congo',
  },
  email: 'contact@3gdigitalsolutions.com',
  /** Affichage principal (les 2 lignes sont aussi WhatsApp) */
  phone: '+243 899 137 398',
  phones: ['+243 899 137 398', '+243 825 306 392'] as const,
  whatsapp: '+243899137398',
  whatsappNumbers: ['+243899137398', '+243825306392'] as const,
  address: {
    fr: 'Kinshasa, République Démocratique du Congo',
    en: 'Kinshasa, Democratic Republic of the Congo',
  },
  rccm: 'CD/KNG/RCCM/26-B-1501',
  idNat: '01-F4300-N98456X',
  taxId: 'A2616429T',
} as const;
