import { BaseSchema } from '@adonisjs/lucid/schema'

/**
 * Taxes appliquées à un document (instantané du nom et du taux à l'émission).
 */
export default class extends BaseSchema {
  protected tableName = 'document_taxes'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table
        .integer('document_id')
        .unsigned()
        .notNullable()
        .references('id')
        .inTable('documents')
        .onDelete('CASCADE')
      table
        .integer('tax_id')
        .unsigned()
        .nullable()
        .references('id')
        .inTable('taxes')
        .onDelete('SET NULL')

      table.string('name', 100).notNullable()
      table.decimal('rate', 5, 2).notNullable()
      table.decimal('taxable_amount', 15, 2).notNullable().defaultTo(0)
      table.decimal('tax_amount', 15, 2).notNullable().defaultTo(0)

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()

      table.index(['document_id'], 'document_taxes_document_id_index')
      table.index(['tax_id'], 'document_taxes_tax_id_index')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
