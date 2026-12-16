import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'document_items'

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
        .integer('product_service_id')
        .unsigned()
        .nullable()
        .references('id')
        .inTable('products_services')
        .onDelete('SET NULL')

      table.integer('position').unsigned().notNullable().defaultTo(0)
      table.string('description', 500).notNullable()
      table.decimal('quantity', 15, 3).notNullable().defaultTo(1)
      table.string('unit', 30).nullable()
      table.decimal('unit_price', 15, 2).notNullable().defaultTo(0)
      // Remise en pourcentage sur la ligne
      table.decimal('discount_rate', 5, 2).notNullable().defaultTo(0)
      table.decimal('line_subtotal', 15, 2).notNullable().defaultTo(0)
      table.decimal('line_total', 15, 2).notNullable().defaultTo(0)

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()

      table.index(['document_id', 'position'], 'document_items_document_position_index')
      table.index(['product_service_id'], 'document_items_product_service_id_index')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
