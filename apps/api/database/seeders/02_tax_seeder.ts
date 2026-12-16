import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Tax from '#models/tax'

export default class extends BaseSeeder {
  async run() {
    await Tax.updateOrCreate(
      { name: 'TVA' },
      {
        rate: 16,
        description: 'Taxe sur la valeur ajoutée (16 %)',
        isDefault: true,
        isActive: true,
      }
    )
  }
}
