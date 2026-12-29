import type { HttpContext } from '@adonisjs/core/http'
import Document from '#models/document'
import CompanySetting from '#models/company_setting'
import { documentValidator } from '#validators/billing'
import {
  cancelDocument,
  convertDocument,
  createDocument,
  issueDocument,
  loadDocument,
  serializeDocument,
  updateDocument,
} from '#services/document_service'
import type { DocumentType, Currency } from '#enums/billing'

export default class DocumentsController {
  async index({ request }: HttpContext) {
    const page = request.input('page', 1)
    const limit = Math.min(request.input('limit', 50), 100)
    const query = Document.query()
      .preload('client')
      .preload('items', (q) => q.orderBy('position', 'asc'))
      .preload('taxes')
      .orderBy('id', 'desc')

    for (const filter of ['type', 'status', 'currency', 'payment_status'] as const) {
      const value = request.input(filter)
      if (value) query.where(filter, value)
    }

    const workspace = CompanySetting.normalizeWorkspace(request.input('workspace'))
    query.where('workspace', workspace)

    const paginated = await query.paginate(page, limit)
    return {
      meta: paginated.getMeta(),
      data: paginated.all().map((doc) => serializeDocument(doc)),
    }
  }

  async store({ request, auth, response }: HttpContext) {
    const payload = await request.validateUsing(documentValidator)
    if (!payload.clientId && !payload.client?.name) {
      return response.badRequest({ message: 'clientId or client.name is required' })
    }

    try {
      const user = auth.getUserOrFail()
      const document = await createDocument({
        type: payload.type as DocumentType,
        workspace: CompanySetting.normalizeWorkspace(payload.workspace),
        currency: (payload.currency as Currency | undefined) || undefined,
        clientId: payload.clientId,
        client: payload.client,
        issueDate: payload.issueDate,
        dueDate: payload.dueDate,
        notes: payload.notes,
        terms: payload.terms,
        exchangeRate: payload.exchangeRate,
        taxName: payload.taxName,
        taxRate: payload.taxRate,
        items: payload.items,
        meta: payload.meta,
        createdBy: user.id,
      })
      return response.created(document ? serializeDocument(document) : null)
    } catch (error) {
      return response.badRequest({
        message: error instanceof Error ? error.message : 'Unable to create document',
      })
    }
  }

  async show({ params, response }: HttpContext) {
    const document = await loadDocument(Number(params.id))
    if (!document) return response.notFound({ message: 'Document not found' })
    return serializeDocument(document)
  }

  async update({ params, request, auth, response }: HttpContext) {
    const payload = await request.validateUsing(documentValidator)
    try {
      const user = auth.getUserOrFail()
      const document = await updateDocument(Number(params.id), {
        type: payload.type as DocumentType,
        currency: (payload.currency as Currency | undefined) || undefined,
        clientId: payload.clientId,
        client: payload.client,
        issueDate: payload.issueDate,
        dueDate: payload.dueDate,
        notes: payload.notes,
        terms: payload.terms,
        exchangeRate: payload.exchangeRate,
        taxName: payload.taxName,
        taxRate: payload.taxRate,
        items: payload.items,
        meta: payload.meta,
        createdBy: user.id,
      })
      return document ? serializeDocument(document) : response.notFound({ message: 'Not found' })
    } catch (error) {
      return response.badRequest({
        message: error instanceof Error ? error.message : 'Unable to update document',
      })
    }
  }

  async destroy({ params, response }: HttpContext) {
    const document = await Document.find(Number(params.id))
    if (!document) return response.notFound({ message: 'Document not found' })
    if (document.status !== 'DRAFT') {
      return response.badRequest({ message: 'Only draft documents can be deleted' })
    }
    await document.delete()
    return response.ok({ message: 'Deleted' })
  }

  async issue({ params, response }: HttpContext) {
    try {
      const document = await issueDocument(Number(params.id))
      return document ? serializeDocument(document) : response.notFound({ message: 'Not found' })
    } catch (error) {
      return response.badRequest({
        message: error instanceof Error ? error.message : 'Unable to issue document',
      })
    }
  }

  async cancel({ params, response }: HttpContext) {
    try {
      const document = await cancelDocument(Number(params.id))
      return document ? serializeDocument(document) : response.notFound({ message: 'Not found' })
    } catch (error) {
      return response.badRequest({
        message: error instanceof Error ? error.message : 'Unable to cancel document',
      })
    }
  }

  async convert({ params, auth, response }: HttpContext) {
    try {
      const user = auth.getUserOrFail()
      const document = await convertDocument(Number(params.id), user.id)
      return document ? serializeDocument(document) : response.notFound({ message: 'Not found' })
    } catch (error) {
      return response.badRequest({
        message: error instanceof Error ? error.message : 'Unable to convert document',
      })
    }
  }
}
