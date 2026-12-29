import vine from '@vinejs/vine'

const clientFields = {
  name: vine.string().trim().minLength(1).maxLength(191),
  contactPerson: vine.string().trim().maxLength(191).optional(),
  email: vine.string().email().maxLength(254).optional(),
  phone: vine.string().trim().maxLength(50).optional(),
  address: vine.string().trim().maxLength(255).optional(),
  city: vine.string().trim().maxLength(100).optional(),
  country: vine.string().trim().maxLength(100).optional(),
  taxId: vine.string().trim().maxLength(100).optional(),
  notes: vine.string().trim().optional(),
  isActive: vine.boolean().optional(),
}

export const clientValidator = vine.create(clientFields)

const documentItem = vine.object({
  description: vine.string().trim().minLength(1).maxLength(500),
  quantity: vine.number().min(0),
  unit: vine.string().trim().maxLength(30).optional(),
  unitPrice: vine.number().min(0),
  discountRate: vine.number().min(0).max(100).optional(),
  productServiceId: vine.number().optional(),
})

export const documentValidator = vine.create({
  type: vine.enum(['FACTURE', 'PRO_FORMA'] as const),
  workspace: vine.enum(['digital', 'garage'] as const).optional(),
  currency: vine.enum(['USD', 'CDF'] as const).optional(),
  clientId: vine.number().optional(),
  client: vine.object(clientFields).optional(),
  issueDate: vine.string().optional(),
  dueDate: vine.string().optional(),
  notes: vine.string().optional(),
  terms: vine.string().optional(),
  exchangeRate: vine.number().optional(),
  discountTotal: vine.number().min(0).optional(),
  taxName: vine.string().trim().maxLength(100).optional(),
  taxRate: vine.number().min(0).max(100).optional(),
  items: vine.array(documentItem).minLength(1),
  meta: vine
    .object({
      subject: vine.string().optional(),
      validityDays: vine.number().optional(),
      discountPercent: vine.number().optional(),
      taxPercent: vine.number().optional(),
      taxName: vine.string().optional(),
      paymentTerms: vine.string().optional(),
      executionDelay: vine.string().optional(),
      clientReference: vine.string().optional(),
      vehiclePlate: vine.string().optional(),
      vehicleBrand: vine.string().optional(),
      vehicleModel: vine.string().optional(),
      vehicleYear: vine.string().optional(),
      vehicleMileage: vine.string().optional(),
      vehicleVin: vine.string().optional(),
      interventionType: vine.string().optional(),
    })
    .optional(),
})

export const companySettingsValidator = vine.create({
  companyName: vine.string().trim().minLength(1).maxLength(191).optional(),
  legalName: vine.string().trim().maxLength(191).optional(),
  address: vine.string().trim().maxLength(255).optional(),
  city: vine.string().trim().maxLength(100).optional(),
  country: vine.string().trim().maxLength(100).optional(),
  phone: vine.string().trim().maxLength(80).optional(),
  email: vine.string().email().maxLength(254).optional(),
  website: vine.string().trim().maxLength(255).optional(),
  rccm: vine.string().trim().maxLength(100).optional(),
  idNat: vine.string().trim().maxLength(100).optional(),
  taxId: vine.string().trim().maxLength(100).optional(),
  invoicePrefix: vine.string().trim().maxLength(20).optional(),
  proformaPrefix: vine.string().trim().maxLength(20).optional(),
  defaultCurrency: vine.enum(['USD', 'CDF'] as const).optional(),
  defaultPaymentTermsDays: vine.number().min(0).optional(),
  invoiceFooter: vine.string().optional(),
  bankName: vine.string().trim().maxLength(191).optional(),
  bankAccount: vine.string().trim().maxLength(191).optional(),
})
