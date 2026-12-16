/**
 * Enums métier du module facturation.
 * En base, ils sont stockés sous forme de colonnes string.
 */

export const DocumentType = {
  FACTURE: 'FACTURE',
  PRO_FORMA: 'PRO_FORMA',
} as const
export type DocumentType = (typeof DocumentType)[keyof typeof DocumentType]

export const DocumentStatus = {
  DRAFT: 'DRAFT',
  ISSUED: 'ISSUED',
  CANCELLED: 'CANCELLED',
} as const
export type DocumentStatus = (typeof DocumentStatus)[keyof typeof DocumentStatus]

export const Currency = {
  USD: 'USD',
  CDF: 'CDF',
} as const
export type Currency = (typeof Currency)[keyof typeof Currency]

export const PaymentStatus = {
  UNPAID: 'UNPAID',
  PARTIALLY_PAID: 'PARTIALLY_PAID',
  PAID: 'PAID',
} as const
export type PaymentStatus = (typeof PaymentStatus)[keyof typeof PaymentStatus]

export const PaymentMethod = {
  CASH: 'CASH',
  BANK_TRANSFER: 'BANK_TRANSFER',
  MOBILE_MONEY: 'MOBILE_MONEY',
  CARD: 'CARD',
  CHEQUE: 'CHEQUE',
  OTHER: 'OTHER',
} as const
export type PaymentMethod = (typeof PaymentMethod)[keyof typeof PaymentMethod]

export const ProductServiceType = {
  PRODUCT: 'PRODUCT',
  SERVICE: 'SERVICE',
} as const
export type ProductServiceType = (typeof ProductServiceType)[keyof typeof ProductServiceType]

export const UserRole = {
  ADMIN: 'ADMIN',
  ACCOUNTANT: 'ACCOUNTANT',
  STAFF: 'STAFF',
} as const
export type UserRole = (typeof UserRole)[keyof typeof UserRole]

/**
 * Statut de paiement dérivé du total du document et du cumul des paiements.
 */
export function derivePaymentStatus(total: number, amountPaid: number): PaymentStatus {
  if (amountPaid <= 0) return PaymentStatus.UNPAID
  if (amountPaid >= total) return PaymentStatus.PAID
  return PaymentStatus.PARTIALLY_PAID
}
