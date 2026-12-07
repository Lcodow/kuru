'use client'
import '../../styles/sections/manyBots.css'
import { src } from '../../lib/media'
import type { SectionProps } from '../../lib/data'
import ComputerCard from '../ComputerCard'
import { Teach, Meet } from '../manyBots/Visuals'
import { Team, Recall, Schedule, Vault, Org } from '../manyBots/Features'
import CallCard from '../manyBots/CallCard'

type Card = {
  id?: string; label?: string; title?: string; text?: string; bullets?: string; tagline?: string
  size?: 'wide' | 'tall' | 'normal'; visual?: string; lines?: string; people?: string; images?: unknown[]
}

const split = (s?: string) => (s || '').split('\n').map((l) => l.trim()).filter(Boolean)

/** Section 4: the six KURU features in an irregular bento grid; every card carries a small live demo. */
export default function ManyBots({ block, ctx }: SectionProps) {
  const bots = ctx.bots
  const cards: Card[] = block.cards || []
  return (
    <section className="sec s-manyBots" id="features">
      <div className="wrap">
        <div className="center-head">
          {block.heading && <h2>{block.heading}</h2>}
          {block.intro && <p>{block.intro}</p>}
        </div>
        <div className="bento">
          {cards.map((c, i) => {
            const lines = split(c.lines)
            const v = { lines, bots }
            const bullets = split(c.bullets)
            return (
              <article className={`bx is-${c.size || 'normal'} v-${c.visual}`} key={c.id || i}>
                <div className="bx-copy">
                  {c.label && <span className="bx-label">{c.label}</span>}
                  <h3>{c.title}</h3>
                  {c.text && <p>{c.text}</p>}
                  {bullets.length > 0 && <ul className="bx-list">{bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
                </div>
                <div className="bx-vis">
                  {c.visual === 'team' && <Team {...v} />}
                  {c.visual === 'computer' && <ComputerCard compact text={lines[0]} avatar={bots[0]?.avatar || ''} />}
                  {c.visual === 'recall' && <Recall {...v} />}
                  {c.visual === 'schedule' && <Schedule {...v} />}
                  {c.visual === 'vault' && <Vault {...v} />}
                  {c.visual === 'org' && <Org {...v} />}
                  {c.visual === 'teach' && <Teach {...v} />}
                  {c.visual === 'meet' && <Meet {...v} people={String(c.people || '').split('\n').map((x: string) => x.trim()).filter(Boolean)} images={(c.images || []).map(src).filter(Boolean)} />}
                  {c.visual === 'call' && <CallCard lines={lines} avatar={bots[3]?.avatar || bots[0]?.avatar || ''} />}
                </div>
                {c.tagline && <p className="bx-tag">{c.tagline}</p>}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
