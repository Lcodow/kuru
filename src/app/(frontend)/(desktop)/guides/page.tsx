import { notFound } from 'next/navigation'
import { getPage } from '../../lib/data'
import RenderBlocks from '../../components/RenderBlocks'

export async function generateMetadata() {
  const { page } = await getPage('guides')
  return page ? { title: `${page.title} — کورو`, description: page.description || undefined, alternates: { canonical: '/guides' } } : {}
}

/** The guides index is a CMS page (slug `guides`) built from its blocks. */
export default async function GuidesIndex() {
  const data = await getPage('guides')
  if (!data.page) notFound()
  return <RenderBlocks data={data} />
}
