export type DocType = 'PRO_FORMA' | 'FACTURE';
export type Currency = 'USD' | 'CDF';
export type BillingWorkspace = 'digital' | 'garage';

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

export type VehicleInfo = {
  plate: string;
  brand: string;
  model: string;
  year: string;
  mileage: string;
  vin: string;
};

export type BillingDocument = {
  id: string;
  workspace: BillingWorkspace;
  type: DocType;
  number: string;
  date: string;
  validityDays: number;
  currency: Currency;
  client: ClientInfo;
  vehicle: VehicleInfo;
  interventionType: string;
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
  workspace: BillingWorkspace;
  companyName: string;
  legalName: string;
  address: string;
  phone: string;
  email: string;
  tagline: string;
  activity: string;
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

export function emptyVehicle(): VehicleInfo {
  return { plate: '', brand: '', model: '', year: '', mileage: '', vin: '' };
}
