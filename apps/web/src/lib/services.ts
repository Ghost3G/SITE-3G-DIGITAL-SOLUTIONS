export const serviceKeys = [
  'web',
  'mobile',
  'design',
  'print',
  'events',
  'it',
  'numerisation',
] as const;

export type ServiceKey = (typeof serviceKeys)[number];
