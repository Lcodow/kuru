'use client'
import { useT } from '../../lib/labels'
import '../../styles/sections/teams.css'
import { useState } from 'react'
import { src } from '../../lib/media'
import { botStyle } from '../../lib/onColor'
import type { SectionProps } from '../../lib/data'

type Member = { id?: string; name: string; avatar?: unknown; tint?: string; used?: number; cap?: number }
const fa = (n: number) => n.toLocaleString('fa-IR')

/**
 * Shared credit pool, kept calm: one number, one bar split by each member's cap in that member's colour,
 * and one quiet row per member with a real range input; what is left stays free in the pool.
 */
export default function TeamPool({ block }: SectionProps) {
  const lb = useT()
  const init: Member[] = block.members || []
  const [caps, setCaps] = useState(init.map((m) => Number(m.cap) || 20))
  const [hot, setHot] = useState<number | null>(null)
  const facts = String(block.facts || '').split('\n').filter(Boolean)
  const total = caps.reduce((a, b) => a + b, 0)
  const scale = total > 100 ? 100 / total : 1 // over-committed caps share the ring proportionally

  return (
    <section className="sec s-pool is-calm" id={block.anchor || undefined}>
      <div className="wrap pc">
        <div className="pool-copy">
          {block.heading && <h2>{block.heading}</h2>}
          {block.text && <p>{block.text}</p>}
          <ul className="pc-facts">{facts.map((f, i) => <li key={i}>{f}</li>)}</ul>
        </div>

        <div className="pc-card on-dark">
          <div className="pc-head">
            <small>{block.poolLabel}</small>
            <b>{fa(Math.min(total, 100))}<span>٪</span></b>
            <em>{lb('teams.poolSplit', { n: fa(Math.min(total, 100)) })}</em>
          </div>
          {/* one bar: each member's cap in its colour, then what is still free */}
          <div className="pc-bar" aria-hidden="true">
            {init.map((m, i) => <span key={m.id || i} className={hot === i ? 'is-hot' : ''} style={{ ...botStyle(m.tint), flexGrow: caps[i] * scale }} />)}
            {total < 100 && <span className="is-free" style={{ flexGrow: 100 - total }} />}
          </div>
          <ul className="pc-list">
            {init.map((m, i) => (
              <li key={m.id || i} style={botStyle(m.tint)} onPointerEnter={() => setHot(i)} onPointerLeave={() => setHot(null)}>
                {src(m.avatar) ? <img src={src(m.avatar)} alt="" width={32} height={32} /> : <span className="pool-init" aria-hidden="true">{m.name.slice(0, 1)}</span>}
                <b>{m.name}</b>
                <input type="range" min={5} max={60} step={5} value={caps[i]} aria-label={`سقف ${m.name}`}
                  onFocus={() => setHot(i)} onBlur={() => setHot(null)}
                  onChange={(e) => setCaps(caps.map((c, j) => (j === i ? Number(e.target.value) : c)))} />
                <small>{lb('teams.cap', { n: fa(caps[i]) })}</small>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
