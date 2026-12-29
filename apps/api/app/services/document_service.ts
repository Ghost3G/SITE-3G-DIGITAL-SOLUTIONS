import { DateTime } from 'luxon'
import CompanySetting from '#models/company_setting'
import Document from '#models/document'
import DocumentItem from '#models/document_item'
import DocumentTax from '#models/document_tax'
import Client from '#models/client'
import {
  Currency,
  DocumentStatus,
  DocumentType,
  PaymentStatus,
} from '#enums/billing'

type ItemInput = {
  description: string
  quantity: number
  unit?: string | null
  unitPrice: number
  discountRate?: number
  productServiceId?: number | null
}

type MetaInput = {
  subject?: string
  validityDays?: number
  discountPercent?: number
  taxPercent?: number
  taxName?: string
  paymentTerms?: string
  executionDelay?: string
  clientReference?: string
  vehiclePlate?: string
  vehicleBrand?: string
  vehicleModel?: string
  vehicleYear?: string
  vehicleMileage?: string
  vehicleVin?: string
  interventionType?: string
}

type DocumentPayload = {
  type: DocumentType
  currency?: Currency
  clientId?: number
  client?: Partial<Client>
  issueDate?: string
  dueDate?: string
  notes?: string | null
  terms?: string | null
  exchangeRate?: number | null
  discountTotal?: number
  taxName?: string
  taxRate?: number
  items: ItemInput[]
  meta?: MetaInput
  createdBy?: number | null
  workspace?: 'digital' | 'garage'
}

function round2(value: number) {
  return Math.round((value + Number.EPSILON) * 100) / 100
}

function encodeNotes(notes: string | null | undefined, meta?: MetaInput) {
  const payload = {
    text: notes || '',
    meta: meta || {},
  }
  return JSON.stringify(payload)
}

export function decodeNotes(raw: string | null | undefined): {
  text: string
  meta: MetaInput
} {
  if (!raw) return { text: '', meta: {} }
  try {
    const parsed = JSON.parse(raw) as { text?: string; meta?: MetaInput }
    if (parsed && typeof parsed === 'object' && ('text' in parsed || 'meta' in parsed)) {
      return { text: parsed.text || '', meta: parsed.meta || {} }
    }
  } catch {
    // plain text notes from older rows
  }
  return { text: raw, meta: {} }
}

function computeLine(item: ItemInput, position: number) {
  const quantity = Number(item.quantity || 0)
  const unitPrice = Number(item.unitPrice || 0)
  const discountRate = Number(item.discountRate || 0)
  const lineSubtotal = round2(quantity * unitPrice)
  const lineTotal = round2(lineSubtotal * (1 - discountRate / 100))
  return {
    position,
    description: item.description,
    quantity,
    unit: item.unit || 'U',
    unitPrice,
    discountRate,
    lineSubtotal,
    lineTotal,
    productServiceId: item.productServiceId ?? null,
  }
}

function computeTotals(
  lines: ReturnType<typeof computeLine>[],
  discountPercent: number,
  taxPercent: number
) {
  const itemsSubtotal = round2(lines.reduce((sum, line) => sum + line.lineTotal, 0))
  const discountTotal = round2(itemsSubtotal * (discountPercent / 100))
  const taxable = round2(itemsSubtotal - discountTotal)
  const taxTotal = round2(taxable * (taxPercent / 100))
  const total = round2(taxable + taxTotal)
  return { subtotal: itemsSubtotal, discountTotal, taxTotal, total, taxable }
}

export async function resolveClient(
  payload: DocumentPayload,
  userId?: number | null
): Promise<Client> {
  if (payload.clientId) {
    const existing = await Client.findOrFail(payload.clientId)
    if (payload.client) {
      existing.merge({
        name: payload.client.name ?? existing.name,
        contactPerson: payload.client.contactPerson ?? existing.contactPerson,
        email: payload.client.email ?? existing.email,
        phone: payload.client.phone ?? existing.phone,
        address: payload.client.address ?? existing.address,
        city: payload.client.city ?? existing.city,
        country: payload.client.country ?? existing.country,
        taxId: payload.client.taxId ?? existing.taxId,
      })
      await existing.save()
    }
    return existing
  }

  if (!payload.client?.name) {
    throw new Error('Client name is required')
  }

  const client = await Client.create({
    name: payload.client.name,
    contactPerson: payload.client.contactPerson ?? null,
    email: payload.client.email ?? null,
    phone: payload.client.phone ?? null,
    address: payload.client.address ?? null,
    city: payload.client.city ?? null,
    country: payload.client.country ?? 'RDC',
    taxId: payload.client.taxId ?? null,
    notes: payload.client.notes ?? null,
    isActive: true,
    createdBy: userId ?? null,
  })
  return client
}

async function syncItems(document: Document, items: ItemInput[]) {
  await DocumentItem.query().where('document_id', document.id).delete()
  const lines = items.map((item, index) => computeLine(item, index))
  for (const line of lines) {
    await DocumentItem.create({
      documentId: document.id,
      ...line,
    })
  }
  return lines
}

