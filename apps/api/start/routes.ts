/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'
import { controllers } from '#generated/controllers'

router.get('/', () => {
  return {
    name: '3G DIGITAL SOLUTIONS API',
    version: 'v1',
    health: '/api/v1/health',
    docs: 'Private billing API — use /api/v1/* with authentication.',
  }
})

router
  .group(() => {
    router.get('health', [controllers.Health, 'show']).as('health')

    router
      .group(() => {
        router.post('signup', [controllers.NewAccount, 'store'])
        router.post('login', [controllers.AccessTokens, 'store'])
      })
      .prefix('auth')
      .as('auth')

    router
      .group(() => {
        router.get('profile', [controllers.Profile, 'show'])
        router.post('logout', [controllers.AccessTokens, 'destroy'])
      })
      .prefix('account')
      .as('profile')
      .use(middleware.auth())

    /**
     * Module facturation (authentification requise).
     */
    router
      .group(() => {
        router.get('dashboard/stats', [controllers.Dashboard, 'stats']).as('dashboard.stats')

        router
          .get('company-settings', [controllers.CompanySettings, 'show'])
          .as('company_settings.show')
        router
          .put('company-settings', [controllers.CompanySettings, 'update'])
          .as('company_settings.update')

        router.post('documents/:id/issue', [controllers.Documents, 'issue']).as('documents.issue')
        router
          .post('documents/:id/cancel', [controllers.Documents, 'cancel'])
          .as('documents.cancel')
        router
          .post('documents/:id/convert', [controllers.Documents, 'convert'])
          .as('documents.convert')

        router.resource('clients', controllers.Clients).apiOnly()
        router.resource('documents', controllers.Documents).apiOnly()
        router.resource('taxes', controllers.Taxes).apiOnly()
        router.resource('products', controllers.Products).apiOnly()
        router.resource('payments', controllers.Payments).apiOnly()
      })
      .as('billing')
      .use(middleware.auth())
  })
  .prefix('/api/v1')
