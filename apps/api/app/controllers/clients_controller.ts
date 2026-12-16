import type { HttpContext } from '@adonisjs/core/http'
import Client from '#models/client'
import { clientValidator } from '#validators/billing'

export default class ClientsController {
  async index({ request }: HttpContext) {
    const page = request.input('page', 1)
    const limit = Math.min(request.input('limit', 50), 100)
    const search = request.input('q')
    const query = Client.query().orderBy('name', 'asc')
    if (search) {
      query.where((q) => {
        q.whereILike('name', `%${search}%`)
          .orWhereILike('email', `%${search}%`)
          .orWhereILike('phone', `%${search}%`)
      })
    }
    return query.paginate(page, limit)
  }

  async store({ request, auth, response }: HttpContext) {
    const payload = await request.validateUsing(clientValidator)
    const user = auth.getUserOrFail()
    const client = await Client.create({
      ...payload,
      contactPerson: payload.contactPerson ?? null,
      email: payload.email ?? null,
      phone: payload.phone ?? null,
      address: payload.address ?? null,
      city: payload.city ?? null,
      country: payload.country ?? 'RDC',
      taxId: payload.taxId ?? null,
      notes: payload.notes ?? null,
      isActive: payload.isActive ?? true,
      createdBy: user.id,
    })
    return response.created(client)
  }

  async show({ params, response }: HttpContext) {
    const client = await Client.find(Number(params.id))
    if (!client) return response.notFound({ message: 'Client not found' })
    return client
  }

  async update({ params, request, response }: HttpContext) {
    const client = await Client.find(Number(params.id))
    if (!client) return response.notFound({ message: 'Client not found' })
    const payload = await request.validateUsing(clientValidator)
    client.merge({
      ...payload,
      contactPerson: payload.contactPerson ?? client.contactPerson,
      email: payload.email ?? client.email,
      phone: payload.phone ?? client.phone,
      address: payload.address ?? client.address,
      city: payload.city ?? client.city,
      country: payload.country ?? client.country,
      taxId: payload.taxId ?? client.taxId,
      notes: payload.notes ?? client.notes,
      isActive: payload.isActive ?? client.isActive,
    })
    await client.save()
    return client
  }

  async destroy({ params, response }: HttpContext) {
    const client = await Client.find(Number(params.id))
    if (!client) return response.notFound({ message: 'Client not found' })
    client.isActive = false
    await client.save()
    return response.ok({ message: 'Client deactivated' })
  }
}
