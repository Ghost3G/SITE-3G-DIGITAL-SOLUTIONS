import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'clients'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.string('name', 191).notNullable()
      table.string('contact_person', 191).nullable()
      table.string('email', 254).nullable()
      table.string('phone', 50).nullable()
      table.string('address', 255).nullable()
      table.string('city', 100).nullable()
      table.string('country', 100).nullable()
      // Numéro d'identification fiscale / RCCM / Id. Nat.
      table.string('tax_id', 100).nullable()
      table.text('notes').nullable()
      table.boolean('is_active').notNullable().defaultTo(true)
      table
        .integer('created_by')
        .unsigned()
        .nullable()
        .references('id')
        .inTable('users')
        .onDelete('SET NULL')

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()

      table.index(['name'], 'clients_name_index')
      table.index(['email'], 'clients_email_index')
      table.index(['is_active'], 'clients_is_active_index')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
