import type { HttpContext } from '@adonisjs/core/http'
import ProductService from '#models/product_service'

/**
 * Produits & services — stub : la liste est fonctionnelle, le reste reste à implémenter.
 */
export default class ProductsController {
  async index({ request }: HttpContext) {
    const page = request.input('page', 1)
    const limit = Math.min(request.input('limit', 20), 100)
    return ProductService.query().orderBy('id', 'desc').paginate(page, limit)
  }

  async store({ response }: HttpContext) {
    return response.status(501).json({ message: 'Not implemented: create product' })
  }

  async show({ params, response }: HttpContext) {
    return response.status(501).json({ message: 'Not implemented: show product', id: params.id })
  }

  async update({ params, response }: HttpContext) {
    return response.status(501).json({ message: 'Not implemented: update product', id: params.id })
  }

  async destroy({ params, response }: HttpContext) {
    return response.status(501).json({ message: 'Not implemented: delete product', id: params.id })
  }
}
