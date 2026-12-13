import 'server-only'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'
import config from '@/payload.config'
import { CMS_TAG } from '@/hooks/revalidate'
import { src } from './media'

export { src }

/** Direct Payload access (uncached) — for dynamic routes such as /guides/[slug]. */
export const getCms = async () => getPayload({ config: await config })

/** Cached CMS read; every admin edit busts the `cms` tag (src/hooks/revalidate.ts). */
const cached = <T>(key: string, fn: () => Promise<T>) => unstable_cache(fn, [key], { tags: [CMS_TAG] })

export const getSite = cached('site', async () => {
  const payload = await getCms()
  const [header, footer, settings, labels] = await Promise.all([
    payload.findGlobal({ slug: 'header' }),
    payload.findGlobal({ slug: 'footer', depth: 1 }),
    payload.findGlobal({ slug: 'settings' }),
    payload.findGlobal({ slug: 'labels' }),
  ])
  return { header, footer, settings, labels }
})

/** One CMS page by slug plus every collection its sections can read. Cached per slug. */
export const getPage = unstable_cache(async (slug: string) => {
  const payload = await getCms()
  const q = { limit: 100, depth: 1, sort: 'order' } as const
  const [pages, bots, plans, faqs, guides, integrations, ai] = await Promise.all([
    payload.find({ collection: 'pages', where: { slug: { equals: slug } }, depth: 1, limit: 1 }),
    payload.find({ collection: 'bots', ...q }),
    payload.find({ collection: 'plans', ...q }),
    payload.find({ collection: 'faqs', ...q }),
    payload.find({ collection: 'guides', ...q }),
    payload.find({ collection: 'integrations', ...q }),
    payload.find({ collection: 'ai-providers', ...q }),
  ])
  // An empty CMS means DATABASE_URL points at the wrong (or an unseeded) database. Fail loudly instead of answering 404.
  if (!pages.docs[0] && !(await payload.count({ collection: 'pages' })).totalDocs) {
    throw new Error('CMS is empty: the database has no pages. Check DATABASE_URL (database name, e.g. /kuru) or run the content migration/seed.')
  }
  return {
    page: pages.docs[0],
    bots: bots.docs, plans: plans.docs, faqs: faqs.docs, guides: guides.docs,
    integrations: integrations.docs, ai: ai.docs,
  }
}, ['page', 'v29'], { tags: [CMS_TAG] }) // v3: content changed by SQL (bypassed the admin hook)

export const getHome = () => getPage('home')

export type Home = Awaited<ReturnType<typeof getHome>>

/** Plain, serialisable bot shape for client components. */
export const toClientBot = (b: Home['bots'][number]) => ({
  id: String(b.id),
  name: b.name,
  avatar: src(b.avatar),
  figure: src(b.figure),
  tint: b.tint || '#1f2b3a',
  status: b.status || '',
  inHero: !!b.inHero,
  inJobs: !!b.inJobs,
  jobTitle: b.jobTitle || '',
  jobText: b.jobText || '',
  script: (b.script || []).map((m) => ({
    kind: m.kind,
    text: m.text || '',
    via: m.via || '',
    cardLabel: m.cardLabel || '',
    cardTitle: m.cardTitle || '',
    cardLines: (m.cardLines || '').split('\n').filter(Boolean),
  })),
})
export type ClientBot = ReturnType<typeof toClientBot>

/** Everything a section component can read. `block` is the raw Payload block (depth 1: uploads are objects; use src()). */
export type SectionCtx = {
  bots: ClientBot[]
  plans: Home['plans']
  faqs: Home['faqs']
  guides: Home['guides']
  integrations: Home['integrations']
  ai: Home['ai']
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type SectionProps = { block: Record<string, any>; ctx: SectionCtx }
