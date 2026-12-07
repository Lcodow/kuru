'use client'
import { useState } from 'react'
import { Visual } from '../blocks/Powers'
import type { SectionProps } from '../../lib/data'
import { Lead } from './Phone'

type Tab = { id?: string; title: string; text?: string; visual: string; lines?: string; status?: string }

/**
 * Phone control room: the teammate's computer as one dark stage. A swipeable row of what you can
 * look at, the live picture for that tab, and under it the teammate (round avatar) with what it is
 * doing, plus the one switch that matters: watch, or take control.
 */
export default function MobileControl({ block, ctx }: SectionProps) {
  const tabs: Tab[] = block.tabs || []
  const [cur, setCur] = useState(0)
  const [hands, setHands] = useState(false)
  const t = tabs[cur]
  if (!t) return null
  return (
    <section className="mph-sec is-bare mcr" id={block.anchor || undefined}>
      <div className="mph-copy">
        <h2>{block.heading}</h2>
        <Lead text={block.text} />
      </div>
      <div className="mcr-tabs" role="tablist" aria-label={block.heading || ''}>
        {tabs.map((x, i) => <button key={x.id || i} type="button" role="tab" aria-selected={i === cur} onClick={() => setCur(i)}>{x.title}</button>)}
      </div>
      <div className={`mcr-stage${hands ? ' is-hands' : ''}`}>
        <div className="mcr-bar"><i aria-hidden="true" /><span dir="ltr">{block.url}</span></div>
        <div className="mcr-vis" key={cur}><Visual it={t} ai={ctx.ai || []} avatar={ctx.bots?.[0]?.avatar} /></div>
        {t.text && <p className="mcr-text">{t.text}</p>}
        <div className="mcr-foot">
          <span className="mcr-av" aria-hidden="true" />
          <p role="status">{hands ? block.controlNote : t.status || 'در حال کار…'}</p>
          <button type="button" aria-pressed={hands} onClick={() => setHands(!hands)}>{hands ? (block.watchLabel || 'تماشا') : (block.controlLabel || 'کنترل را می‌گیرم')}</button>
        </div>
      </div>
    </section>
  )
}
