export type DocType = 'PRO_FORMA' | 'FACTURE';
export type Currency = 'USD' | 'CDF';

export type LineItem = {
  id: string;
  designation: string;
  specifications: string;
  quantity: number;
  unit: string;
  unitPrice: number;
};

export type ClientInfo = {
  name: string;
  contact: string;
  phone: string;
  address: string;
  email: string;
  reference: string;
};

export type BillingDocument = {
  id: string;
  type: DocType;
  number: string;
  date: string;
  validityDays: number;
  currency: Currency;
  client: ClientInfo;
  subject: string;
  items: LineItem[];
  discountPercent: number;
  taxPercent: number;
  taxName: string;
  paymentTerms: string;
  executionDelay: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
  status: 'DRAFT' | 'ISSUED' | 'CANCELLED';
};

export type CompanyProfile = {
  companyName: string;
  legalName: string;
  address: string;
  phone: string;
  email: string;
  tagline: string;
  validatorName: string;
  rccm: string;
  idNat: string;
  taxId: string;
  invoicePrefix: string;
  proformaPrefix: string;
  bankName: string;
  bankAccount: string;
  defaultCurrency: Currency;
  defaultTaxPercent: number;
  defaultValidityDays: number;
};
