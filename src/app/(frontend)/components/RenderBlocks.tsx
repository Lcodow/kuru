import type { Home, SectionCtx } from '../lib/data'
import { toClientBot } from '../lib/data'
import { sectionComponents } from './blocks'
import { mobileSections } from './mobile'
import Highlights from './mobile/Highlights'
import MobileTools from './mobile/MobileTools'

/** On a phone these sections become the tiles of one swipeable gallery, shown where the first of them stands. */
const GALLERY = ['mobileAsk', 'aiAccount', 'mobileApprove', 'manyBots']

/**
 * Renders a CMS page's sections in order. Shared by the home page and every inner page.
 * `mobile`: a section with a phone design (components/mobile) uses it; the rest fall back to the responsive one.
 */
export default function RenderBlocks({ data, mobile = false }: { data: Home; mobile?: boolean }) {
  const ctx: SectionCtx = {
    bots: data.bots.map(toClientBot),
    plans: data.plans, faqs: data.faqs, guides: data.guides, integrations: data.integrations, ai: data.ai,
  }
  return (
    <>
      {(() => {
        const blocks = (data.page?.layout || []).filter((b) => { const d = (b as { device?: string }).device || 'all'; return d === 'all' || d === (mobile ? 'mobile' : 'desktop') })
        const tiles = mobile ? blocks.filter((b) => GALLERY.includes(b.blockType)) : []
        const render = (b: (typeof blocks)[number], i: number) => {
          const C = (mobile && mobileSections[b.blockType]) || sectionComponents[b.blockType]
          return C ? <C key={b.id || i} block={b as never} ctx={ctx} /> : null
        }
        // in the gallery the features section contributes its cards as slides, and its heading leads the gallery
        const feats = tiles.find((b) => b.blockType === 'manyBots') as { mobileHeading?: string; heading?: string; mobileIntro?: string; intro?: string } | undefined
        const tile = (b: (typeof blocks)[number], i: number) => {
          if (b.blockType !== 'manyBots') return render(b, i)
          const F = mobileSections.manyBots as React.ComponentType<{ block: never; ctx: SectionCtx; tiles: boolean }>
          return <F key={b.id || i} block={b as never} ctx={ctx} tiles />
        }
        return blocks.map((b, i) => {
          if (tiles.length < 2 || !GALLERY.includes(b.blockType)) return render(b, i)
          // the "works in your apps" slide (Digikala, Snappfood, …) comes from the pricing block's voice strip
          const pr = blocks.find((x) => x.blockType === 'pricing')
          return b === tiles[0] ? <Highlights key="hl" id="features" intro={feats?.mobileIntro || feats?.intro}>{tiles.map(tile)}{pr && ((pr as { mAppsHeading?: string; appsHeading?: string }).mAppsHeading || (pr as { appsHeading?: string }).appsHeading) ? <MobileTools key="tools" tiles block={pr as never} ctx={ctx} /> : null}</Highlights> : null
        })
      })()}
    </>
  )
}
