import type { HttpContext } from '@adonisjs/core/http'
import Tax from '#models/tax'

/**
 * Taxes — stub : la liste est fonctionnelle, le reste reste à implémenter.
 */
export default class TaxesController {
  async index({ request }: HttpContext) {
    const page = request.input('page', 1)
    const limit = Math.min(request.input('limit', 20), 100)
    return Tax.query().orderBy('id', 'desc').paginate(page, limit)
  }

  async store({ response }: HttpContext) {
    return response.status(501).json({ message: 'Not implemented: create tax' })
  }

  async show({ params, response }: HttpContext) {
    return response.status(501).json({ message: 'Not implemented: show tax', id: params.id })
  }

  async update({ params, response }: HttpContext) {
    return response.status(501).json({ message: 'Not implemented: update tax', id: params.id })
  }

  async destroy({ params, response }: HttpContext) {
    return response.status(501).json({ message: 'Not implemented: delete tax', id: params.id })
  }
}
