/**
 * One-off, step 2 of 2: loads scripts/sqlite-dump.json (made by scripts/export-sqlite.ts) into the MongoDB in DATABASE_URL,
 * keeping all relationships. Run: pnpm export:sqlite && pnpm migrate:mongo
 * Existing content in MongoDB is replaced. Uploaded files stay in /media (same paths).
 */
import { Types } from 'mongoose'
import { getPayload } from 'payload'
import config from '@payload-config'
import fs from 'fs'

type Field = { type: string; name?: string; fields?: Field[]; tabs?: { name?: string; fields: Field[] }[]; blocks?: { slug: string; fields: Field[] }[]; relationTo?: string | string[] }

const dump = JSON.parse(fs.readFileSync(process.env.DUMP || 'scripts/sqlite-dump.json', 'utf8')) as {
  collections: Record<string, Record<string, unknown>[]>
  users: { email: string; salt: string; hash: string }[]
  globals: Record<string, Record<string, unknown>>
}
const dst = await getPayload({ config })

const slugs = dst.config.collections.map((c) => c.slug)
const idMap = new Map<string, Types.ObjectId>()
const key = (slug: string, id: unknown) => `${slug}:${id}`

// pass 1: read everything and give every document its new ObjectId
const rows: Record<string, Record<string, unknown>[]> = {}
for (const slug of slugs) {
  const docs = dump.collections[slug] ?? []
  rows[slug] = docs
  for (const d of docs as { id: unknown }[]) idMap.set(key(slug, d.id), new Types.ObjectId())
}

const ref = (to: string, v: unknown) => {
  if (v == null || typeof v === 'object') return v
  const id = idMap.get(key(to, v))
  if (!id) throw new Error(`dangling relation ${to}:${String(v)}`)
  return id
}
const rel = (f: Field, v: unknown): unknown => {
  const many = Array.isArray(v)
  const one = (x: unknown) => {
    if (Array.isArray(f.relationTo) && x && typeof x === 'object') {
      const o = x as { relationTo: string; value: unknown }
      return { relationTo: o.relationTo, value: ref(o.relationTo, o.value) }
    }
    return ref(f.relationTo as string, x)
  }
  return many ? (v as unknown[]).map(one) : one(v)
}
const walk = (fields: Field[], data: Record<string, unknown> | undefined): void => {
  if (!data) return
  for (const f of fields) {
    if (f.type === 'tabs') { for (const t of f.tabs!) walk(t.fields, t.name ? (data[t.name] as never) : data); continue }
    if (!f.name) { if (f.fields) walk(f.fields, data); continue } // row / collapsible
    const v = data[f.name]
    if (v == null) continue
    if (f.type === 'upload' || f.type === 'relationship') data[f.name] = rel(f, v)
    else if (f.type === 'group') walk(f.fields!, v as never)
    else if (f.type === 'array') for (const r of v as never[]) walk(f.fields!, r)
    else if (f.type === 'blocks') for (const b of v as { blockType: string }[]) walk(f.blocks!.find((x) => x.slug === b.blockType)?.fields ?? [], b as never)
  }
}

// pass 2: write straight into MongoDB (no hooks, no re-hashing, ids and timestamps kept)
for (const c of dst.config.collections.filter((x) => rows[x.slug])) {
  const model = dst.db.collections[c.slug]
  await model.deleteMany({})
  const docs = rows[c.slug].map((d) => {
    const { id, ...rest } = d
    walk(c.fields as Field[], rest)
    return { ...rest, _id: idMap.get(key(c.slug, id)) }
  })
  if (docs.length) await model.insertMany(docs, { ordered: true })
  console.log(c.slug.padEnd(14), docs.length)
}

// users: password hash and salt live outside the API, so copy them from SQLite
for (const r of dump.users) await dst.db.collections.users.updateOne({ email: r.email }, { $set: { salt: r.salt, hash: r.hash } })

for (const g of dst.config.globals) {
  const data = dump.globals[g.slug] ?? {}
  const { id: _id, globalType: _t, createdAt, updatedAt, ...rest } = data
  walk(g.fields as Field[], rest)
  await dst.db.globals.updateOne({ globalType: g.slug }, { $set: { ...rest, globalType: g.slug, createdAt, updatedAt } }, { upsert: true })
  console.log(`global ${g.slug}`)
}
process.exit(0)
