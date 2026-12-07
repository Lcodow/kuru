import '../styles/mobile.css'
import { getSite } from '../lib/data'
import MobileHeader from '../components/mobile/MobileHeader'
import MobileFooter from '../components/mobile/MobileFooter'

/** Phone shell (src/proxy.ts sends phones here): compact header, bottom-sheet menu, collapsible footer. */
export default async function MobileLayout({ children }: { children: React.ReactNode }) {
  const { header, footer } = await getSite()
  return (
    <div className="m-site">
      <MobileHeader links={header.links || []} login={header.login} signup={header.signup} />
      <main id="main">{children}</main>
      <MobileFooter data={footer as never} />
    </div>
  )
}
