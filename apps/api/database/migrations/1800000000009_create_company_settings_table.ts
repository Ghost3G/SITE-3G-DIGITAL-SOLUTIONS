import { BaseSchema } from '@adonisjs/lucid/schema'

/**
 * Paramètres de l'entreprise (une seule ligne).
 */
export default class extends BaseSchema {
  protected tableName = 'company_settings'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.string('company_name', 191).notNullable()
      table.string('legal_name', 191).nullable()
      table.string('address', 255).nullable()
      table.string('city', 100).nullable()
      table.string('country', 100).nullable()
      table.string('phone', 50).nullable()
      table.string('email', 254).nullable()
      table.string('website', 255).nullable()
      // RCCM / Id. Nat. / NIF
      table.string('tax_id', 100).nullable()
      table.string('rccm', 100).nullable()
      table.string('id_nat', 100).nullable()
      table.string('logo_path', 255).nullable()

      table.string('bank_name', 191).nullable()
      table.string('bank_account', 100).nullable()

      // USD | CDF
      table.string('default_currency', 3).notNullable().defaultTo('USD')
      table
        .integer('default_tax_id')
        .unsigned()
        .nullable()
        .references('id')
        .inTable('taxes')
        .onDelete('SET NULL')
      table.integer('default_payment_terms_days').unsigned().notNullable().defaultTo(30)

      // Numérotation
      table.string('invoice_prefix', 10).notNullable().defaultTo('FAC')
      table.string('proforma_prefix', 10).notNullable().defaultTo('PRO')

      table.text('invoice_footer').nullable()

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
