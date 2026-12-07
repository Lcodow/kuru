'use client'
import { useT } from '../../lib/labels'
import '../../styles/sections/teams.css'
import { useEffect, useState } from 'react'
import { reduced } from '../../lib/gsap'
import { src } from '../../lib/media'
import { botStyle } from '../../lib/onColor'
import type { SectionProps } from '../../lib/data'

type Hop = { id?: string; name: string; character?: string; avatar?: unknown; tint?: string; action: string }
type Flow = { id?: string; trigger: string; hops?: Hop[]; report?: string }
const STEP = 1300

/**
 * One task as a ticket that travels. It rides a track from station to station; every teammate
 * stamps what it did onto the ticket, and the ticket lands in your inbox with the report.
 */
export default function Relay({ block }: SectionProps) {
  const lb = useT()
  const flows: Flow[] = block.flows || []
  const [cur, setCur] = useState(0)
  const [k, setK] = useState(-1) // -1 idle, 0..n-1 at a station, n = delivered
  const f = flows[cur]
  const hops = f?.hops || []
  const n = hops.length

  useEffect(() => {
    if (k < 0 || k >= n) return
    const id = setTimeout(() => setK(k + 1), STEP)
    return () => clearTimeout(id)
  }, [k, n])

  const run = (i: number) => { setCur(i); setK(reduced() ? (flows[i]?.hops?.length || 0) : 0) }
  if (!f) return null
  const pos = k < 0 ? 0 : Math.min(k, n) // ticket position: stations 0..n-1, then the inbox at n
  const stamped = hops.slice(0, k < 0 ? 0 : k >= n ? n : k + 1)

  return (
    <section className="sec s-relay" id={block.anchor || undefined}>
      <div className="wrap">
        <div className="rl-head">
          {block.heading && <h2>{block.heading}</h2>}
          {block.text && <p>{block.text}</p>}
        </div>
        <div className="rl-triggers" role="group" aria-label="اتفاق شروع">
          {flows.map((x, i) => (
            <button key={x.id || i} type="button" className="rl-trigger" aria-pressed={k >= 0 && i === cur} onClick={() => run(i)}>
              <span className="rl-bolt" aria-hidden="true" />{x.trigger}
            </button>
          ))}
        </div>

        <div className={`rt${k < 0 ? ' is-idle' : ''}${k >= n ? ' is-in' : ''}`} style={{ ['--n' as string]: n + 1, ['--pos' as string]: pos }}>
          {/* the track: stations, then your inbox; a small ticket rides the rail */}
          <div className="rt-rail">
            <ol className="rt-track" aria-hidden="true">
              {hops.map((h, i) => (
                <li key={`${cur}-${i}`} className={`rt-stop${k > i || k >= n ? ' is-done' : k === i ? ' is-on' : ''}`} style={botStyle(h.tint)}>
                  <span className="rt-av">{src(h.avatar) && <img src={src(h.avatar)} alt="" width={56} height={56} />}</span>
                  <b>{h.name}</b>
                </li>
              ))}
              <li className={`rt-stop is-inbox${k >= n ? ' is-on' : ''}`}>
                <span className="rt-av">
                  {/* inbox tray: where the finished work lands */}
                  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3.5 13.5h4.2l1.6 2.5h5.4l1.6-2.5h4.2" /><path d="M5.6 6.4 3.5 13.5V18a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-4.5l-2.1-7.1A2 2 0 0 0 16.5 5h-9a2 2 0 0 0-1.9 1.4Z" />
                  </svg>
                </span>
                <b>{lb('teams.inbox')}</b>
              </li>
            </ol>
            {k >= 0 && <span className="rt-token" style={k < n ? botStyle(hops[k]?.tint) : undefined} aria-hidden="true"><i /></span>}
          </div>

          {/* the ticket: one slot per teammate from the start, stamped in turn — its size never changes */}
          <article className="rt-ticket" aria-live="polite">
            <header><span className="rl-bolt" aria-hidden="true" /><b>{f.trigger}</b></header>
            <ol className="rt-slots">
              {hops.map((h, i) => {
                const st = k >= n || k > i ? 'done' : k === i ? 'on' : 'wait'
                return (
                  <li key={`${cur}-${i}`} className={`rt-slot is-${st}`} style={botStyle(h.tint)}>
                    {src(h.avatar) && <img src={src(h.avatar)} alt="" width={28} height={28} />}
                    <span><small>{h.name}</small>{st === 'wait' ? <em>…</em> : h.action}</span>
                  </li>
                )
              })}
            </ol>
            <footer role="status">
              <p>{k < 0 ? lb('teams.relayIdle') : k >= n ? <><b>✓</b> {f.report}</> : lb('teams.relayRunning')}</p>
              {k >= n && <button type="button" className="chip" onClick={() => run(cur)}>{lb('common.replay')}</button>}
            </footer>
          </article>
        </div>
      </div>
    </section>
  )
}
