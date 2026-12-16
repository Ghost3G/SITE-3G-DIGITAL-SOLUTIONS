import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import { DateTime } from 'luxon'

export default class HealthController {
  async show({ response }: HttpContext) {
    let database = 'up'
    try {
      await db.rawQuery('select 1')
    } catch {
      database = 'down'
    }

    return response.status(database === 'up' ? 200 : 503).json({
      status: database === 'up' ? 'ok' : 'degraded',
      database,
      timestamp: DateTime.now().toISO(),
    })
  }
}
