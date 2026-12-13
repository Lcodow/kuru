// Read-only source config for the one-off SQLite → MongoDB copy (scripts/migrate-sqlite-to-mongo.ts).
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { buildConfig } from 'payload'
import { baseConfig } from '../src/payload.base'

export default buildConfig({
  ...baseConfig,
  collections: [...baseConfig.collections],
  globals: [...baseConfig.globals],
  db: sqliteAdapter({ client: { url: process.env.SQLITE_URL || 'file:./kuru.db' } }),
})
