'use client'
import '../../styles/sections/personal.css'
import { useId, useState, type KeyboardEvent } from 'react'
import { Visual } from './Powers'
import type { SectionProps } from '../../lib/data'

type Tab = { id?: string; title: string; text?: string; visual: string; lines?: string; status?: string }

/** One big product window. Sidebar tabs switch the pane; the switch hands control to the visitor. */
export default function ControlRoom({ block, ctx }: SectionProps) {
  const tabs: Tab[] = block.tabs || []
  const [cur, setCur] = useState(0)
  const [hands, setHands] = useState(false)
  const uid = useId()
  const key = (e: KeyboardEvent) => {
    const d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0
    if (!d) return
    e.preventDefault()
    const n = (cur + d + tabs.length) % tabs.length
    setCur(n); document.getElementById(`${uid}-t${n}`)?.focus()
  }
  const t = tabs[cur]
  if (!t) return null
  return (
    <section className="sec s-cr" id={block.anchor || undefined}>
      <div className="wrap">
        <div className="cr-head">
          {block.heading && <h2>{block.heading}</h2>}
          {block.text && <p>{block.text}</p>}
        </div>
        <div className={`cr-win on-dark${hands ? ' is-hands' : ''}`}>
          <div className="cr-bar">
            <span className="ar-lights" aria-hidden="true"><i /><i /><i /></span>
            <span className="cr-url" dir="ltr">{block.url}</span>
            <div className="cr-mode" role="radiogroup" aria-label="حالت">
              <button type="button" role="radio" aria-checked={!hands} onClick={() => setHands(false)}><i className="cr-live" aria-hidden="true" />{block.watchLabel || 'تماشا'}</button>
              <button type="button" role="radio" aria-checked={hands} onClick={() => setHands(true)}>{block.controlLabel || 'کنترل را می‌گیرم'}</button>
            </div>
          </div>
          <div className="cr-body">
            <div className="cr-side" role="tablist" aria-orientation="vertical" aria-label={block.heading || 'بخش‌ها'} onKeyDown={key}>
              {tabs.map((x, i) => (
                <button key={x.id || i} id={`${uid}-t${i}`} type="button" role="tab" aria-selected={i === cur} aria-controls={`${uid}-p`} tabIndex={i === cur ? 0 : -1} className="cr-tab" onClick={() => setCur(i)}>
                  <b>{x.title}</b>
                  {x.text && <span>{x.text}</span>}
                </button>
              ))}
            </div>
            <div className="cr-pane" role="tabpanel" id={`${uid}-p`} aria-labelledby={`${uid}-t${cur}`}>
              <Visual key={cur} it={t} ai={ctx.ai || []} avatar={ctx.bots?.[0]?.avatar} />
              <div className="cr-agent">
                <span className="cr-av" aria-hidden="true" />
                <p className={`cr-status${hands ? ' is-hands' : ''}`} role="status"><i aria-hidden="true" />{hands ? block.controlNote : t.status || 'در حال کار…'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
