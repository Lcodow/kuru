import { CHAR } from './palette'
/**
 * Fills the database with KURU's Persian content.  Run: pnpm seed
 * Wipes pages and every content collection, then runs the 10 section seeds in page order.
 */
import path from 'path'
import fs from 'fs/promises'
import { fileURLToPath } from 'url'
import { getPayload } from 'payload'
import config from '@payload-config'
import { bots } from './bots'
import { sections } from './sections'
import type { SeedCtx } from './types'
import { seedPages } from './pages'

const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../seed-assets')
const payload = await getPayload({ config })

for (const c of ['pages', 'bots', 'plans', 'faqs', 'guides', 'integrations', 'ai-providers', 'media'] as const) {
  await payload.delete({ collection: c, where: { id: { exists: true } } })
}

const cache = new Map<string, string>()
const ctx: SeedCtx = {
  payload,
  media: async (file, alt = '') => {
    if (cache.has(file)) return cache.get(file)!
    // Same file name in different folders (av/, roles/, people/…) would collide on disk: name the upload after its folder too.
    const data = await fs.readFile(path.join(dir, file))
    const name = file.replace(/\//g, '-')
    const mimetype = name.endsWith('.svg') ? 'image/svg+xml' : name.endsWith('.png') ? 'image/png' : name.endsWith('.jpg') ? 'image/jpeg' : 'image/webp'
    const doc = await payload.create({ collection: 'media', data: { alt }, file: { data, name, mimetype, size: data.length } })
    cache.set(file, doc.id as string)
    return doc.id as string
  },
  // Plain strings → Lexical. "## x" = heading, "- x" = bullet (consecutive bullets form one list).
  rich: (...paragraphs) => {
    const text = (t: string) => [{ type: 'text', text: t, format: 0, style: '', mode: 'normal', detail: 0, version: 1 }]
    const base = { format: '', indent: 0, version: 1, direction: 'rtl' }
    const children: Record<string, unknown>[] = []
    for (const p of paragraphs) {
      if (p.startsWith('## ')) children.push({ ...base, type: 'heading', tag: 'h2', children: text(p.slice(3)) })
      else if (p.startsWith('- ')) {
        const item = { ...base, type: 'listitem', value: 1, children: text(p.slice(2)) }
        const last = children[children.length - 1] as { type?: string; children: unknown[] } | undefined
        if (last?.type === 'list') last.children.push({ ...item, value: last.children.length + 1 })
        else children.push({ ...base, type: 'list', listType: 'bullet', start: 1, tag: 'ul', children: [item] })
      } else children.push({ ...base, type: 'paragraph', textFormat: 0, children: text(p) })
    }
    return { root: { ...base, type: 'root', children } }
  },
}

// Mac sidebar mixes work and personal teammates
const ORDER = ['حسابداری', 'سفر', 'مدیر ایمیل', 'سلامت', 'مدیر دفتر', 'خانه و قبض‌ها', 'پژوهشگر', 'شبکه‌های اجتماعی', 'تست‌کننده', 'خرید', 'یادگیری']
// shared: teammates (used by hero, jobs, call card, guides…)
for (const [i, b] of bots.entries()) {
  await payload.create({
    collection: 'bots',
    data: {
      name: b.name, role: b.role, order: ORDER.indexOf(b.name) === -1 ? 100 + i : ORDER.indexOf(b.name), tint: b.tint, status: b.status,
      avatar: await ctx.media(`av/${b.av}.webp`, `هم‌تیمی ${b.name}`),
      figure: await ctx.media(`roles/${b.av}.webp`, `کاراکتر ${b.name}`),
      inHero: b.inHero ?? true, inJobs: !!b.inJobs, jobTitle: b.jobTitle, jobText: b.jobText,
      script: b.script,
    },
  })
}

const layout: Record<string, unknown>[] = []
for (const [name, seed] of sections) {
  const block = await seed(ctx)
  if (block) layout.push(block)
  payload.logger.info(`seeded section: ${name}`)
}

await payload.create({
  collection: 'pages',
  data: {
    title: 'خانه', slug: 'home',
    description: 'کورو: یک تیم هوش مصنوعی که کار را تحویل می‌دهد. هم‌تیمی‌هایی که به خاطر می‌سپارند، با ابزارها کار می‌کنند و کار را تا آخر انجام می‌دهند.',
    layout,
  } as never,
})
await seedPages(ctx)

const btn = (label: string, href: string) => ({ label, href })
await payload.updateGlobal({
  slug: 'header',
  data: { links: [btn('صفحه‌ی اصلی', '/'), btn('شخصی', '/personal'), btn('تیم‌ها', '/teams'), btn('سازمانی', '/enterprise'), btn('قیمت‌ها', '/#pricing'), btn('راهنماها', '/guides')], login: btn('ورود', '/#download'), signup: btn('ثبت‌نام', '/#download') },
})

const agents: [string, string, string][] = Object.entries(CHAR).map(([f, c]) => [c.name, c.color, f])
const accents = []
for (const [name, color, f] of agents) accents.push({ name, color, avatar: await ctx.media(`av/${f}.webp`, name), figure: await ctx.media(`roles/${f}.webp`, name) })
await payload.updateGlobal({ slug: 'settings', data: { defaultTheme: 'system', accents } as never })

const email = process.env.SEED_ADMIN_EMAIL, password = process.env.SEED_ADMIN_PASSWORD
if (email && password) {
  const { totalDocs } = await payload.count({ collection: 'users', where: { email: { equals: email } } })
  if (!totalDocs) await payload.create({ collection: 'users', data: { email, password } })
}
payload.logger.info('KURU seed done')
process.exit(0)