async function syncTax(
  document: Document,
  taxable: number,
  taxTotal: number,
  taxName: string,
  taxRate: number
) {
  await DocumentTax.query().where('document_id', document.id).delete()
  if (taxRate <= 0 || taxTotal <= 0) return
  await DocumentTax.create({
    documentId: document.id,
    taxId: null,
    name: taxName || 'TVA',
    rate: taxRate,
    taxableAmount: taxable,
    taxAmount: taxTotal,
  })
}

export async function createDocument(payload: DocumentPayload) {
  const client = await resolveClient(payload, payload.createdBy)
  const discountPercent = Number(payload.meta?.discountPercent ?? 0)
  const taxPercent = Number(payload.meta?.taxPercent ?? payload.taxRate ?? 0)
  const taxName = payload.meta?.taxName || payload.taxName || 'TVA'
  const lines = payload.items.map((item, index) => computeLine(item, index))
  const totals = computeTotals(lines, discountPercent, taxPercent)
  const issueDate = payload.issueDate
    ? DateTime.fromISO(payload.issueDate)
    : DateTime.now()
  const dueDate = payload.dueDate
    ? DateTime.fromISO(payload.dueDate)
    : payload.meta?.validityDays
      ? issueDate.plus({ days: payload.meta.validityDays })
      : null

  const document = await Document.create({
    type: payload.type,
    status: DocumentStatus.DRAFT,
    currency: payload.currency || Currency.USD,
    clientId: client.id,
    issueDate,
    dueDate,
    subtotal: totals.subtotal,
    discountTotal: totals.discountTotal,
    taxTotal: totals.taxTotal,
    total: totals.total,
    amountPaid: 0,
    paymentStatus: PaymentStatus.UNPAID,
    notes: encodeNotes(payload.notes, {
      ...payload.meta,
      discountPercent,
      taxPercent,
      taxName,
    }),
    terms: payload.terms ?? payload.meta?.paymentTerms ?? null,
    exchangeRate: payload.exchangeRate ?? null,
    createdBy: payload.createdBy ?? null,
    workspace: payload.workspace === 'garage' ? 'garage' : 'digital',
  })

  await syncItems(document, payload.items)
  await syncTax(document, totals.taxable, totals.taxTotal, taxName, taxPercent)
  return loadDocument(document.id)
}

export async function updateDocument(documentId: number, payload: DocumentPayload) {
  const document = await Document.findOrFail(documentId)
  if (document.status !== DocumentStatus.DRAFT) {
    throw new Error('Only draft documents can be updated')
  }

  const client = await resolveClient(
    {
      ...payload,
      clientId: payload.clientId || document.clientId,
    },
    payload.createdBy
  )

  const existingMeta = decodeNotes(document.notes).meta
  const meta = { ...existingMeta, ...(payload.meta || {}) }
  const discountPercent = Number(meta.discountPercent ?? 0)
  const taxPercent = Number(meta.taxPercent ?? payload.taxRate ?? 0)
  const taxName = meta.taxName || payload.taxName || 'TVA'
  const lines = payload.items.map((item, index) => computeLine(item, index))
  const totals = computeTotals(lines, discountPercent, taxPercent)
  const issueDate = payload.issueDate
    ? DateTime.fromISO(payload.issueDate)
    : document.issueDate
  const dueDate = payload.dueDate
    ? DateTime.fromISO(payload.dueDate)
    : meta.validityDays
      ? issueDate.plus({ days: meta.validityDays })
      : document.dueDate

  document.merge({
    type: payload.type || document.type,
    currency: payload.currency || document.currency,
    clientId: client.id,
    issueDate,
    dueDate,
    subtotal: totals.subtotal,
    discountTotal: totals.discountTotal,
    taxTotal: totals.taxTotal,
    total: totals.total,
    notes: encodeNotes(payload.notes ?? decodeNotes(document.notes).text, {
      ...meta,
      discountPercent,
      taxPercent,
      taxName,
    }),
    terms: payload.terms ?? meta.paymentTerms ?? document.terms,
    exchangeRate: payload.exchangeRate ?? document.exchangeRate,
  })
  await document.save()

  await syncItems(document, payload.items)
  await syncTax(document, totals.taxable, totals.taxTotal, taxName, taxPercent)
  return loadDocument(document.id)
}

