import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import { DocumentStatus, DocumentType } from '#enums/billing'

/**
 * Statistiques du tableau de bord (version de base).
 */
export default class DashboardController {
  async stats(_ctx: HttpContext) {
    const [clients] = await db.from('clients').count('* as total')
    const [invoices] = await db
      .from('documents')
      .where('type', DocumentType.FACTURE)
      .where('status', DocumentStatus.ISSUED)
      .count('* as total')
    const [proformas] = await db
      .from('documents')
      .where('type', DocumentType.PRO_FORMA)
      .whereNot('status', DocumentStatus.CANCELLED)
      .count('* as total')

    // Totaux par devise : facturé vs encaissé (factures émises uniquement)
    const revenue = await db
      .from('documents')
      .where('type', DocumentType.FACTURE)
      .where('status', DocumentStatus.ISSUED)
      .groupBy('currency')
      .select('currency')
      .sum('total as invoiced')
      .sum('amount_paid as collected')

    return {
      clients: Number(clients.total),
      issuedInvoices: Number(invoices.total),
      proformas: Number(proformas.total),
      revenue: revenue.map((row) => ({
        currency: row.currency,
        invoiced: Number(row.invoiced ?? 0),
        collected: Number(row.collected ?? 0),
        outstanding: Number(row.invoiced ?? 0) - Number(row.collected ?? 0),
      })),
    }
  }
}
