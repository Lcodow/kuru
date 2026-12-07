'use client'
import '../../styles/sections/personal.css'
import '../../styles/sections/manyBots.css'
import { useId, useState, type KeyboardEvent } from 'react'
import { src } from '../../lib/media'
import type { SectionProps } from '../../lib/data'
import { Recall, Schedule, Vault } from '../manyBots/Features'
import ComputerCard from '../ComputerCard'

type Item = { id?: string; title: string; text?: string; visual: string; lines?: string }
const rows = (s?: string) => (s || '').split('\n').filter(Boolean).map((l) => l.split('|').map((x) => x.trim()))

export function Visual({ it, ai, avatar }: { it: Item; ai: SectionProps['ctx']['ai']; avatar?: string }) {
  const r = rows(it.lines)
  const lines = (it.lines || '').split('\n').filter(Boolean)
  switch (it.visual) {
    // same screens as the home page's feature cards (one component per feature)
    case 'computer':
      return <div className="pw-v pw-home s-manyBots"><ComputerCard compact text={r[r.length - 1]?.[0]} avatar={avatar || ''} /></div>
    case 'memory':
      return <div className="pw-v pw-home s-manyBots"><Recall lines={lines} bots={[]} /></div>
    case 'schedule':
      return <div className="pw-v pw-home s-manyBots"><Schedule lines={lines} bots={[]} /></div>
    case 'vault':
      return <div className="pw-v pw-home s-manyBots"><Vault lines={lines} bots={[]} /></div>
    case 'telegram':
      return <div className="pw-v pw-tg">{r.map(([a], i) => <p key={i} className={i % 2 ? 'is-bot' : 'is-me'}>{a}</p>)}</div>
    case 'models':
      return (
        <ul className="pw-v pw-models">
          {ai.slice(0, 9).map((m) => (
            <li key={m.id}>{src(m.logo) ? <img src={src(m.logo)} alt="" width={28} height={28} className={m.mono ? 'is-mono' : ''} /> : <i aria-hidden="true">{String(m.name).slice(0, 1)}</i>}<span>{m.name}</span></li>
          ))}
        </ul>
      )
    default:
      return null
  }
}

/** What's under the hood: pick a capability, see its own screen. Click / arrow keys only. */
export default function Powers({ block, ctx }: SectionProps) {
  const items: Item[] = block.items || []
  const [cur, setCur] = useState(0)
  const uid = useId()
  const key = (e: KeyboardEvent) => {
    const d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0
    if (!d) return
    e.preventDefault()
    const n = (cur + d + items.length) % items.length
    setCur(n); document.getElementById(`${uid}-t${n}`)?.focus()
  }
  const it = items[cur]
  if (!it) return null
  return (
    <section className="sec s-powers" id={block.anchor || undefined}>
      <div className="wrap">
        <div className="life-head">
          {block.heading && <h2>{block.heading}</h2>}
          {block.text && <p>{block.text}</p>}
        </div>
        <div className="pw-grid">
          <div className="pw-list" role="tablist" aria-orientation="vertical" aria-label={block.heading || 'توانایی‌ها'} onKeyDown={key}>
            {items.map((x, i) => (
              <button key={x.id || i} id={`${uid}-t${i}`} type="button" role="tab" aria-selected={i === cur} aria-controls={`${uid}-p`} tabIndex={i === cur ? 0 : -1} className="pw-item" onClick={() => setCur(i)}>
                <b>{x.title}</b>
                {x.text && <span>{x.text}</span>}
              </button>
            ))}
          </div>
          <div className="pw-panel on-dark" role="tabpanel" id={`${uid}-p`} aria-labelledby={`${uid}-t${cur}`}>
            <Visual key={cur} it={it} ai={ctx.ai || []} avatar={ctx.bots?.[0]?.avatar} />
          </div>
        </div>
      </div>
    </section>
  )
}
