import type { HttpContext } from '@adonisjs/core/http'
import Payment from '#models/payment'

/**
 * Paiements — stub : la liste est fonctionnelle, le reste reste à implémenter.
 */
export default class PaymentsController {
  async index({ request }: HttpContext) {
    const page = request.input('page', 1)
    const limit = Math.min(request.input('limit', 20), 100)
    return Payment.query().orderBy('id', 'desc').paginate(page, limit)
  }

  async store({ response }: HttpContext) {
    return response.status(501).json({ message: 'Not implemented: create payment' })
  }

  async show({ params, response }: HttpContext) {
    return response.status(501).json({ message: 'Not implemented: show payment', id: params.id })
  }

  async update({ params, response }: HttpContext) {
    return response.status(501).json({ message: 'Not implemented: update payment', id: params.id })
  }

  async destroy({ params, response }: HttpContext) {
    return response.status(501).json({ message: 'Not implemented: delete payment', id: params.id })
  }
}