export async function issueDocument(documentId: number) {
  // SQLite: avoid FOR UPDATE locks (can hang). Retry briefly on unique conflicts.
  const document = await Document.findOrFail(documentId)
  if (document.status !== DocumentStatus.DRAFT) {
    throw new Error('Only draft documents can be issued')
  }

  const workspace = document.workspace === 'garage' ? 'garage' : 'digital'
  const settings = await CompanySetting.current(workspace)
  const year = DateTime.now().year
  const prefix =
    document.type === DocumentType.FACTURE
      ? settings?.invoicePrefix || (workspace === 'garage' ? 'GAT' : 'FAC')
      : settings?.proformaPrefix || (workspace === 'garage' ? 'GAD' : 'PRO')

  let lastError: unknown
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      const last = await Document.query()
        .where('workspace', workspace)
        .where('type', document.type)
        .where('year', year)
        .whereNotNull('sequence')
        .orderBy('sequence', 'desc')
        .first()

      const sequence = (last?.sequence ?? 0) + 1
      const number = `${prefix}-${year}-${String(sequence).padStart(4, '0')}`

      document.merge({
        status: DocumentStatus.ISSUED,
        year,
        sequence,
        number,
        issuedAt: DateTime.now(),
      })
      await document.save()
      return loadDocument(document.id)
    } catch (error) {
      lastError = error
      // unique collision on (type, year, sequence) — retry
    }
  }
  throw lastError instanceof Error ? lastError : new Error('Unable to allocate document number')
}

export async function cancelDocument(documentId: number) {
  const document = await Document.findOrFail(documentId)
  if (document.status === DocumentStatus.CANCELLED) return loadDocument(document.id)
  if (document.status !== DocumentStatus.ISSUED) {
    throw new Error('Only issued documents can be cancelled')
  }
  document.merge({
    status: DocumentStatus.CANCELLED,
    cancelledAt: DateTime.now(),
    paymentStatus: PaymentStatus.UNPAID,
  })
  await document.save()
  return loadDocument(document.id)
}

export async function convertDocument(documentId: number, userId?: number | null) {
  const source = await loadDocument(documentId)
  if (!source) throw new Error('Document not found')
  if (source.type !== DocumentType.PRO_FORMA) {
    throw new Error('Only pro forma documents can be converted')
  }
  if (source.status !== DocumentStatus.ISSUED) {
    throw new Error('Only issued pro formas can be converted')
  }

  const { text, meta } = decodeNotes(source.notes)
  const invoice = await createDocument({
    type: DocumentType.FACTURE,
    workspace: source.workspace === 'garage' ? 'garage' : 'digital',
    currency: source.currency as Currency,
    clientId: source.clientId,
    issueDate: DateTime.now().toISODate() || undefined,
    notes: text,
    terms: source.terms,
    exchangeRate: source.exchangeRate ? Number(source.exchangeRate) : null,
    items: (source.items || []).map((item) => ({
      description: item.description,
      quantity: Number(item.quantity),
      unit: item.unit,
      unitPrice: Number(item.unitPrice),
      discountRate: Number(item.discountRate || 0),
      productServiceId: item.productServiceId,
    })),
    meta,
    createdBy: userId ?? source.createdBy,
  })

  if (!invoice) throw new Error('Conversion failed')
  invoice.convertedFromId = source.id
  await invoice.save()
  return loadDocument(invoice.id)
}

export async function loadDocument(id: number) {
  return Document.query()
    .where('id', id)
    .preload('client')
    .preload('items', (q) => q.orderBy('position', 'asc'))
    .preload('taxes')
    .first()
}

export function serializeDocument(document: Document) {
  const { text, meta } = decodeNotes(document.notes)
  return {
    id: document.id,
    workspace: document.workspace || 'digital',
    type: document.type,
    status: document.status,
    number: document.number,
    year: document.year,
    sequence: document.sequence,
    currency: document.currency,
    issueDate: document.issueDate?.toISODate?.() || document.issueDate,
    dueDate: document.dueDate?.toISODate?.() || document.dueDate,
    subtotal: Number(document.subtotal),
    discountTotal: Number(document.discountTotal),
    taxTotal: Number(document.taxTotal),
    total: Number(document.total),
    amountPaid: Number(document.amountPaid),
    paymentStatus: document.paymentStatus,
    notes: text,
    terms: document.terms,
    meta,
    client: document.client
      ? {
          id: document.client.id,
          name: document.client.name,
          contactPerson: document.client.contactPerson,
          email: document.client.email,
          phone: document.client.phone,
          address: document.client.address,
          city: document.client.city,
          country: document.client.country,
          taxId: document.client.taxId,
        }
      : null,
    items: (document.items || []).map((item) => ({
      id: item.id,
      description: item.description,
      quantity: Number(item.quantity),
      unit: item.unit,
      unitPrice: Number(item.unitPrice),
      discountRate: Number(item.discountRate),
      lineSubtotal: Number(item.lineSubtotal),
      lineTotal: Number(item.lineTotal),
      position: item.position,
    })),
    taxes: (document.taxes || []).map((tax) => ({
      id: tax.id,
      name: tax.name,
      rate: Number(tax.rate),
      taxableAmount: Number(tax.taxableAmount),
      taxAmount: Number(tax.taxAmount),
    })),
    convertedFromId: document.convertedFromId,
    createdAt: document.createdAt?.toISO?.() || document.createdAt,
    updatedAt: document.updatedAt?.toISO?.() || document.updatedAt,
    issuedAt: document.issuedAt?.toISO?.() || document.issuedAt,
    cancelledAt: document.cancelledAt?.toISO?.() || document.cancelledAt,
  }
}
