import { company } from '@/lib/company';
import { makeNumber, todayISO, uid } from './calc';
import type { BillingDocument, CompanyProfile, LineItem } from './types';

export const defaultCompany: CompanyProfile = {
  companyName: company.name,
  legalName: company.name,
  address: company.address.fr,
  phone: company.phones.join(' / '),
  email: company.email,
  tagline: 'ENGINEERING IDEAS. DELIVERING IMPACT.',
  validatorName: 'Direction 3G',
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

  return {
    id: uid('doc'),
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
    subject: '',
    items: [emptyLine()],
    discountPercent: 0,
    taxPercent: companyProfile.defaultTaxPercent,
    taxName: 'TVA',
    paymentTerms: '100 % à la commande',
    executionDelay: 'Selon planning convenu',
    notes: '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    status: 'DRAFT',
  };
}
