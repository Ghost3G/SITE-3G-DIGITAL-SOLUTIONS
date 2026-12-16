import { DocumentItemSchema } from '#database/schema'
import { belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Document from '#models/document'
import ProductService from '#models/product_service'

export default class DocumentItem extends DocumentItemSchema {
  @belongsTo(() => Document)
  declare document: BelongsTo<typeof Document>

  @belongsTo(() => ProductService, { foreignKey: 'productServiceId' })
  declare productService: BelongsTo<typeof ProductService>
}
