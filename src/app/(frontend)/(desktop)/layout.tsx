import { getSite } from '../lib/data'
import Header from '../components/Header'
import Footer from '../components/Footer'

/** Desktop and tablet shell: top navigation and the full footer. Phones get app/(frontend)/m instead (see src/proxy.ts). */
export default async function DesktopLayout({ children }: { children: React.ReactNode }) {
  const { header, footer } = await getSite()
  return (
    <>
      <Header links={header.links || []} login={header.login} signup={header.signup} />
      <main id="main">{children}</main>
      <Footer data={footer as never} />
    </>
  )
}
