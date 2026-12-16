import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'products_services'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      // PRODUCT | SERVICE
      table.string('type', 20).notNullable().defaultTo('SERVICE')
      table.string('code', 50).nullable().unique()
      table.string('name', 191).notNullable()
      table.text('description').nullable()
      table.string('unit', 30).nullable()
      table.decimal('unit_price', 15, 2).notNullable().defaultTo(0)
      // USD | CDF
      table.string('currency', 3).notNullable().defaultTo('USD')
      table
        .integer('default_tax_id')
        .unsigned()
        .nullable()
        .references('id')
        .inTable('taxes')
        .onDelete('SET NULL')
      table.boolean('is_active').notNullable().defaultTo(true)

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()

      table.index(['name'], 'products_services_name_index')
      table.index(['type'], 'products_services_type_index')
      table.index(['is_active'], 'products_services_is_active_index')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
