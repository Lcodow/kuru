'use client'
import { useEffect, useRef, useState } from 'react'
import { useT } from '../../lib/labels'
import { src } from '../../lib/media'
import type { SectionProps } from '../../lib/data'
import { Lead } from './Phone'

type Item = { id?: string; time: string; who?: 'kuru' | 'you'; night?: boolean; title: string; text?: string; tool?: unknown }
const FILTERS = [['all', 'personal.allDay'], ['kuru', 'personal.kuruWork'], ['you', 'personal.yourTime']] as const

/**
 * Phone day: one vertical line through the hours. The line fills as the page scrolls and each hour
 * lights up when it reaches the middle of the screen. KURU's hours are cards; your own hours are quiet
 * lines of text, so the day reads as "it works, you live".
 */
export default function MobileDay({ block }: SectionProps) {
  const lb = useT()
  const items: Item[] = block.items || []
  const [f, setF] = useState<'all' | 'kuru' | 'you'>('all')
  const list = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const el = list.current
    if (!el) return
    const lis = Array.from(el.children) as HTMLElement[]
    const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('is-lit', e.isIntersecting || e.boundingClientRect.top < 0)), { rootMargin: '0px 0px -50% 0px' })
    lis.forEach((li) => io.observe(li))
    const fill = () => {
      const r = el.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, (innerHeight / 2 - r.top) / r.height))
      el.style.setProperty('--fill', String(p))
    }
    fill(); addEventListener('scroll', fill, { passive: true })
    return () => { io.disconnect(); removeEventListener('scroll', fill) }
  }, [items.length])

  return (
    <section className="mph-sec is-bare mday" id={block.anchor || undefined}>
      <div className="mph-copy">
        <h2>{block.heading}</h2>
        <Lead text={block.text} />
      </div>
      <div className="mday-filter" role="group" aria-label="نمایش">
        {FILTERS.map(([k, l]) => <button key={k} type="button" aria-pressed={f === k} onClick={() => setF(k)}>{lb(l)}</button>)}
      </div>
      <ol className="mday-line" ref={list} data-filter={f}>
        {items.map((it, i) => {
          const you = it.who === 'you'
          return (
            <li key={it.id || i} className={`${you ? 'is-you' : 'is-kuru'}${it.night ? ' is-night' : ''}`}>
              <time dir="ltr">{it.time}</time>
              <span className="mday-dot" aria-hidden="true" />
              {you ? (
                <p className="mday-you"><small>{lb('common.you')}</small>{it.title}</p>
              ) : (
                <div className="mday-card">
                  <span className="mday-ic">{src(it.tool) ? <img loading="lazy" decoding="async" src={src(it.tool)} alt="" width={24} height={24} /> : <span className="mday-av" aria-hidden="true" />}</span>
                  <span><b>{it.title}</b>{it.text && <em>{it.text}</em>}</span>
                </div>
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
