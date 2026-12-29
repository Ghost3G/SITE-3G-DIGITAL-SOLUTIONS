import { BaseSeeder } from '@adonisjs/lucid/seeders'
import CompanySetting from '#models/company_setting'
import Tax from '#models/tax'

export default class extends BaseSeeder {
  /**
   * Doit s'exécuter après 02_tax_seeder (référence la TVA par défaut).
   */
  async run() {
    const existing = await CompanySetting.current()
    if (existing) return

    const tva = await Tax.findBy('name', 'TVA')

    await CompanySetting.create({
      workspace: 'digital',
      companyName: '3G Digital Solutions',
      legalName: '3G Digital Solutions',
      country: 'RDC',
      phone: '+243 899 137 398',
      email: 'contact@3gdigitalsolutions.com',
      rccm: 'CD/KNG/RCCM/26-B-1501',
      idNat: '01-F4300-N98456X',
      taxId: 'A2616429T',
      defaultCurrency: 'USD',
      defaultTaxId: tva?.id ?? null,
      defaultPaymentTermsDays: 30,
      invoicePrefix: 'FAC',
      proformaPrefix: 'PRO',
      bankName: 'Equity Bank',
      bankAccount: '511100128910756',
      invoiceFooter: 'Merci pour votre confiance.',
    })

    await CompanySetting.create({
      workspace: 'garage',
      companyName: '3G AUTO',
      legalName: '3G DIGITAL SOLUTIONS — Pôle Garage',
      country: 'RDC',
      phone: '+243 825 306 392',
      email: 'contact@3gdigitalsolutions.com',
      rccm: 'CD/KNG/RCCM/26-B-1501',
      idNat: '01-F4300-N98456X',
      taxId: 'A2616429T',
      defaultCurrency: 'USD',
      defaultTaxId: tva?.id ?? null,
      defaultPaymentTermsDays: 7,
      invoicePrefix: 'GAT',
      proformaPrefix: 'GAD',
      bankName: 'Equity Bank',
      bankAccount: '511100128910756',
      invoiceFooter: 'Véhicule restitué après contrôle atelier.',
    })
  }
}
