import { BaseSchema } from '@adonisjs/lucid/schema'

/**
 * Extension de la table users existante (auth conservée telle quelle).
 */
export default class extends BaseSchema {
  protected tableName = 'users'

  async up() {
    this.schema.alterTable(this.tableName, (table) => {
      // ADMIN | ACCOUNTANT | STAFF
      table.string('role', 20).notNullable().defaultTo('ADMIN')
      table.boolean('is_active').notNullable().defaultTo(true)
      table.timestamp('last_login_at').nullable()

      table.index(['role'], 'users_role_index')
    })
  }

  async down() {
    this.schema.alterTable(this.tableName, (table) => {
      table.dropIndex(['role'], 'users_role_index')
      table.dropColumn('role')
      table.dropColumn('is_active')
      table.dropColumn('last_login_at')
    })
  }
}
