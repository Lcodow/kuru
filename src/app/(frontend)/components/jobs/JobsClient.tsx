'use client'
import { useT } from '../../lib/labels'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { ClientBot } from '../../lib/data'
import { gsap, useGSAP, reduced } from '../../lib/gsap'
import StatusBar from './StatusBar'

import type { UI } from './ui'
type Step = ClientBot['script'][number]
type Item = Step & { key: string; decided?: 'ok' }

const fa = (s: string) => s.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[+d])
const BOTISH = ['bot', 'done', 'card', 'computer']

/** The UI strings of the jobs block, with fallbacks (the mobile hero opens the same phone without that block). */

/** `phoneOnly`: just the iPhone with the chat (the mobile hero's modal), opened on bot `initial`. */
export default function JobsClient({ bots, ui, phoneOnly = false, initial = 0 }: { bots: ClientBot[]; ui: UI; phoneOnly?: boolean; initial?: number }) {
  const lb = useT()
  const [bi, setBi] = useState(initial)
  const [log, setLog] = useState<Item[]>([])
  const [pos, setPos] = useState(0)
  const [gate, setGate] = useState(false)
  const [typing, setTyping] = useState(false)
  const [replying, setReplying] = useState(0)
  const [live, setLive] = useState(false)
  const [view, setView] = useState<'chat' | 'list'>('chat')
  const [draft, setDraft] = useState('')
  const [clock, setClock] = useState('۹:۴۱')
  const root = useRef<HTMLDivElement>(null)
  const body = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const timers = useRef<number[]>([])
  const uid = useRef(0)
  const bot = bots[bi]
  const steps = bot.script

  const later = (fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, reduced() ? Math.min(ms, 60) : ms)) }
  const clearAll = () => { timers.current.forEach(clearTimeout); timers.current = [] }
  const push = (s: Step) => setLog((l) => [...l, { ...s, key: `k${uid.current++}` }])

  // status bar clock
  useEffect(() => {
    const tick = () => { const d = new Date(); setClock(fa(`${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`)) }
    tick(); const t = setInterval(tick, 30000); return () => clearInterval(t)
  }, [])

  // start the first conversation only when the section is on screen
  useEffect(() => {
    const el = root.current; if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setLive(true); io.disconnect() } }, { threshold: 0.15 })
    io.observe(el); return () => io.disconnect()
  }, [])

  // script player: one step at a time, cards gate the rest
  useEffect(() => {
    if (!live || gate || pos >= steps.length) return
    const s = steps[pos]
    const isBot = BOTISH.includes(s.kind)
    const ids: number[] = []
    const t = (fn: () => void, ms: number) => ids.push(window.setTimeout(fn, reduced() ? 0 : ms))
    t(() => {
      if (isBot) setTyping(true)
      t(() => { setTyping(false); push(s); if (s.kind === 'card') setGate(true); setPos(pos + 1) }, isBot ? 1100 : 0)
    }, s.kind === 'day' ? 300 : s.kind === 'me' ? 900 : 500)
    return () => { ids.forEach(clearTimeout); setTyping(false) }
  }, [live, gate, pos, bi, steps])

  // keep the newest message in view
  useEffect(() => { const b = body.current; if (b) b.scrollTo({ top: b.scrollHeight, behavior: reduced() ? 'auto' : 'smooth' }) }, [log, typing, replying])

  const select = useCallback((k: number, focus = false) => {
    clearAll(); setReplying(0)
    setBi(k); setLog([]); setPos(0); setGate(false); setView('chat'); setLive(true)
    if (focus) tabs.current[k]?.focus()
  }, [])

  useGSAP(() => {
    if (reduced() || !panel.current) return
    gsap.fromTo(panel.current, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' })
  }, { scope: root, dependencies: [bi] })

  useEffect(() => clearAll, [])

  const onKey = (e: React.KeyboardEvent) => {
    const rtl = root.current ? getComputedStyle(root.current).direction === 'rtl' : true
    const n = bots.length
    let k = -1
    if (e.key === 'ArrowLeft') k = rtl ? bi + 1 : bi - 1
    else if (e.key === 'ArrowRight') k = rtl ? bi - 1 : bi + 1
    else if (e.key === 'Home') k = 0
    else if (e.key === 'End') k = n - 1
    if (k === -1) return
    e.preventDefault(); select((k + n) % n, true)
  }

  const approve = (key: string) => {
    setLog((l) => l.map((m) => (m.key === key ? { ...m, decided: 'ok' } : m)))
    setGate(false)
  }
  const change = () => {
    if (!ui.editMessage) return
    push({ kind: 'me', text: ui.editMessage } as Step)
    setReplying((r) => r + 1)
    later(() => { setReplying((r) => r - 1); if (ui.editReply) push({ kind: 'bot', text: ui.editReply } as Step) }, 1200)
  }
  const send = (e: React.FormEvent) => {
    e.preventDefault()
    const v = draft.trim(); if (!v) return
    setDraft(''); push({ kind: 'me', text: v } as Step)
    setReplying((r) => r + 1)
    later(() => { setReplying((r) => r - 1); push({ kind: 'bot', text: ui.reply.replace('{name}', bot.name) } as Step) }, 1300)
  }

  const showTyping = typing || replying > 0

  const phone = (
      <div className="j-phone" style={{ ['--bot' as string]: bot.tint }}>
        <div className="j-screen">
          <StatusBar time={clock} />

          {view === 'list' ? (
            <div className="j-list">
              <div className="j-list-head">{ui.listTitle}</div>
              <ul>
                {bots.map((b, k) => (
                  <li key={b.id}>
                    <button className={`j-row ${k === bi ? 'is-on' : ''}`} onClick={() => select(k)}>
                      {b.avatar && <img loading="lazy" decoding="async" src={b.avatar} alt="" width={44} height={44} />}
                      <span><b>{b.name}</b><small>{b.status}</small></span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <>
              <div className="j-head">
                <button className="j-back j-glass" aria-label={ui.listTitle} onClick={() => { setView('list') }}>
                  <svg width="11" height="19" viewBox="0 0 12 20" aria-hidden="true"><path d="M10 2L2 10l8 8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
                <div className="j-who" title={bot.name}>{bot.avatar && <img loading="lazy" decoding="async" src={bot.avatar} alt={bot.name} width={64} height={64} />}{showTyping && <i className="j-dot" aria-hidden="true" />}</div>
                <span className="j-pc j-glass" aria-hidden="true">
                  <svg width="18" height="16" viewBox="0 0 24 20" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="13" rx="2" fill="currentColor" /><path d="M8 18.5h8M12 15v3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                </span>
              </div>
              <div className="j-body" ref={body} aria-live="polite">
                <div className="j-stack">
                  {log.map((m) => {
                    if (m.kind === 'day') return <div key={m.key} className="m-day">{m.text}</div>
                    if (m.kind === 'me') return <div key={m.key} className="m-me-wrap"><div className="m-me">{m.text}</div>{m.via && <span className="m-via">{m.via}</span>}</div>
                    if (m.kind === 'computer') return <div key={m.key} className="j-comp"><span className="spin" aria-hidden="true" /><span><b>{ui.computerLabel}</b><small>{m.text}</small></span></div>
                    if (m.kind === 'card') return (
                      <div key={m.key} className="m-card is-small">
                        <small>{m.cardLabel}</small><b>{m.cardTitle}</b>
                        {m.cardLines.map((ln, i) => <span key={i}>{ln}</span>)}
                        {m.decided ? <span className="j-ok"><span className="tick">✓</span> {ui.approveLabel}</span> : (
                          <div className="act j-act">
                            <button className="chip chip-white" onClick={() => approve(m.key)}>{ui.approveLabel}</button>
                            <button className="chip" onClick={change}>{ui.editLabel}</button>
                          </div>
                        )}
                      </div>
                    )
                    return <div key={m.key} className={`m-bot ${m.kind === 'done' ? 'is-done' : ''}`}><p>{m.kind === 'done' && <span className="tick">✓ </span>}{m.text}</p></div>
                  })}
                  {showTyping && <div className="m-bot"><p className="typing" aria-label="در حال نوشتن"><i /><i /><i /></p></div>}
                </div>
              </div>
              <form className="j-input" onSubmit={send}>
                <span className="j-plus j-glass" aria-hidden="true">+</span>
                <span className="j-field">
                <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={ui.placeholder.replace('{name}', bot.name)} aria-label={ui.placeholder.replace('{name}', bot.name)} />
                </span>
                <button type="submit" className="j-send j-glass" aria-label="ارسال" disabled={!draft.trim()}>
                  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 13V3M3.5 7.5L8 3l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              </form>
            </>
          )}
          <span className="j-home" aria-hidden="true" />
        </div>
      </div>
  )
  if (phoneOnly) return <div className="j-solo" ref={root}>{phone}</div>

  return (
    <div className="wrap j-grid" ref={root}>
      <div className="j-copy">
        <h2>{ui.heading}</h2>
        {ui.text && <p className="j-lead">{ui.text}</p>}
        <div className="j-tabs" role="tablist" aria-label={ui.listTitle} onKeyDown={onKey}>
          {bots.map((b, k) => (
            <button key={b.id} ref={(el) => { tabs.current[k] = el }} role="tab" id={`jtab-${b.id}`} aria-selected={k === bi} aria-controls="j-panel" tabIndex={k === bi ? 0 : -1} className="j-tab" style={{ ['--bot' as string]: b.tint }} onClick={() => select(k)}>
              {b.avatar && <img loading="lazy" decoding="async" src={b.avatar} alt="" width={28} height={28} />}{b.name}
            </button>
          ))}
        </div>
        <div id="j-panel" role="tabpanel" aria-labelledby={`jtab-${bot.id}`} className="j-panel" ref={panel}>
          <p className="j-desc"><b>{bot.jobTitle}</b> {bot.jobText}</p>
          <a className="j-cta" href={ui.ctaHref} style={{ ['--bot' as string]: bot.tint }}>
            {bot.avatar && <img src={bot.avatar} alt="" width={32} height={32} />}
            <span>{ui.ctaPrefix} {bot.name}</span>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3L5 8l5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
        </div>
      </div>

      <div className="j-stage" style={{ ['--bot' as string]: bot.tint }}>
      <span className="j-ring" aria-hidden="true" />
      <div className="j-chip2 j-glass" key={bot.id + '-c'} aria-hidden="true"><span className="j-chip2-ic"><svg width="16" height="14" viewBox="0 0 24 20"><rect x="1.5" y="1.5" width="21" height="13" rx="2" fill="currentColor" /><path d="M8 18.5h8M12 15v3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></span><span><b>{ui.computerLabel}</b><i className="j-chip2-bar"><i /></i></span></div>
      <div className="j-note j-glass" key={bot.id + '-n'} aria-hidden="true">
        {bot.avatar && <img src={bot.avatar} alt="" width={30} height={30} />}
        <span><span className="j-note-h"><b>{lb('common.kuru')} · {bot.name}</b><em>{lb('app.now')}</em></span><small>{bot.status}</small></span>
      </div>
      {phone}
      </div>
    </div>
  )
}
