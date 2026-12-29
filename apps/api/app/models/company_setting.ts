import { CompanySettingSchema } from '#database/schema'
import { belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Tax from '#models/tax'

export type BillingWorkspace = 'digital' | 'garage'

export default class CompanySetting extends CompanySettingSchema {
  @belongsTo(() => Tax, { foreignKey: 'defaultTaxId' })
  declare defaultTax: BelongsTo<typeof Tax>

  static normalizeWorkspace(value?: string | null): BillingWorkspace {
    return value === 'garage' ? 'garage' : 'digital'
  }

  static async current(workspace: BillingWorkspace = 'digital') {
    const row = await this.query().where('workspace', workspace).first()
    if (row) return row
    if (workspace === 'digital') {
      return this.query().orderBy('id', 'asc').first()
    }
    return this.ensureGarageProfile()
  }

  static async ensureGarageProfile() {
    const digital = (await this.query().where('workspace', 'digital').first())
      || (await this.query().orderBy('id', 'asc').first())
    if (!digital) return null

    return this.create({
      workspace: 'garage',
      companyName: '3G AUTO',
      legalName: '3G DIGITAL SOLUTIONS — Pôle Garage',
      address: digital.address,
      city: digital.city,
      country: digital.country || 'RDC',
      phone: '+243 825 306 392',
      email: digital.email,
      website: digital.website,
      taxId: digital.taxId,
      rccm: digital.rccm,
      idNat: digital.idNat,
      bankName: digital.bankName,
      bankAccount: digital.bankAccount,
      defaultCurrency: digital.defaultCurrency || 'USD',
      defaultTaxId: digital.defaultTaxId,
      defaultPaymentTermsDays: 7,
      invoicePrefix: 'GAT',
      proformaPrefix: 'GAD',
      invoiceFooter: 'Véhicule restitué après contrôle atelier.',
    })
  }
}
