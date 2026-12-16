import { ProductsServiceSchema } from '#database/schema'
import { belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Tax from '#models/tax'

export default class ProductService extends ProductsServiceSchema {
  static table = 'products_services'

  @belongsTo(() => Tax, { foreignKey: 'defaultTaxId' })
  declare defaultTax: BelongsTo<typeof Tax>
}
