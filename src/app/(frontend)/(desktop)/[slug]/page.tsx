import { notFound, permanentRedirect } from 'next/navigation'
import { getPage, getPageSlugs } from '../../lib/data'
import RenderBlocks from '../../components/RenderBlocks'
import ComingSoon from '../../components/ComingSoon'

type P = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getPageSlugs()).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: P) {
  const { slug } = await params
  const { page } = await getPage(decodeURIComponent(slug))
  if (!page) return {}
  return { title: `${page.title} — کورو`, description: page.description || undefined, alternates: { canonical: `/${page.slug}` }, openGraph: { title: page.title, description: page.description || undefined, url: `/${page.slug}` } }
}

/** Any CMS page: about, contact, privacy, terms and the enterprise / teams / personal landings. */
export default async function CmsPage({ params }: P) {
  const { slug } = await params
  if (slug === 'home') permanentRedirect('/')
  const data = await getPage(decodeURIComponent(slug))
  if (!data.page) notFound()
  if (data.page.comingSoon?.enabled) return <ComingSoon page={data.page} />
  return <RenderBlocks data={data} />
}
