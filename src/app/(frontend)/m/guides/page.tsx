import { notFound } from 'next/navigation'
import { getPage } from '../../lib/data'
import RenderBlocks from '../../components/RenderBlocks'

export { generateMetadata } from '../../(desktop)/guides/page'

/** Phone guides index. */
export default async function MobileGuidesIndex() {
  const data = await getPage('guides')
  if (!data.page) notFound()
  return <RenderBlocks data={data} mobile />
}
