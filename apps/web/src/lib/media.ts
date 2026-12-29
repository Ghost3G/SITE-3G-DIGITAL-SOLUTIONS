import type { ServiceKey } from '@/lib/services';

export const serviceImages: Record<ServiceKey, string> = {
  web: '/brand/service-web.jpg',
  mobile: '/brand/service-mobile.jpg',
  design: '/brand/service-design.jpg',
  print: '/brand/service-print.jpg',
  events: '/brand/work-event.jpg',
  it: '/brand/service-it.jpg',
  numerisation: '/brand/service-numerisation.jpg',
  automobile: '/brand/garage/lc300.jpg',
};

export const workImages = [
  { id: '01', src: '/brand/work-web.jpg', titleKey: 'web' as const, tag: 'Web · Produit' },
  { id: '02', src: '/brand/work-brand.jpg', titleKey: 'brand' as const, tag: 'Branding · Print' },
  { id: '03', src: '/brand/service-mobile.jpg', titleKey: 'app' as const, tag: 'Mobile · UX' },
  { id: '04', src: '/brand/work-event.jpg', titleKey: 'event' as const, tag: 'Événementiel' },
];

export const marqueeItemsFr = [
  'Design graphique',
  'Direction artistique',
  'Branding',
  'Sites & logiciels',
  'Full stack',
  'Garage 3G AUTO',
  'OBD2 · Autel',
  'Mécanique · Carrosserie',
  'Kinshasa',
];

export const marqueeItemsEn = [
  'Graphic design',
  'Art direction',
  'Branding',
  'Web & software',
  'Full stack',
  '3G AUTO garage',
  'OBD2 · Autel',
  'Mechanics · Bodywork',
  'Kinshasa',
];
