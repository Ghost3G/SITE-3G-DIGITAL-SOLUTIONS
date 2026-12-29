import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    this.schema.alterTable('company_settings', (table) => {
      table.string('workspace', 20).notNullable().defaultTo('digital')
    })

    this.schema.alterTable('documents', (table) => {
      table.string('workspace', 20).notNullable().defaultTo('digital')
    })

    this.defer(async (db) => {
      await db.from('company_settings').update({ workspace: 'digital' })
      await db.from('documents').update({ workspace: 'digital' })

      const digital = await db.from('company_settings').where('workspace', 'digital').first()
      const existingGarage = await db.from('company_settings').where('workspace', 'garage').first()
      if (digital && !existingGarage) {
        await db.table('company_settings').insert({
          workspace: 'garage',
          company_name: '3G AUTO',
          legal_name: '3G DIGITAL SOLUTIONS — Pôle Garage',
          address: digital.address,
          city: digital.city,
          country: digital.country || 'RDC',
          phone: digital.phone,
          email: digital.email,
          website: digital.website,
          tax_id: digital.tax_id,
          rccm: digital.rccm,
          id_nat: digital.id_nat,
          bank_name: digital.bank_name,
          bank_account: digital.bank_account,
          default_currency: digital.default_currency || 'USD',
          default_tax_id: digital.default_tax_id,
          default_payment_terms_days: 7,
          invoice_prefix: 'GAT',
          proforma_prefix: 'GAD',
          invoice_footer: 'Véhicule restitué après contrôle atelier.',
          created_at: new Date().toISOString().replace('T', ' ').slice(0, 19),
          updated_at: new Date().toISOString().replace('T', ' ').slice(0, 19),
        })
      }
    })

    this.schema.alterTable('company_settings', (table) => {
      table.unique(['workspace'], { indexName: 'company_settings_workspace_unique' })
    })

    this.schema.alterTable('documents', (table) => {
      table.dropUnique(['type', 'year', 'sequence'], 'documents_type_year_sequence_unique')
      table.unique(['workspace', 'type', 'year', 'sequence'], {
        indexName: 'documents_workspace_type_year_sequence_unique',
      })
      table.index(['workspace', 'status'], 'documents_workspace_status_index')
    })
  }

  async down() {
    this.schema.alterTable('documents', (table) => {
      table.dropIndex(['workspace', 'status'], 'documents_workspace_status_index')
      table.dropUnique(
        ['workspace', 'type', 'year', 'sequence'],
        'documents_workspace_type_year_sequence_unique'
      )
      table.unique(['type', 'year', 'sequence'], {
        indexName: 'documents_type_year_sequence_unique',
      })
      table.dropColumn('workspace')
    })

    this.schema.alterTable('company_settings', (table) => {
      table.dropUnique(['workspace'], 'company_settings_workspace_unique')
      table.dropColumn('workspace')
    })
  }
}
