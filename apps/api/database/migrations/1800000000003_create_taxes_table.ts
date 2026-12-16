import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'taxes'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.string('name', 100).notNullable().unique()
      // Taux en pourcentage (ex. 16.00 pour 16 %)
      table.decimal('rate', 5, 2).notNullable()
      table.string('description', 255).nullable()
      table.boolean('is_default').notNullable().defaultTo(false)
      table.boolean('is_active').notNullable().defaultTo(true)

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()

      table.index(['is_active'], 'taxes_is_active_index')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
