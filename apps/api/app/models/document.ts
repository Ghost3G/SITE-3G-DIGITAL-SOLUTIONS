import { DocumentSchema } from '#database/schema'
import { belongsTo, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import { derivePaymentStatus, DocumentStatus, PaymentStatus } from '#enums/billing'
import Client from '#models/client'
import DocumentItem from '#models/document_item'
import DocumentTax from '#models/document_tax'
import Payment from '#models/payment'
import User from '#models/user'

export default class Document extends DocumentSchema {
  @belongsTo(() => Client)
  declare client: BelongsTo<typeof Client>

  @belongsTo(() => User, { foreignKey: 'createdBy' })
  declare creator: BelongsTo<typeof User>

  @belongsTo(() => Document, { foreignKey: 'convertedFromId' })
  declare convertedFrom: BelongsTo<typeof Document>

  @hasMany(() => DocumentItem)
  declare items: HasMany<typeof DocumentItem>

  @hasMany(() => DocumentTax)
  declare taxes: HasMany<typeof DocumentTax>

  @hasMany(() => Payment)
  declare payments: HasMany<typeof Payment>

  get balanceDue() {
    return Math.max(Number(this.total) - Number(this.amountPaid), 0)
  }

  /**
   * Recalcule `amountPaid` et `paymentStatus` à partir des paiements enregistrés.
   * Un document annulé n'est jamais considéré comme payé.
   */
  async refreshPaymentStatus() {
    const result = await Payment.query().where('document_id', this.id).sum('amount as total')
    const paid = Number(result[0].$extras.total ?? 0)

    this.amountPaid = paid
    this.paymentStatus =
      this.status === DocumentStatus.CANCELLED
        ? PaymentStatus.UNPAID
        : derivePaymentStatus(Number(this.total), paid)

    await this.save()
    return this
  }
}
