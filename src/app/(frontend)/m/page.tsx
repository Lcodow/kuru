import { notFound } from 'next/navigation'
import { getHome } from '../lib/data'
import { homeJsonLd, ldJson } from '../lib/seo'
import RenderBlocks from '../components/RenderBlocks'

export async function generateMetadata() {
  const { page } = await getHome()
  return { ...(page?.description ? { description: page.description } : {}), alternates: { canonical: '/' } }
}

/** Phone home: same Payload page as the desktop home, phone sections where they exist. */
export default async function MobileHome() {
  const home = await getHome()
  if (!home.page) notFound()
  const ld = await homeJsonLd()
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} /><RenderBlocks data={home} mobile /></>
}
