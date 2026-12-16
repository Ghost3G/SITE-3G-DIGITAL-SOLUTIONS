import { BaseSeeder } from '@adonisjs/lucid/seeders'
import User from '#models/user'
import { UserRole } from '#enums/billing'
import env from '#start/env'

export default class extends BaseSeeder {
  async run() {
    // Le hash du mot de passe est géré par le mixin withAuthFinder (hook beforeSave).
    // firstOrCreate : un re-seed ne réinitialise pas le mot de passe de l'admin.
    const password = env.get('ADMIN_PASSWORD') || 'ChangeMe123!'
    await User.firstOrCreate(
      { email: 'admin@3gdigitalsolutions.com' },
      {
        fullName: 'Administrateur',
        password,
        role: UserRole.ADMIN,
        isActive: true,
      }
    )
  }
}
