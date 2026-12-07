'use client'
import '../../styles/sections/manyBots.css'
import { src } from '../../lib/media'
import type { SectionProps } from '../../lib/data'
import ComputerCard from '../ComputerCard'
import { Teach, Meet } from '../manyBots/Visuals'
import { Team, Recall, Schedule, Vault, Org } from '../manyBots/Features'
import CallCard from '../manyBots/CallCard'
import Highlights from './Highlights'
import { Lead } from './Phone'

type Card = { id?: string; label?: string; title?: string; text?: string; tagline?: string; visual?: string; mobileText?: string; mobileTitle?: string; lines?: string; people?: string; images?: unknown[] }
const split = (s?: string) => (s || '').split('\n').map((l) => l.trim()).filter(Boolean)

/** Phone: the features as a second highlights gallery (Apple's pattern): copy first, the live visual in one fixed tile. */
export default function MobileFeatures({ block, ctx, tiles = false }: SectionProps & { tiles?: boolean }) {
  const bots = ctx.bots
  const cards: Card[] = block.cards || []
  const list = cards.map((c, i) => {
        const lines = split(c.lines)
        const v = { lines, bots }
        const tile = (
          <article className={`mph-sec is-bare mfx-tile v-${c.visual}`} key={c.id || i}>
            <div className="mph-copy">
              <h3>{c.mobileTitle || c.title}</h3>
              <Lead text={c.mobileText || c.text} />
            </div>
            <div className="mph-bare bx">
              <div className="bx-vis">
                {c.visual === 'team' && <Team {...v} />}
                {c.visual === 'computer' && <ComputerCard compact text={lines[0]} avatar={bots[0]?.avatar || ''} />}
                {c.visual === 'recall' && <Recall {...v} />}
                {c.visual === 'schedule' && <Schedule {...v} />}
                {c.visual === 'vault' && <Vault {...v} />}
                {c.visual === 'org' && <Org {...v} />}
                {c.visual === 'teach' && <Teach {...v} />}
                {c.visual === 'meet' && <Meet {...v} people={split(c.people)} images={(c.images || []).map(src).filter(Boolean)} />}
                {c.visual === 'call' && <CallCard lines={lines} avatar={bots[3]?.avatar || bots[0]?.avatar || ''} />}
              </div>
            </div>
          </article>
        )
        // inside the merged home gallery each card is its own slide
        return tiles ? <div className="mhl-tile s-manyBots" role="group" aria-roledescription="slide" key={c.id || i}>{tile}</div> : tile
      })
  if (tiles) return <>{list}</>
  return (
    <Highlights id="features" className="mfx s-manyBots" heading={block.mobileHeading || block.heading} intro={block.mobileIntro || block.intro}>
      {list}
    </Highlights>
  )
}
