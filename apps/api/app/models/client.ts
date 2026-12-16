import { ClientSchema } from '#database/schema'
import { belongsTo, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import Document from '#models/document'
import User from '#models/user'

export default class Client extends ClientSchema {
  @hasMany(() => Document)
  declare documents: HasMany<typeof Document>

  @belongsTo(() => User, { foreignKey: 'createdBy' })
  declare creator: BelongsTo<typeof User>
}
