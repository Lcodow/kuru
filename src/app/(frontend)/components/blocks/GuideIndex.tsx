'use client'
import '../../styles/sections/guide-index.css'
import { useState } from 'react'
import { toGuideCard, type GuideCard } from './Guides'
import { botStyle } from '../../lib/onColor'
import { src } from '../../lib/media'
import type { SectionProps } from '../../lib/data'

export function Card({ g, read, big, label, team }: { g: GuideCard; read: string; big?: boolean; label?: string; team?: string }) {
  return (
    <a className={`gi-card${big ? ' is-big' : ''}`} href={`/guides/${g.slug}`} style={botStyle(g.color)}>
      <div className="gi-art">{g.image && <img src={g.image} alt="" loading={big ? 'eager' : 'lazy'} />}</div>
      <div className="gi-txt">
        {label && <small className="gi-feat">{label}</small>}
        {g.audience && <span className="gi-chip">{team || `تیم ${g.audience}`}</span>}
        <h3>{g.title}</h3>
        {g.summary && <p>{g.summary}</p>}
        <span className="gi-read">{read}</span>
      </div>
    </a>
  )
}

export default function GuideIndex({ block, ctx }: SectionProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const guides = (ctx.guides || []).map((d: any) => ({ ...toGuideCard(d), image: src(d.figure) || toGuideCard(d).image }))
  const [aud, setAud] = useState('')
  const auds = [...new Set(guides.map((g) => g.audience).filter(Boolean))]
  const read = block.readLabel || 'خواندن راهنما'
  const tl = (a: string) => (block.teamLabel || 'تیم {team}').replace('{team}', a)
  const list = aud ? guides.filter((g) => g.audience === aud) : guides
  const [first, ...rest] = list
  return (
    <section className="sec s-gi" id={block.anchor || undefined}>
      <div className="wrap">
        <div className="gi-head">
          <div>
            {block.heading && <h1>{block.heading}</h1>}
            {block.text && <p>{block.text}</p>}
          </div>
          {auds.length > 1 && (
            <div className="gi-filter" role="group" aria-label="فیلتر تیم">
              <button type="button" aria-pressed={!aud} onClick={() => setAud('')}>{block.allLabel || 'همه'}</button>
              {auds.map((a) => <button key={a} type="button" aria-pressed={aud === a} onClick={() => setAud(a)}>{a}</button>)}
            </div>
          )}
        </div>
        {first && <Card g={first} read={read} team={tl(first.audience)} big label={!aud ? block.featuredLabel || undefined : undefined} />}
        {rest.length > 0 && <div className={`gi-grid${rest.length % 3 === 1 && rest.length % 2 === 0 ? " is-two" : ""}`}>{rest.map((g) => <Card key={g.slug} g={g} read={read} team={tl(g.audience)} />)}</div>}
      </div>
    </section>
  )
}
