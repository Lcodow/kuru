'use client'
import { useT } from '../../lib/labels'
import '../../styles/sections/pages.css'
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { reduced } from '../../lib/gsap'
import { src } from '../../lib/media'
import { botStyle } from '../../lib/onColor'
import type { SectionProps } from '../../lib/data'

type Item = { id?: string; ask: string; result: string; tool?: unknown }
type Persona = { id?: string; label: string; who?: string; tint?: string; avatar?: unknown; items?: Item[] }

/**
 * «You say → it delivers» as a prompt bar: pick a request, watch it typed into the bar,
 * and the result drops out underneath with the tool that did it. Tabs and requests change on click/keys only.
 */
export default function UseCases({ block }: SectionProps) {
  const lb = useT()
  const personas: Persona[] = block.personas || []
  const [cur, setCur] = useState(0)
  const [pick, setPick] = useState(0)
  const [typed, setTyped] = useState(0)
  const uid = useId()
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const p = personas[cur]
  const items = p?.items || []
  const it = items[pick]
  const ask = it?.ask || ''
  const doneTyping = typed >= ask.length

  useEffect(() => { setTyped(reduced() ? Number.MAX_SAFE_INTEGER : 0) }, [cur, pick])
  useEffect(() => {
    if (doneTyping) return
    const t = setTimeout(() => setTyped((n) => n + 1), 32)
    return () => clearTimeout(t)
  }, [typed, doneTyping])

  const choose = (i: number) => { setCur(i); setPick(0) }
  const key = (e: KeyboardEvent) => {
    const d = e.key === 'ArrowLeft' ? 1 : e.key === 'ArrowRight' ? -1 : 0 // RTL: left = next
    if (!d) return
    const n = (cur + d + personas.length) % personas.length
    choose(n); tabs.current[n]?.focus()
  }
  if (!p) return null

  return (
    <section className="sec s-uc is-prompt" id={block.anchor || undefined}>
      <div className="wrap">
        <div className="center-head">
          {block.heading && <h2>{block.heading}</h2>}
          {block.text && <p>{block.text}</p>}
        </div>
        <div className="uc-tabs" role="tablist" aria-label={block.heading || 'نقش‌ها'} onKeyDown={key}>
          {personas.map((x, i) => (
            <button key={x.id || i} ref={(el) => { tabs.current[i] = el }} type="button" role="tab" id={`${uid}-t${i}`} aria-controls={`${uid}-p`}
              aria-selected={i === cur} tabIndex={i === cur ? 0 : -1} className="uc-tab" style={botStyle(x.tint)} onClick={() => choose(i)}>
              {src(x.avatar) && <img src={src(x.avatar)} alt="" width={28} height={28} />}
              {x.label}
            </button>
          ))}
        </div>

        <div className="up" style={botStyle(p.tint)} role="tabpanel" id={`${uid}-p`} aria-labelledby={`${uid}-t${cur}`}>
          {p.who && <p className="up-who">{p.who}</p>}
          {/* the bar: the request being typed */}
          <div className="up-bar">
            {src(p.avatar) && <img className="up-av" src={src(p.avatar)} alt="" width={36} height={36} />}
            <p className="up-ask"><small>{lb('common.youSay')}</small><span>{ask.slice(0, typed)}{!doneTyping && <i className="up-caret" aria-hidden="true" />}</span></p>
            <span className={`up-send${doneTyping ? ' is-on' : ''}`} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 19V5m0 0-6 6m6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </div>
          {/* the result drops out once the request is sent */}
          <div className={`up-res${doneTyping ? ' is-on' : ''}`} aria-live="polite" key={`${cur}-${pick}`}>
            {doneTyping && it && (
              <>
                {src(it.tool) ? <img src={src(it.tool)} alt="" width={28} height={28} /> : <span className="up-dot" aria-hidden="true" />}
                <p><small>{lb('common.youGet')}</small>{it.result}</p>
              </>
            )}
          </div>
          {/* other requests for this team */}
          <div className="up-picks" role="group" aria-label={lb('common.youSay')}>
            {items.map((x, i) => (
              <button key={x.id || i} type="button" className="up-pick" aria-pressed={i === pick} onClick={() => setPick(i)}>{x.ask}</button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
