'use client'
import '../../styles/sections/org.css'
import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, reduced } from '../../lib/gsap'
import { photoMap } from '../../lib/people'
import { roleAvatar } from '../../lib/roles'
import type { SectionProps } from '../../lib/data'

type Pod = { id?: string; name: string; person?: string; agent?: string; status?: string }
type Hand = { id?: string; from: string; to: string; text: string }

// pod centres on the stage (x %, y %), RTL reading order: top-right, top-left, bottom-left, bottom-right
const AT = [[80, 18], [20, 18], [20, 82], [80, 82]]
const STEP = 3400

/**
 * Enterprise hero: the whole company as one team. Each department is a pod with its colleague and its
 * Kuru teammate; work hands itself from pod to pod — the two pods light up, a line draws between them,
 * and what happened reads in the middle. Pauses while the pointer is on it.
 */
export default function OrgPulse({ block }: SectionProps) {
  const pods: Pod[] = (block.pods || []).slice(0, 4)
  const hands: Hand[] = block.handoffs || []
  const ph = photoMap(block.people)
  const lines = String(block.heading || '').split('\n').filter(Boolean)
  const root = useRef<HTMLElement>(null)
  const [cur, setCur] = useState(0)
  const [hold, setHold] = useState(false)
  const [still, setStill] = useState(false)

  useEffect(() => { setStill(reduced()) }, [])
  useEffect(() => {
    if (still || hold || hands.length < 2) return
    const t = setTimeout(() => setCur((c) => (c + 1) % hands.length), STEP)
    return () => clearTimeout(t)
  }, [cur, hold, still, hands.length])

  useGSAP(() => {
    if (reduced()) return
    gsap.timeline({ defaults: { ease: 'expo.out', duration: 1.2 } })
      .from('.op-eyebrow, .op-h1 > span', { yPercent: 60, opacity: 0, stagger: 0.08 })
      .from('.op-lead, .op-ctas', { y: 16, opacity: 0, stagger: 0.07 }, '<0.3')
      .from('.op-pod', { opacity: 0, stagger: 0.1, duration: 0.9 }, '<0.1') // opacity only: the pods are centred with CSS translate, which GSAP transforms would replace
  }, { scope: root })

  const h = hands[cur]
  const idx = (name?: string) => pods.findIndex((p) => p.name.trim() === (name || '').trim())
  const a = idx(h?.from), b = idx(h?.to)
  const path = a >= 0 && b >= 0 ? (() => {
    const [x1, y1] = AT[a], [x2, y2] = AT[b]
    // bow the line toward the centre so it reads as a handoff, not a border
    const cx = (x1 + x2) / 2 + (50 - (x1 + x2) / 2) * 0.6, cy = (y1 + y2) / 2 + (50 - (y1 + y2) / 2) * 0.6
    return `M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`
  })() : ''
  const face = (n?: string) => (n && ph[n] ? <img src={ph[n]} alt="" width={44} height={44} /> : <i aria-hidden="true">{(n || '').slice(0, 1)}</i>)

  return (
    <section className="op" ref={root} data-enter>
      <div className="wrap op-in">
        <div className="op-copy">
          {block.eyebrow && <span className="op-eyebrow">{block.eyebrow}</span>}
          <h1 className="op-h1">{lines.map((l, i) => <span key={i}>{l}</span>)}</h1>
          {block.text && <p className="op-lead">{block.text}</p>}
          <div className="op-ctas">
            {block.primary?.label && <a className="btn btn-white btn-lg" href={block.primary.href || '#'}>{block.primary.label}</a>}
            {block.secondary?.label && <a className="btn btn-dark btn-lg" href={block.secondary.href || '#'}>{block.secondary.label}</a>}
          </div>
        </div>

        <div className="op-stage" onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
          {/* the lines between departments: all faint, the current handoff drawn live */}
          <svg className="op-wires" viewBox="0 0 100 100" aria-hidden="true">
            {pods.map((_, i) => pods.map((__, j) => j > i && (
              <line key={`${i}-${j}`} x1={AT[i][0]} y1={AT[i][1]} x2={AT[j][0]} y2={AT[j][1]} className="op-mesh" />
            )))}
            {path && <path key={cur} d={path} className="op-live" pathLength={1} style={roleAvatar(pods[a]?.agent || '') ? { ['--bot' as string]: roleAvatar(pods[a].agent || '')!.tint } : undefined} />}
            {path && !still && <path key={`p${cur}`} d={path} className="op-packet" pathLength={1} />}
          </svg>

          {pods.map((p, i) => {
            const fit = roleAvatar(p.agent || '')
            const on = i === a || i === b
            return (
              <div key={p.id || i} className={`op-pod${on ? ' is-on' : ''}${i === a ? ' is-from' : ''}${i === b ? ' is-to' : ''}`}
                style={{ left: `${AT[i][0]}%`, top: `${AT[i][1]}%`, ...(fit ? { ['--bot' as string]: fit.tint } : {}) }}>
                <div className="op-pair">
                  <span className="op-face">{face(p.person)}</span>
                  {fit && <img className="op-agent" src={fit.src} alt="" width={44} height={44} />}
                </div>
                <b>{p.name}</b>
                {p.status && <small>{p.status}</small>}
              </div>
            )
          })}

          {/* what just happened, in the middle */}
          {h && (
            <div className="op-feed" key={cur} aria-live="polite">
              <span className="op-route">{h.from}<i aria-hidden="true">←</i>{h.to}</span>
              <p>{h.text}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
