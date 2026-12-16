import { defaultCompany } from './defaults';
import type { BillingDocument, CompanyProfile } from './types';

const DOCS_KEY = '3gds_billing_docs';
const COMPANY_KEY = '3gds_billing_company';

export function loadDocuments(): BillingDocument[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(DOCS_KEY);
    return raw ? (JSON.parse(raw) as BillingDocument[]) : [];
  } catch {
    return [];
  }
}

export function saveDocuments(docs: BillingDocument[]) {
  window.localStorage.setItem(DOCS_KEY, JSON.stringify(docs));
}

export function upsertDocument(doc: BillingDocument) {
  const docs = loadDocuments();
  const index = docs.findIndex((d) => d.id === doc.id);
  const next = { ...doc, updatedAt: new Date().toISOString() };
  if (index >= 0) docs[index] = next;
  else docs.unshift(next);
  saveDocuments(docs);
  return next;
}

export function loadCompany(): CompanyProfile {
  if (typeof window === 'undefined') return defaultCompany;
  try {
    const raw = window.localStorage.getItem(COMPANY_KEY);
    // Merge defaults so newly added legal fields (RCCM, ID.NAT, N° IMPÔT) appear
    // even if an older localStorage profile exists without them.
    return raw ? { ...defaultCompany, ...(JSON.parse(raw) as Partial<CompanyProfile>) } : defaultCompany;
  } catch {
    return defaultCompany;
  }
}

export function saveCompany(profile: CompanyProfile) {
  window.localStorage.setItem(COMPANY_KEY, JSON.stringify(profile));
}

export function nextSequence(type: BillingDocument['type']) {
  const docs = loadDocuments().filter((d) => d.type === type);
  return docs.length + 1;
}
