export const serviceKeys = [
  'web',
  'mobile',
  'design',
  'print',
  'events',
  'it',
  'numerisation',
  'automobile',
] as const;

export type ServiceKey = (typeof serviceKeys)[number];
