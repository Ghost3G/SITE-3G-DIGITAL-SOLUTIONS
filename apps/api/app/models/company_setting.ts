import { CompanySettingSchema } from '#database/schema'
import { belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Tax from '#models/tax'

export default class CompanySetting extends CompanySettingSchema {
  @belongsTo(() => Tax, { foreignKey: 'defaultTaxId' })
  declare defaultTax: BelongsTo<typeof Tax>

  /**
   * Les paramètres de l'entreprise tiennent sur une seule ligne.
   */
  static async current() {
    return this.query().orderBy('id', 'asc').first()
  }
}
