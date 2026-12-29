import { company } from '@/lib/company';
import { makeNumber, todayISO, uid } from './calc';
import type { BillingDocument, BillingWorkspace, CompanyProfile, LineItem } from './types';
import { emptyVehicle } from './types';

export const defaultCompany: CompanyProfile = {
  workspace: 'digital',
  companyName: company.name,
  legalName: company.name,
  address: company.address.fr,
  phone: company.digitalPhone,
  email: company.email,
  tagline: 'ENGINEERING IDEAS. DELIVERING IMPACT.',
  activity: 'Solutions digitales',
  validatorName: 'Pour la direction de 3G',
  rccm: company.rccm,
  idNat: company.idNat,
  taxId: company.taxId,
  invoicePrefix: 'FAC',
  proformaPrefix: 'PRO',
  bankName: 'Equity Bank',
  bankAccount: '511100128910756',
  defaultCurrency: 'USD',
  defaultTaxPercent: 16,
  defaultValidityDays: 15,
};

export const defaultGarage: CompanyProfile = {
  workspace: 'garage',
  companyName: '3G AUTO',
  legalName: '3G DIGITAL SOLUTIONS — Pôle Garage',
  address: company.address.fr,
  phone: company.garagePhone,
  email: company.email,
  tagline: 'ÉLECTRONIQUE · MÉCANIQUE · CARROSSERIE',
  activity: 'Électronique automobile, mécanique de pointe, carrosserie',
  validatorName: 'Chef d’atelier 3G AUTO',
  rccm: company.rccm,
  idNat: company.idNat,
  taxId: company.taxId,
  invoicePrefix: 'GAT',
  proformaPrefix: 'GAD',
  bankName: 'Equity Bank',
  bankAccount: '511100128910756',
  defaultCurrency: 'USD',
  defaultTaxPercent: 16,
  defaultValidityDays: 7,
};

export function profileFor(workspace: BillingWorkspace) {
  return workspace === 'garage' ? defaultGarage : defaultCompany;
}

export function emptyLine(): LineItem {
  return {
    id: uid('line'),
    designation: '',
    specifications: '',
    quantity: 1,
    unit: 'U',
    unitPrice: 0,
  };
}

export function createDraft(
  type: BillingDocument['type'],
  companyProfile: CompanyProfile,
  seq = 1,
): BillingDocument {
  const date = todayISO();
  const prefix = type === 'FACTURE' ? companyProfile.invoicePrefix : companyProfile.proformaPrefix;
  const garage = companyProfile.workspace === 'garage';

  return {
    id: uid('doc'),
    workspace: companyProfile.workspace,
    type,
    number: makeNumber(prefix, date, seq),
    date,
    validityDays: companyProfile.defaultValidityDays,
    currency: companyProfile.defaultCurrency,
    client: {
      name: '',
      contact: '',
      phone: '',
      address: '',
      email: '',
      reference: '',
    },
    vehicle: emptyVehicle(),
    interventionType: garage ? 'Diagnostic / réparation' : '',
    subject: '',
    items: [emptyLine()],
    discountPercent: 0,
    taxPercent: companyProfile.defaultTaxPercent,
    taxName: 'TVA',
    paymentTerms: garage ? '50 % à l’entrée, solde à la restitution' : '100 % à la commande',
    executionDelay: garage ? 'Selon diagnostic atelier' : 'Selon planning convenu',
    notes: '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    status: 'DRAFT',
  };
}
