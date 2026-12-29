import type { BillingDocument, BillingWorkspace, CompanyProfile, Currency, DocType } from './types';
import { emptyVehicle } from './types';
import { emptyLine, profileFor } from './defaults';
import { uid } from './calc';

const TOKEN_KEY = '3gds_token';

export function getApiBase() {
  return process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333';
}

export function getToken() {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string) {
  window.localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  window.localStorage.removeItem(TOKEN_KEY);
}

type ApiDoc = {
  id: number;
  workspace?: BillingWorkspace;
  type: DocType;
  status: BillingDocument['status'];
  number: string | null;
  currency: Currency;
  issueDate: string;
  dueDate: string | null;
  notes: string;
  terms: string | null;
  meta?: {
    subject?: string;
    validityDays?: number;
    discountPercent?: number;
    taxPercent?: number;
    taxName?: string;
    paymentTerms?: string;
    executionDelay?: string;
    clientReference?: string;
    vehiclePlate?: string;
    vehicleBrand?: string;
    vehicleModel?: string;
    vehicleYear?: string;
    vehicleMileage?: string;
    vehicleVin?: string;
    interventionType?: string;
  };
  client: {
    id: number;
    name: string;
    contactPerson: string | null;
    email: string | null;
    phone: string | null;
    address: string | null;
    taxId: string | null;
  } | null;
  items: Array<{
    id: number;
    description: string;
    quantity: number;
    unit: string | null;
    unitPrice: number;
  }>;
  taxes: Array<{ name: string; rate: number }>;
  createdAt?: string;
  updatedAt?: string;
};

async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers = new Headers(init.headers || {});
  headers.set('Accept', 'application/json');
  if (!headers.has('Content-Type') && init.body) {
    headers.set('Content-Type', 'application/json');
  }
  if (token) headers.set('Authorization', `Bearer ${token}`);

  const res = await fetch(`${getApiBase()}/api/v1${path}`, { ...init, headers });
  if (res.status === 401) {
    clearToken();
    throw new Error('unauthorized');
  }
  if (!res.ok) {
    let message = `HTTP ${res.status}`;
    try {
      const body = await res.json();
      message = body.message || body.error || message;
    } catch {
      // ignore
    }
    throw new Error(message);
  }
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export async function fetchProfile() {
  return apiFetch<{ id: number; email: string }>('/account/profile');
}

export async function logoutApi() {
  try {
    await apiFetch('/account/logout', { method: 'POST' });
  } catch {
    // ignore network errors on logout
  } finally {
    clearToken();
  }
}

export async function fetchCompanySettings(
  workspace: BillingWorkspace = 'digital',
): Promise<CompanyProfile> {
  const fallback = profileFor(workspace);
  try {
    const raw = await apiFetch<{
      workspace?: BillingWorkspace;
      companyName: string;
      legalName: string | null;
      address: string | null;
      phone: string | null;
      email: string | null;
      rccm: string | null;
      idNat: string | null;
      taxId: string | null;
      invoicePrefix: string;
      proformaPrefix: string;
      bankName: string | null;
      bankAccount: string | null;
      defaultCurrency: Currency;
      defaultPaymentTermsDays: number;
      invoiceFooter: string | null;
    }>(`/company-settings?workspace=${workspace}`);

    return {
      ...fallback,
      workspace,
      companyName: raw.companyName || fallback.companyName,
      legalName: raw.legalName || raw.companyName || fallback.legalName,
      address: raw.address || fallback.address,
      phone: raw.phone || fallback.phone,
      email: raw.email || fallback.email,
      rccm: raw.rccm || fallback.rccm,
      idNat: raw.idNat || fallback.idNat,
      taxId: raw.taxId || fallback.taxId,
      invoicePrefix: raw.invoicePrefix || fallback.invoicePrefix,
      proformaPrefix: raw.proformaPrefix || fallback.proformaPrefix,
      bankName: raw.bankName || fallback.bankName,
      bankAccount: raw.bankAccount || fallback.bankAccount,
      defaultCurrency: raw.defaultCurrency || fallback.defaultCurrency,
      defaultValidityDays: raw.defaultPaymentTermsDays || fallback.defaultValidityDays,
      tagline: fallback.tagline,
      activity: fallback.activity,
      validatorName: fallback.validatorName,
      defaultTaxPercent: fallback.defaultTaxPercent,
    };
  } catch {
    return fallback;
  }
}

export async function saveCompanySettings(profile: CompanyProfile) {
  return apiFetch(`/company-settings?workspace=${profile.workspace}`, {
    method: 'PUT',
    body: JSON.stringify({
      companyName: profile.companyName,
      legalName: profile.legalName,
      address: profile.address,
      phone: profile.phone,
      email: profile.email,
      rccm: profile.rccm,
      idNat: profile.idNat,
      taxId: profile.taxId,
      invoicePrefix: profile.invoicePrefix,
      proformaPrefix: profile.proformaPrefix,
      bankName: profile.bankName,
      bankAccount: profile.bankAccount,
      defaultCurrency: profile.defaultCurrency,
      defaultPaymentTermsDays: profile.defaultValidityDays,
    }),
  });
}

function splitDescription(description: string) {
  const [designation, ...rest] = description.split(' — ');
  return {
    designation: designation || '',
    specifications: rest.join(' — '),
  };
}

