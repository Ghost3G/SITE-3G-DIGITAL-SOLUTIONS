import { DocumentTaxSchema } from '#database/schema'
import { belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Document from '#models/document'
import Tax from '#models/tax'

export default class DocumentTax extends DocumentTaxSchema {
  @belongsTo(() => Document)
  declare document: BelongsTo<typeof Document>

  @belongsTo(() => Tax)
  declare tax: BelongsTo<typeof Tax>
}
