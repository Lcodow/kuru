'use client'
import { useT } from '../../lib/labels'
import '../../styles/sections/hero.css'
import '../../styles/sections/personal.css'
import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, reduced } from '../../lib/gsap'
import { src } from '../../lib/media'
import type { SectionProps } from '../../lib/data'

type Sc = { id?: string; chip: string; reply?: string; url?: string; steps?: string; approval?: string; vault?: boolean; resultTitle: string; resultLines?: string; memory?: string; schedule?: string; tool?: unknown }
const lines = (s?: string) => (s || '').split('\n').map((x) => x.trim()).filter(Boolean)
const TICK = 900

/**
 * Personal hero. The visitor picks a request; the assistant plays it out on its own computer:
 * steps tick off, a sensitive step waits for approval, then the result, what it remembered and what it scheduled.
 * Runs only on load (once) and when the visitor picks a request — never on its own loop.
 */
export default function AssistantRun({ block }: SectionProps) {
  const lb = useT()
  const scs: Sc[] = block.scenarios || []
  const [cur, setCur] = useState(0)
  const [t, setT] = useState(block.asSection ? -1 : 0)
  const [okAt, setOkAt] = useState<number | null>(null)
  const [declined, setDeclined] = useState(false)
  const [hands, setHands] = useState(false) // visitor took control: the run pauses
  const root = useRef<HTMLElement>(null)
  const av = useRef<HTMLSpanElement>(null)

  const sc = scs[cur]
  const steps = lines(sc?.steps)
  const n = steps.length
  const done = Math.max(0, Math.min(t - 2, n))
  const waiting = !!sc?.approval && done === n && okAt === null && !declined
  const post = sc?.approval ? (okAt === null ? -1 : t - okAt) : t - 2 - n
  const finished = post >= 3 || declined

  // the clock: one step per tick, paused while waiting for you or while you hold control
  useEffect(() => {
    if (!sc || t < 0 || waiting || finished || hands) return
    const id = setTimeout(() => setT((x) => x + 1), t === 0 ? 500 : TICK)
    return () => clearTimeout(id)
  }, [sc, t, waiting, finished, hands])

  useEffect(() => { if (reduced()) { setT(99); setOkAt(sc?.approval ? 0 : null) } }, [cur, sc?.approval])

  const pick = (i: number) => { setCur(i); setT(0); setOkAt(null); setDeclined(false); setHands(false) }
  const approve = () => setOkAt(t)

  useGSAP(() => {
    if (reduced() || block.asSection) return
    gsap.timeline({ defaults: { ease: 'expo.out', duration: 1 } })
      .from('.ar-eyebrow, .hero-h1 > *', { y: 24, opacity: 0, stagger: 0.07 })
      .from(av.current, { scale: 0, rotate: -40, duration: 1.1, ease: 'back.out(2)' }, '<0.15')
      .from('.hero-lead, .hero-ctas, .ar-pick', { y: 16, opacity: 0, stagger: 0.07 }, '<0.2')
      .from('.ar-stage', { y: 60, opacity: 0, duration: 1.3 }, '<0.1')
  }, { scope: root })

  if (!sc) return null
  const pct = Math.round((done / Math.max(n, 1)) * 100)

  return (
    <section className={block.asSection ? 'sec ar is-section' : 'hero ar'} ref={root} data-enter={block.asSection ? undefined : true} id={block.asSection ? 'try' : undefined}>
      <div className="hero-copy">
        {block.eyebrow && <span className="ar-eyebrow">{block.eyebrow}</span>}
        {block.asSection ? (
          <h2 className="ar-h2">{block.before}{block.after ? ` ${block.after}` : ''}</h2>
        ) : (
          <h1 className="hero-h1">
            <span>{block.before}</span>
            <span ref={av} className="hero-av" aria-hidden="true" />
            {block.after && <span>{block.after}</span>}
          </h1>
        )}
        {block.text && <p className="hero-lead">{block.text}</p>}
        {!block.asSection && <div className="hero-ctas">
          {block.primary?.label && <a className="btn btn-white btn-lg" href={block.primary.href || '#'}>{block.primary.label}</a>}
          {block.secondary?.label && <a className="btn btn-dark btn-lg" href={block.secondary.href || '#'}>{block.secondary.label}</a>}
        </div>}
      </div>

      <div className="ar-pick wrap">
        {block.pickLabel && <p>{block.pickLabel}</p>}
        <div className="ar-chips">
          {scs.map((x, i) => (
            <button key={x.id || i} type="button" className="ar-chip" aria-pressed={t >= 0 && i === cur} onClick={() => pick(i)}>{x.chip}</button>
          ))}
        </div>
      </div>

      <div className="ar-stage wrap on-dark">
        {/* conversation */}
        <div className="ar-chat" aria-live="polite">
          <div className="ar-chat-head"><span className="ar-av" aria-hidden="true" /><span><b>{lb('assistant.name')}</b><small>{finished ? lb('assistant.jobDone') : waiting ? lb('app.waitingYou') : t > 0 ? lb('assistant.working') : lb('assistant.online')}</small></span></div>
          <div className="ar-msgs" key={cur}>
            {t < 0 && <p className="ar-empty">{lb('assistant.empty')}</p>}
            {t >= 0 && <p className="ar-me">{sc.chip}</p>}
            {t >= 1 && sc.reply && <p className="ar-bot">{sc.reply}</p>}
            {t >= 1 && t < 2 + n && !hands && <p className="ar-bot ar-typing" aria-hidden="true"><i /><i /><i /></p>}
            {waiting && (
              <div className="ar-ask">
                {sc.vault && <span className="ar-vault"><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>از گاوصندوق · مدل مقدارش را نمی‌بیند</span>}
                <p>{sc.approval}</p>
                <div className="ar-ask-btns">
                  <button type="button" className="chip chip-white" onClick={approve}>{lb('common.allow')}</button>
                  <button type="button" className="chip" onClick={() => setDeclined(true)}>{lb('assistant.stop')}</button>
                </div>
              </div>
            )}
            {declined && <p className="ar-bot">{lb('assistant.declined')}</p>}
            {post >= 1 && (
              <div className="ar-result">
                {src(sc.tool) && <img src={src(sc.tool)} alt="" width={22} height={22} />}
                <span><b>{sc.resultTitle}</b>{lines(sc.resultLines).map((l, i) => <small key={i}>{l}</small>)}</span>
              </div>
            )}
            {post >= 2 && sc.memory && <p className="ar-note is-mem"><span aria-hidden="true">●</span>{lb('assistant.remembered')} {sc.memory}</p>}
            {post >= 3 && sc.schedule && <p className="ar-note is-sch"><span aria-hidden="true">●</span>{lb('assistant.scheduled')} {sc.schedule}</p>}
          </div>
        </div>

        {/* the assistant's own computer */}
        <div className={`ar-pc${hands ? ' is-hands' : ''}`}>
          <div className="ar-bar">
            <span className="ar-lights" aria-hidden="true"><i /><i /><i /></span>
            <span className="ar-url" dir="ltr">{sc.url || 'kuru-bot.ir'}</span>
            <span className="ar-live"><i aria-hidden="true" />{lb('assistant.live')}</span>
          </div>
          <div className="ar-screen">
            <div className="ar-prog" aria-hidden="true"><span style={{ width: `${pct}%` }} /></div>
            <ol className="ar-steps">
              {steps.map((s, i) => {
                const st = i < done ? 'done' : i === done && t >= 2 && !finished ? 'run' : 'todo'
                return <li key={`${cur}-${i}`} className={`is-${st}`}><span className="ar-ic" aria-hidden="true" />{s}</li>
              })}
            </ol>
            {finished && !declined && (
              <div className="ar-done" role="status">
                <span className="ar-done-ic" aria-hidden="true" />
                <b>{lb('common.done')}</b>
                <small>{sc.resultTitle}</small>
              </div>
            )}
            <div className="ar-foot">
              <span>{t < 0 ? lb('assistant.waitAsk') : hands ? lb('assistant.handsOn') : waiting ? lb('common.waitYou') : lb('assistant.steps', { done: done.toLocaleString('fa-IR'), n: n.toLocaleString('fa-IR') })}</span>
              {finished
                ? <button type="button" className="chip" onClick={() => pick(cur)}>{lb('common.replay')}</button>
                : <button type="button" className="chip" disabled={t < 0} onClick={() => setHands(!hands)} aria-pressed={hands}>{hands ? lb('assistant.returnControl') : lb('app.takeControl')}</button>}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
