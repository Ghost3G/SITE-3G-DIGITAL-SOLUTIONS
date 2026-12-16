import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'payments'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table
        .integer('document_id')
        .unsigned()
        .notNullable()
        .references('id')
        .inTable('documents')
        .onDelete('RESTRICT')

      table.decimal('amount', 15, 2).notNullable()
      // USD | CDF
      table.string('currency', 3).notNullable().defaultTo('USD')
      // CASH | BANK_TRANSFER | MOBILE_MONEY | CARD | CHEQUE | OTHER
      table.string('method', 30).notNullable().defaultTo('CASH')
      table.date('paid_at').notNullable()
      table.string('reference', 100).nullable()
      table.text('notes').nullable()
      table
        .integer('created_by')
        .unsigned()
        .nullable()
        .references('id')
        .inTable('users')
        .onDelete('SET NULL')

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()

      table.index(['document_id'], 'payments_document_id_index')
      table.index(['paid_at'], 'payments_paid_at_index')
      table.index(['method'], 'payments_method_index')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
