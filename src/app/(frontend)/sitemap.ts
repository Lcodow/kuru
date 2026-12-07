import type { MetadataRoute } from 'next'
import { getCms } from './lib/data'
import { url, getGuideDocs } from './lib/seo'

export const dynamic = 'force-dynamic'

/** Every CMS page and guide; phones and desktops share these URLs. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const payload = await getCms()
  const { docs } = await payload.find({ collection: 'pages', limit: 200, depth: 0 })
  const pages = docs.map((d) => ({
    url: url(d.slug === 'home' ? '/' : `/${d.slug}`),
    lastModified: d.updatedAt ? new Date(d.updatedAt) : undefined,
    priority: d.slug === 'home' ? 1 : (d as { comingSoon?: { enabled?: boolean } }).comingSoon?.enabled ? 0.3 : 0.7,
  }))
  const guides = (await getGuideDocs()).filter((g) => g.slug).map((g) => ({ url: url(`/guides/${g.slug}`), lastModified: g.updatedAt ? new Date(g.updatedAt) : undefined, priority: 0.6 }))
  return [...pages, ...guides]
}
