import { notFound, permanentRedirect } from 'next/navigation'
import { getPage } from '../../lib/data'
import RenderBlocks from '../../components/RenderBlocks'
import ComingSoon from '../../components/ComingSoon'

export { generateStaticParams, generateMetadata } from '../../(desktop)/[slug]/page'

type P = { params: Promise<{ slug: string }> }

/** Phone version of any CMS page. */
export default async function MobileCmsPage({ params }: P) {
  const { slug } = await params
  if (slug === 'home') permanentRedirect('/')
  const data = await getPage(decodeURIComponent(slug))
  if (!data.page) notFound()
  if (data.page.comingSoon?.enabled) return <ComingSoon page={data.page} />
  return <RenderBlocks data={data} mobile />
}
