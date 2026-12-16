import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'documents'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()

      // FACTURE | PRO_FORMA
      table.string('type', 20).notNullable()
      // DRAFT | ISSUED | CANCELLED
      table.string('status', 20).notNullable().defaultTo('DRAFT')
      // USD | CDF
      table.string('currency', 3).notNullable().defaultTo('USD')

      /**
       * Numérotation : `number` (ex. FAC-2026-0001) est attribué à l'émission.
       * `year` + `sequence` garantissent une suite continue par type et par an.
       */
      table.string('number', 50).nullable().unique()
      table.integer('year').unsigned().nullable()
      table.integer('sequence').unsigned().nullable()

      table
        .integer('client_id')
        .unsigned()
        .notNullable()
        .references('id')
        .inTable('clients')
        .onDelete('RESTRICT')
      // Pro-forma converti en facture
      table
        .integer('converted_from_id')
        .unsigned()
        .nullable()
        .references('id')
        .inTable(this.tableName)
        .onDelete('SET NULL')

      table.date('issue_date').notNullable()
      table.date('due_date').nullable()

      // Montants
      table.decimal('subtotal', 15, 2).notNullable().defaultTo(0)
      table.decimal('discount_total', 15, 2).notNullable().defaultTo(0)
      table.decimal('tax_total', 15, 2).notNullable().defaultTo(0)
      table.decimal('total', 15, 2).notNullable().defaultTo(0)
      table.decimal('amount_paid', 15, 2).notNullable().defaultTo(0)
      // Taux USD -> CDF au moment de l'émission (optionnel)
      table.decimal('exchange_rate', 15, 4).nullable()

      // Dérivé des paiements : UNPAID | PARTIALLY_PAID | PAID
      table.string('payment_status', 20).notNullable().defaultTo('UNPAID')

      table.text('notes').nullable()
      table.text('terms').nullable()

      table
        .integer('created_by')
        .unsigned()
        .nullable()
        .references('id')
        .inTable('users')
        .onDelete('SET NULL')

      table.timestamp('issued_at').nullable()
      table.timestamp('cancelled_at').nullable()
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()

      table.unique(['type', 'year', 'sequence'], {
        indexName: 'documents_type_year_sequence_unique',
      })
      table.index(['client_id'], 'documents_client_id_index')
      table.index(['type', 'status'], 'documents_type_status_index')
      table.index(['payment_status'], 'documents_payment_status_index')
      table.index(['issue_date'], 'documents_issue_date_index')
      table.index(['currency'], 'documents_currency_index')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
