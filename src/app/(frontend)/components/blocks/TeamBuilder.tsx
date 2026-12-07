'use client'
import { useT } from '../../lib/labels'
import '../../styles/sections/teams.css'
import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, reduced } from '../../lib/gsap'
import { botStyle } from '../../lib/onColor'
import { poseUrl } from '../../lib/poses'
import type { SectionProps } from '../../lib/data'

type Seat = { id?: string; role: string; human?: boolean; character?: string; tint?: string; duty?: string }
type Kind = { id?: string; label: string; line?: string; seats?: Seat[] }

const fa = (n: number) => n.toLocaleString('fa-IR')
const TYPE_MS = 38 // per character while a duty is being typed
const HOLD_MS = 1100 // how long «انجام شد» stays before the next desk starts

/**
 * Teams hero: a live office. Every Kuru teammate works at its own desk; one desk at a time types out
 * its job, finishes, and the next one picks up. People keep a desk too, where only decisions land.
 */
export default function TeamBuilder({ block }: SectionProps) {
  const lb = useT()
  const types: Kind[] = block.types || []
  const [cur, setCur] = useState(0)
  const root = useRef<HTMLElement>(null)
  const office = useRef<HTMLDivElement>(null)
  const k = types[cur]
  const seats = k?.seats || []
  const agents = seats.map((s, i) => (s.human ? -1 : i)).filter((i) => i >= 0)
  const lines = String(block.heading || '').split('\n').filter(Boolean)

  // the shift: which desk is working, how much of its duty is typed, what is already done
  const [still, setStill] = useState(false)
  const [visible, setVisible] = useState(false)
  const [turn, setTurn] = useState(0) // index into agents
  const [typed, setTyped] = useState(0)
  const [done, setDone] = useState<Set<number>>(new Set())
  const [count, setCount] = useState(0) // work finished today
  const [waiting, setWaiting] = useState(0) // decisions waiting on the people's desk

  useEffect(() => { setStill(reduced()) }, [])
  useEffect(() => { setTurn(0); setTyped(0); setDone(new Set()); setWaiting(0) }, [cur])
  useEffect(() => {
    const el = office.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const active = agents.length ? agents[turn % agents.length] : -1
  const duty = active >= 0 ? seats[active].duty || seats[active].role : ''
  useEffect(() => {
    if (still || !visible || active < 0) return
    if (typed < duty.length) {
      const t = setTimeout(() => setTyped((n) => n + 1), TYPE_MS)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => {
      setDone((d) => new Set(d).add(active))
      setCount((n) => n + 1)
      setWaiting((n) => (n + 1) % 4 || 1)
      setTyped(0)
      setTurn((n) => n + 1)
    }, HOLD_MS)
    return () => clearTimeout(t)
  }, [still, visible, active, typed, duty])

  useGSAP(() => {
    if (reduced()) return
    gsap.timeline({ defaults: { ease: 'expo.out', duration: 1 } })
      .from('.tb-eyebrow, .tb-h1 > span', { yPercent: 60, opacity: 0, stagger: 0.08 })
      .from('.tb-lead, .tb-ctas, .tb-types', { y: 16, opacity: 0, stagger: 0.07 }, '<0.3')
      .from('.lo', { y: 50, opacity: 0, duration: 1.2 }, '<0.1')
  }, { scope: root })

  // a new business type: the desks are set out one by one (a fast switch overwrites the running tween)
  useGSAP(() => {
    if (reduced()) return
    gsap.fromTo('.lo-desk', { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, duration: 0.6, ease: 'back.out(1.4)', overwrite: true })
  }, { scope: root, dependencies: [cur] })

  if (!k) return null
  const kuru = agents.length
  return (
    <section className="tb" ref={root} data-enter>
      <div className="wrap">
        <div className="tb-copy">
          {block.eyebrow && <span className="tb-eyebrow">{block.eyebrow}</span>}
          <h1 className="tb-h1">{lines.map((l, i) => <span key={i}>{l}</span>)}</h1>
          {block.text && <p className="tb-lead">{block.text}</p>}
          <div className="tb-ctas">
            {block.primary?.label && <a className="btn btn-white btn-lg" href={block.primary.href || '#'}>{block.primary.label}</a>}
            {block.secondary?.label && <a className="btn btn-dark btn-lg" href={block.secondary.href || '#'}>{block.secondary.label}</a>}
          </div>
        </div>

        <div className="lo" ref={office} style={{ ['--n' as string]: seats.length }}>
          <div className="lo-bar">
            <div className="tb-types" role="radiogroup" aria-label="نوع کسب‌وکار">
              {types.map((x, i) => <button key={x.id || i} type="button" role="radio" aria-checked={i === cur} onClick={() => setCur(i)}>{x.label}</button>)}
            </div>
            <span className="lo-count" aria-live="off">
              <i aria-hidden="true" />{lb('teams.teamSum', { people: fa(seats.length - kuru), kuru: fa(kuru) })}
              {!still && <b>{lb('guides.doneCount', { n: fa(count) })}</b>}
            </span>
          </div>
          {k.line && <p className="lo-line">{k.line}</p>}

          <ul className="lo-floor" key={cur}>
            {seats.map((s, i) => {
              const on = !still && i === active
              const fin = done.has(i) && !on
              return (
                <li key={s.id || i} className={`lo-desk${s.human ? ' is-human' : ''}${on ? ' is-on' : ''}${fin ? ' is-done' : ''}`} style={s.human ? undefined : botStyle(s.tint)}>
                  <div className="lo-scene" aria-hidden="true">
                    <span className="lo-glow" />
                    {s.human ? <span className="lo-chair" /> : s.character && <img src={poseUrl(s.character, 'work')} alt="" width={256} height={256} />}
                    <span className="lo-table"><i className="lo-screen" /></span>
                    {s.human && waiting > 0 && <span className="lo-badge" key={waiting}>{fa(waiting)}</span>}
                  </div>
                  <div className="lo-meta">
                    <small>{s.human ? lb('teams.human') : lb('teams.kuruMate')}</small>
                    <b>{s.role}</b>
                  </div>
                  {s.human ? (
                    <p className="lo-live is-you"><span className="lo-pill">{lb('common.waitYou')}</span><span className="lo-text">{s.duty}</span></p>
                  ) : (
                    <p className="lo-live">
                      {(on || fin) && <span className="lo-pill">{on ? lb('app.working') : `✓ ${lb('common.done')}`}</span>}
                      <span className="lo-text">
                        {on ? <>{(s.duty || '').slice(0, typed)}<i className="lo-caret" aria-hidden="true" /></> : s.duty}
                      </span>
                    </p>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
