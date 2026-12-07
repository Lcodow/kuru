'use client'
import '../../styles/sections/teams.css'
import { useState } from 'react'
import { src } from '../../lib/media'
import { botStyle } from '../../lib/onColor'
import type { SectionProps } from '../../lib/data'

type Row = { id?: string; task: string; before: string; after: string; agent?: string; avatar?: unknown; tint?: string }

/** The same week of tasks, by hand vs. with Kuru. One switch flips every row, one after another. */
export default function BeforeAfter({ block }: SectionProps) {
  const rows: Row[] = block.rows || []
  const [on, setOn] = useState(true)
  const before = block.beforeLabel || 'بدون کورو'
  const after = block.afterLabel || 'با کورو'

  return (
    <section className={`sec s-ba${on ? ' is-after' : ''}`} id={block.anchor || undefined}>
      <div className="wrap">
        <div className="ba-head">
          <div className="rl-head">
            {block.heading && <h2>{block.heading}</h2>}
            {block.text && <p>{block.text}</p>}
          </div>
          <div className="ba-switch" role="radiogroup" aria-label={block.heading || 'مقایسه'}>
            <button type="button" role="radio" aria-checked={!on} onClick={() => setOn(false)}>{before}</button>
            <button type="button" role="radio" aria-checked={on} onClick={() => setOn(true)}>{after}</button>
            <span className="ba-knob" aria-hidden="true" />
          </div>
        </div>
        <ul className="ba-list" aria-live="polite">
          {rows.map((r, i) => (
            <li key={r.id || i} style={{ ...botStyle(r.tint), ['--i' as string]: i }}>
              <span className="ba-task">{r.task}</span>
              <span className="ba-cell">
                <span className="ba-before" aria-hidden={on}><i aria-hidden="true" />{r.before}</span>
                <span className="ba-after" aria-hidden={!on}>
                  {src(r.avatar) && <img src={src(r.avatar)} alt="" width={32} height={32} />}
                  <span>{r.after}{r.agent && <small>{r.agent}</small>}</span>
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
