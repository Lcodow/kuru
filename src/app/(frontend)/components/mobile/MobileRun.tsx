'use client'
import { useEffect, useRef, useState } from 'react'
import { useT } from '../../lib/labels'
import { src } from '../../lib/media'
import { reduced } from '../../lib/gsap'
import type { SectionProps } from '../../lib/data'
import AssistantRun from '../blocks/AssistantRun'
import { Lead } from './Phone'

type Sc = { id?: string; chip: string; reply?: string; url?: string; steps?: string; approval?: string; vault?: boolean; resultTitle: string; resultLines?: string; memory?: string; schedule?: string; tool?: unknown }
const lines = (s?: string) => (s || '').split('\n').map((x) => x.trim()).filter(Boolean)
const TICK = 850

/**
 * Phone «try it»: one dark stage holding one conversation. The visitor's request, the teammate's
 * reply, its work as a live progress card (steps tick off inside the thread), the approval it asks
 * for, then the result. One stage, one thread, the same height whatever happens.
 * As the page's hero (not a section) the desktop component renders instead.
 */
export default function MobileRun(props: SectionProps) {
  const { block } = props
  const lb = useT()
  const scs: Sc[] = block.scenarios || []
  const [cur, setCur] = useState(0)
  const [t, setT] = useState(-1)
  const [okAt, setOkAt] = useState<number | null>(null)
  const [declined, setDeclined] = useState(false)
  const thread = useRef<HTMLDivElement>(null)
  const root = useRef<HTMLElement>(null)

  const sc = scs[cur]
  const steps = lines(sc?.steps)
  const n = steps.length
  const done = Math.max(0, Math.min(t - 2, n))
  const waiting = !!sc?.approval && done === n && okAt === null && !declined
  const post = sc?.approval ? (okAt === null ? -1 : t - okAt) : t - 2 - n
  const finished = post >= 3 || declined

  // starts once the stage is on screen; one step per tick; waits for the visitor's answer
  useEffect(() => {
    const el = root.current
    if (!el || t >= 0) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setT(reduced() ? 99 : 0); if (reduced()) setOkAt(0); io.disconnect() } }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [t])
  useEffect(() => {
    if (!sc || t < 0 || waiting || finished) return
    const id = setTimeout(() => setT((x) => x + 1), t === 0 ? 500 : TICK)
    return () => clearTimeout(id)
  }, [sc, t, waiting, finished])
  useEffect(() => { const el = thread.current; if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' }) }, [t, okAt, declined])

  if (!block.asSection) return <AssistantRun {...props} />
  if (!sc) return null
  const pick = (i: number) => { setCur(i); setT(0); setOkAt(null); setDeclined(false) }
  const pct = Math.round((done / Math.max(n, 1)) * 100)

  return (
    <section className="mph-sec is-bare mrun" id="try" ref={root}>
      <div className="mph-copy">
        <h2>{block.before}{block.after ? ` ${block.after}` : ''}</h2>
        <Lead text={block.text || block.pickLabel} />
      </div>
      <div className="mrun-chips" role="radiogroup" aria-label={block.pickLabel || ''}>
        {scs.map((x, i) => <button key={x.id || i} type="button" role="radio" aria-checked={i === cur} onClick={() => pick(i)}>{x.chip}</button>)}
      </div>

      <div className="mrun-stage">
        <div className="mrun-head">
          <span className="mrun-av" aria-hidden="true" />
          <span><b>{lb('assistant.name')}</b><small>{finished ? lb('assistant.jobDone') : waiting ? lb('app.waitingYou') : t > 0 ? lb('assistant.working') : lb('assistant.online')}</small></span>
        </div>
        <div className="mrun-thread" ref={thread} key={cur} aria-live="polite">
          {t >= 0 && <p className="mrun-me">{sc.chip}</p>}
          {t >= 1 && sc.reply && <p className="mrun-bot">{sc.reply}</p>}
          {t >= 2 && (
            <div className="mrun-work">
              <div className="mrun-url"><i aria-hidden="true" /><span dir="ltr">{sc.url || 'kuru-bot.ir'}</span><em>{lb('assistant.live')}</em></div>
              <div className="mrun-prog" aria-hidden="true"><span style={{ width: `${pct}%` }} /></div>
              <ol>
                {steps.map((s, i) => <li key={i} className={i < done ? 'is-done' : i === done && !finished ? 'is-run' : ''}><span aria-hidden="true" />{s}</li>)}
              </ol>
            </div>
          )}
          {waiting && (
            <div className="mrun-ask">
              {sc.vault && <small>{lb('mobile.vaultNote')}</small>}
              <p>{sc.approval}</p>
              <div><button type="button" className="is-yes" onClick={() => setOkAt(t)}>{lb('common.allow')}</button><button type="button" onClick={() => setDeclined(true)}>{lb('assistant.stop')}</button></div>
            </div>
          )}
          {declined && <p className="mrun-bot">{lb('assistant.declined')}</p>}
          {post >= 1 && (
            <div className="mrun-result">
              {src(sc.tool) ? <img loading="lazy" decoding="async" src={src(sc.tool)} alt="" width={28} height={28} /> : <span className="mrun-ok" aria-hidden="true" />}
              <span><b>{sc.resultTitle}</b>{lines(sc.resultLines).map((l, i) => <small key={i}>{l}</small>)}</span>
            </div>
          )}
          {post >= 2 && sc.memory && <p className="mrun-note">{lb('assistant.remembered')} {sc.memory}</p>}
          {post >= 3 && sc.schedule && <p className="mrun-note">{lb('assistant.scheduled')} {sc.schedule}</p>}
        </div>
        {finished && <button type="button" className="mrun-replay" onClick={() => pick(cur)}>{lb('common.replay')}</button>}
      </div>
    </section>
  )
}
