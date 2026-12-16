import env from '#start/env'
import app from '@adonisjs/core/services/app'
import { defineConfig } from '@adonisjs/lucid'

/**
 * Options partagées entre toutes les connexions.
 */
const sharedOptions = {
  migrations: {
    /**
     * Sort migration files naturally by filename.
     */
    naturalSort: true,

    /**
     * Paths containing migration files.
     */
    paths: ['database/migrations'],
  },

  schemaGeneration: {
    /**
     * Enable schema generation from Lucid models.
     */
    enabled: true,

    /**
     * Custom schema rules file paths.
     */
    rulesPaths: ['./database/schema_rules.js'],
  },
}

const dbConfig = defineConfig({
  /**
   * Connexion par défaut. `DB_CONNECTION` = `mysql` (production / CDC)
   * ou `sqlite` (développement local, valeur par défaut).
   */
  connection: env.get('DB_CONNECTION', 'sqlite'),

  connections: {
    /**
     * MySQL / MariaDB : connexion principale (production).
     */
    mysql: {
      client: 'mysql2',
      connection: {
        host: env.get('DB_HOST', '127.0.0.1'),
        port: env.get('DB_PORT', 3306),
        user: env.get('DB_USER', 'root'),
        password: env.get('DB_PASSWORD', ''),
        database: env.get('DB_DATABASE'),
        // Retourne les DECIMAL sous forme de nombres (et non de chaînes)
        decimalNumbers: true,
      },
      debug: app.inDev,
      ...sharedOptions,
    },

    /**
     * SQLite : développement local et tests.
     * `DB_DATABASE` est le nom du fichier dans ./tmp.
     */
    sqlite: {
      client: 'better-sqlite3',

      connection: {
        filename: app.tmpPath(env.get('DB_DATABASE')),
      },

      /**
       * Required by Knex for SQLite defaults.
       */
      useNullAsDefault: true,

      ...sharedOptions,
    },
  },
})

export default dbConfig
