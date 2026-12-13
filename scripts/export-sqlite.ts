/** One-off, step 1 of 2: dumps every document and global of the old SQLite file (SQLITE_URL, default file:./kuru.db) to scripts/sqlite-dump.json. */
import fs from 'fs'
import { getPayload } from 'payload'
import config from './sqlite.config'

const p = await getPayload({ config })
const collections: Record<string, unknown[]> = {}
for (const c of p.config.collections) {
  if (c.slug.startsWith('payload-')) continue
  collections[c.slug] = (await p.find({ collection: c.slug as never, depth: 0, pagination: false, overrideAccess: true, limit: 0 })).docs
}
const users = (await p.db.drizzle.$client.execute('select email, salt, hash from users')).rows
const globals: Record<string, unknown> = {}
for (const g of p.config.globals) globals[g.slug] = await p.findGlobal({ slug: g.slug as never, depth: 0, overrideAccess: true })
fs.writeFileSync('scripts/sqlite-dump.json', JSON.stringify({ collections, users, globals }))
console.log(Object.fromEntries(Object.entries(collections).map(([k, v]) => [k, v.length])))
process.exit(0)
