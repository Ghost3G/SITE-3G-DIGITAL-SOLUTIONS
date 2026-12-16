import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'activity_logs'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table
        .integer('user_id')
        .unsigned()
        .nullable()
        .references('id')
        .inTable('users')
        .onDelete('SET NULL')

      // ex. DOCUMENT_ISSUED, PAYMENT_CREATED, CLIENT_UPDATED
      table.string('action', 100).notNullable()
      table.string('entity_type', 50).nullable()
      table.integer('entity_id').unsigned().nullable()
      table.string('description', 500).nullable()
      table.json('metadata').nullable()
      table.string('ip_address', 45).nullable()
      table.string('user_agent', 255).nullable()

      table.timestamp('created_at').notNullable()

      table.index(['user_id'], 'activity_logs_user_id_index')
      table.index(['entity_type', 'entity_id'], 'activity_logs_entity_index')
      table.index(['action'], 'activity_logs_action_index')
      table.index(['created_at'], 'activity_logs_created_at_index')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
