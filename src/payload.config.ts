import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { mcpPlugin } from '@payloadcms/plugin-mcp'
import { buildConfig } from 'payload'
import { baseConfig } from './payload.base'

// A DATABASE_URL without a database name (mongodb://host:27017/?authSource=admin) would silently use MongoDB's empty `test` database.
const dbUrl = process.env.DATABASE_URL || 'mongodb://127.0.0.1:27017/kuru'
const hasDbName = /^mongodb(\+srv)?:\/\/[^/]+\/[^/?]+/.test(dbUrl)

export default buildConfig({
  ...baseConfig,
  collections: [...baseConfig.collections],
  globals: [...baseConfig.globals],
  // AI agents (Claude, Cursor, …) manage the site over MCP at /api/mcp. Keys are made in the admin: «MCP API Keys».
  plugins: [
    mcpPlugin({
      collections: {
        pages: { enabled: true, description: 'صفحه‌های سایت؛ هر صفحه از بلوک‌ها ساخته می‌شود' },
        bots: { enabled: true, description: 'هم‌تیمی‌ها (ایجنت‌ها)' },
        plans: { enabled: true, description: 'پلن‌ها و قیمت‌ها' },
        faqs: { enabled: true, description: 'سؤالات پرتکرار' },
        guides: { enabled: true, description: 'راهنماها' },
        integrations: { enabled: true, description: 'اتصال‌ها' },
        'ai-providers': { enabled: true, description: 'ارائه‌دهنده‌های هوش مصنوعی' },
        media: { enabled: { find: true }, description: 'تصویرها (فقط خواندن)' },
        messages: { enabled: { find: true, delete: true }, description: 'پیام‌های فرم تماس' },
      },
      globals: {
        header: { enabled: true, description: 'منوی بالا، دکمه‌های ورود و ثبت‌نام' },
        footer: { enabled: true, description: 'فوتر' },
        settings: { enabled: true, description: 'تنظیمات سایت و تم' },
        labels: { enabled: true, description: 'برچسب‌های رابط' },
      },
    }),
  ],
  db: mongooseAdapter({
    url: dbUrl,
    // an unreachable database must fail within seconds with a clear error, not hang for 30s
    connectOptions: { serverSelectionTimeoutMS: 8000, ...(hasDbName ? {} : { dbName: process.env.DATABASE_NAME || 'kuru' }) },
  }),
})
