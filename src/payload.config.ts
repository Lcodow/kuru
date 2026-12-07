import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Pages, Header } from './collections/Pages'
import { Bots } from './collections/Bots'
import { Plans } from './collections/Plans'
import { Faqs } from './collections/Faqs'
import { Guides } from './collections/Guides'
import { Integrations } from './collections/Integrations'
import { AIProviders } from './collections/AIProviders'
import { Messages } from './collections/Messages'
import { Footer } from './globals/Footer'
import { Settings } from './globals/Settings'
import { Labels } from './globals/Labels'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Pages, Bots, Plans, Faqs, Guides, Integrations, AIProviders, Media, Messages, Users],
  globals: [Header, Footer, Settings, Labels],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URL || '',
    },
  }),
  sharp,
  plugins: [],
})
