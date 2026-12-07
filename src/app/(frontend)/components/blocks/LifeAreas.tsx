'use client'
import { useT } from '../../lib/labels'
import '../../styles/sections/personal.css'
import { useRef, useState, type KeyboardEvent } from 'react'
import { botStyle } from '../../lib/onColor'
import { poseUrl } from '../../lib/poses'
import type { SectionProps } from '../../lib/data'

type Area = { id?: string; title: string; character?: string; tint?: string; ask: string; results?: string }

/**
 * Everyday situations as tall slices in their agent's colour.
 * Picking one widens it: what you say, and what you get back.
 */
export default function LifeAreas({ block }: SectionProps) {
  const lb = useT()
  const areas: Area[] = (block.areas || []).slice(0, 8)
  const [cur, setCur] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  if (!areas.length) return null

  const onKey = (e: KeyboardEvent) => {
    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl'
    const d = e.key === 'ArrowLeft' ? (rtl ? 1 : -1) : e.key === 'ArrowRight' ? (rtl ? -1 : 1) : e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0
    if (!d) return
    e.preventDefault()
    const n = (cur + d + areas.length) % areas.length
    setCur(n); tabs.current[n]?.focus()
  }

  return (
    <section className="sec s-life3" id={block.anchor || undefined}>
      <div className="wrap">
        <div className="life-head">
          {block.heading && <h2>{block.heading}</h2>}
          {block.text && <p>{block.text}</p>}
        </div>
        <ul className="lx-row" role="tablist" aria-label={block.heading || 'موقعیت‌ها'} onKeyDown={onKey}>
          {areas.map((a, i) => {
            const on = i === cur
            const results = (a.results || '').split('\n').filter(Boolean)
            return (
              <li key={a.id || i} className={`lx-slice${on ? ' is-on' : ''}`} style={botStyle(a.tint)}>
                <button ref={(el) => { tabs.current[i] = el }} type="button" role="tab" id={`lx-t${i}`} aria-selected={on} aria-controls={`lx-p${i}`} tabIndex={on ? 0 : -1} className="lx-tab" onClick={() => setCur(i)}>
                  <span className="lx-title">{a.title}</span>
                </button>
                {a.character && <img className="lx-pose" src={poseUrl(a.character, on ? 'present' : 'idle-standing')} alt="" width={512} height={512} />}
                <div className="lx-body" role="tabpanel" id={`lx-p${i}`} aria-labelledby={`lx-t${i}`} hidden={!on}>
                  <p className="lx-ask"><small>{lb('common.youSay')}</small>{a.ask}</p>
                  <ul className="lx-res">
                    {results.map((r, j) => <li key={j} style={{ ['--i' as string]: j }}>{r}</li>)}
                  </ul>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
