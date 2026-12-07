'use client'
import { useT } from '../../lib/labels'
import '../../styles/sections/personal.css'
import { useState } from 'react'
import { src } from '../../lib/media'
import type { SectionProps } from '../../lib/data'

type Item = { id?: string; time: string; who?: 'kuru' | 'you'; night?: boolean; title: string; text?: string; tool?: unknown }
const FILTERS = [['all', 'personal.allDay'], ['kuru', 'personal.kuruWork'], ['you', 'personal.yourTime']] as const

/** One day on a 24-hour spine. Kuru's work on one side, your life on the other; the filter is the only motion. */
export default function Dayline({ block }: SectionProps) {
  const lb = useT()
  const items: Item[] = block.items || []
  const [f, setF] = useState<'all' | 'kuru' | 'you'>('all')
  return (
    <section className="sec s-day" id={block.anchor || undefined}>
      <div className="wrap">
        <div className="day-head">
          <div>
            {block.heading && <h2>{block.heading}</h2>}
            {block.text && <p>{block.text}</p>}
          </div>
          <div className="day-filter" role="group" aria-label="نمایش">
            {FILTERS.map(([k, l]) => <button key={k} type="button" aria-pressed={f === k} onClick={() => setF(k)}>{lb(l)}</button>)}
          </div>
        </div>
        <ol className="day-line" data-filter={f}>
          {items.map((it, i) => (
            <li key={it.id || i} className={`day-it is-${it.who || 'kuru'}${it.night ? ' is-night' : ''}`}>
              <time className="day-t" dir="ltr">{it.time}</time>
              <span className="day-dot" aria-hidden="true" />
              <div className="day-card">
                <span className="day-pic">
                  {it.who === 'you'
                    ? (src(block.youPhoto) ? <img className="day-me" src={src(block.youPhoto)} alt="" width={40} height={40} /> : <span className="day-you" aria-hidden="true" />)
                    : (src(it.tool) ? <img className="day-tool" src={src(it.tool)} alt="" width={22} height={22} /> : <span className="day-k" aria-hidden="true" />)}
                  {it.who !== 'you' && <span className="day-badge" aria-hidden="true" />}
                </span>
                <span><small>{it.who === 'you' ? lb('common.you') : lb('common.kuru')}</small><b>{it.title}</b>{it.text && <em>{it.text}</em>}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
