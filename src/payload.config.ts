import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { buildConfig } from 'payload'
import { baseConfig } from './payload.base'

export default buildConfig({
  ...baseConfig,
  collections: [...baseConfig.collections],
  globals: [...baseConfig.globals],
  db: mongooseAdapter({
    url: process.env.DATABASE_URL || 'mongodb://127.0.0.1:27017/kuru',
  }),
})
