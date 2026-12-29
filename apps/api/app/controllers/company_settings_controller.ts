import type { HttpContext } from '@adonisjs/core/http'
import CompanySetting from '#models/company_setting'
import { companySettingsValidator } from '#validators/billing'

export default class CompanySettingsController {
  async show({ request, response }: HttpContext) {
    const workspace = CompanySetting.normalizeWorkspace(request.input('workspace'))
    const settings = await CompanySetting.current(workspace)
    if (!settings) {
      return response.notFound({ message: 'Company settings not configured' })
    }
    return settings
  }

  async update({ request, response }: HttpContext) {
    const workspace = CompanySetting.normalizeWorkspace(request.input('workspace'))
    const settings = await CompanySetting.current(workspace)
    if (!settings) {
      return response.notFound({ message: 'Company settings not configured' })
    }
    const payload = await request.validateUsing(companySettingsValidator)
    settings.merge(payload)
    await settings.save()
    return settings
  }
}