export function apiDocToLocal(doc: ApiDoc): BillingDocument {
  const tax = doc.taxes?.[0];
  const meta = doc.meta || {};
  return {
    id: String(doc.id),
    workspace: doc.workspace === 'garage' ? 'garage' : 'digital',
    type: doc.type,
    number: doc.number || `BROUILLON-${doc.id}`,
    date: String(doc.issueDate).slice(0, 10),
    validityDays: meta.validityDays ?? 15,
    currency: doc.currency,
    client: {
      name: doc.client?.name || '',
      contact: doc.client?.contactPerson || '',
      phone: doc.client?.phone || '',
      address: doc.client?.address || '',
      email: doc.client?.email || '',
      reference: meta.clientReference || doc.client?.taxId || '',
    },
    vehicle: {
      plate: meta.vehiclePlate || '',
      brand: meta.vehicleBrand || '',
      model: meta.vehicleModel || '',
      year: meta.vehicleYear || '',
      mileage: meta.vehicleMileage || '',
      vin: meta.vehicleVin || '',
    },
    interventionType: meta.interventionType || '',
    subject: meta.subject || '',
    items:
      doc.items?.length > 0
        ? doc.items.map((item) => {
            const parts = splitDescription(item.description);
            return {
              id: String(item.id),
              designation: parts.designation,
              specifications: parts.specifications,
              quantity: Number(item.quantity),
              unit: item.unit || 'U',
              unitPrice: Number(item.unitPrice),
            };
          })
        : [emptyLine()],
    discountPercent: meta.discountPercent ?? 0,
    taxPercent: meta.taxPercent ?? tax?.rate ?? 16,
    taxName: meta.taxName || tax?.name || 'TVA',
    paymentTerms: meta.paymentTerms || doc.terms || '',
    executionDelay: meta.executionDelay || '',
    notes: doc.notes || '',
    createdAt: doc.createdAt || new Date().toISOString(),
    updatedAt: doc.updatedAt || new Date().toISOString(),
    status: doc.status,
  };
}

function localToPayload(doc: BillingDocument) {
  return {
    type: doc.type,
    workspace: doc.workspace,
    currency: doc.currency,
    issueDate: doc.date,
    notes: doc.notes,
    terms: doc.paymentTerms,
    taxName: doc.taxName,
    taxRate: doc.taxPercent,
    client: {
      name: doc.client.name || 'Client',
      contactPerson: doc.client.contact || undefined,
      email: doc.client.email || undefined,
      phone: doc.client.phone || undefined,
      address: doc.client.address || undefined,
      taxId: doc.client.reference || undefined,
      country: 'RDC',
    },
    items: doc.items
      .filter((item) => item.designation.trim() || item.unitPrice > 0)
      .map((item) => ({
        description: item.specifications
          ? `${item.designation} — ${item.specifications}`
          : item.designation || 'Prestation',
        quantity: Number(item.quantity) || 0,
        unit: item.unit || 'U',
        unitPrice: Number(item.unitPrice) || 0,
        discountRate: 0,
      })),
    meta: {
      subject: doc.subject,
      validityDays: doc.validityDays,
      discountPercent: doc.discountPercent,
      taxPercent: doc.taxPercent,
      taxName: doc.taxName,
      paymentTerms: doc.paymentTerms,
      executionDelay: doc.executionDelay,
      clientReference: doc.client.reference,
      vehiclePlate: doc.vehicle?.plate,
      vehicleBrand: doc.vehicle?.brand,
      vehicleModel: doc.vehicle?.model,
      vehicleYear: doc.vehicle?.year,
      vehicleMileage: doc.vehicle?.mileage,
      vehicleVin: doc.vehicle?.vin,
      interventionType: doc.interventionType,
    },
  };
}

export async function listDocuments(workspace: BillingWorkspace = 'digital'): Promise<BillingDocument[]> {
  const res = await apiFetch<{ data: ApiDoc[] }>(`/documents?limit=100&workspace=${workspace}`);
  return (res.data || []).map(apiDocToLocal);
}

export async function saveDocument(doc: BillingDocument): Promise<BillingDocument> {
  const payload = localToPayload(doc);
  if (!payload.items.length) {
    payload.items = [
      {
        description: 'Prestation',
        quantity: 1,
        unit: 'U',
        unitPrice: 0,
        discountRate: 0,
      },
    ];
  }

  const isPersisted = /^\d+$/.test(doc.id);
  const saved = isPersisted
    ? await apiFetch<ApiDoc>(`/documents/${doc.id}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
      })
    : await apiFetch<ApiDoc>('/documents', {
        method: 'POST',
        body: JSON.stringify(payload),
      });

  return apiDocToLocal(saved);
}

export async function issueDocument(id: string): Promise<BillingDocument> {
  const saved = await apiFetch<ApiDoc>(`/documents/${id}/issue`, { method: 'POST' });
  return apiDocToLocal(saved);
}

export async function convertDocument(id: string): Promise<BillingDocument> {
  const saved = await apiFetch<ApiDoc>(`/documents/${id}/convert`, { method: 'POST' });
  return apiDocToLocal(saved);
}

export function createLocalDraft(type: DocType, company: CompanyProfile): BillingDocument {
  const garage = company.workspace === 'garage';
  return {
    id: uid('draft'),
    workspace: company.workspace,
    type,
    number: 'BROUILLON',
    date: new Date().toISOString().slice(0, 10),
    validityDays: company.defaultValidityDays,
    currency: company.defaultCurrency,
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
    taxPercent: company.defaultTaxPercent,
    taxName: 'TVA',
    paymentTerms: garage ? '50 % à l’entrée, solde à la restitution' : '100 % à la commande',
    executionDelay: garage ? 'Selon diagnostic atelier' : 'Selon planning convenu',
    notes: '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    status: 'DRAFT',
  };
}
