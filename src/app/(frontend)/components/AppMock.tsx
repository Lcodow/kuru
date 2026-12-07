'use client'
import { useT } from '../lib/labels'
import { useEffect, useRef, useState } from 'react'
import type { ClientBot } from '../lib/data'
import ComputerCard from './ComputerCard'
import ThemeToggle from './ThemeToggle'

export type Msg = ClientBot['script'][number]
export const STEP = 1100
export const GATES = ['card', 'computer']

const Icon = ({ d, w = 2.2 }: { d: React.ReactNode; w?: number }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
)

export function Message({ m, bot, decision, onDecide }: { m: Msg; bot: ClientBot; decision?: string; onDecide?: (v: string) => void }) {
  const lb = useT()
  switch (m.kind) {
    case 'day': return <div className="m-day">{m.text}</div>
    case 'me': return <div className="m-me-wrap"><div className="m-me">{m.text}</div>{m.via && <small className="m-via">{m.via}</small>}</div>
    case 'bot':
    case 'done': return <div className={`m-bot ${m.kind === 'done' ? 'is-done' : ''}`}><p>{m.kind === 'done' && <span className="tick">✓ </span>}{m.text}</p></div>
    case 'computer': return <ComputerCard text={m.text} avatar={bot.avatar} finished={!!decision} onDone={() => onDecide?.('ok')} />
    case 'card': return (
      <div className="m-card">
        <small>{m.cardLabel}</small>
        <b>{m.cardTitle}</b>
        {m.cardLines.map((l) => <span key={l}>{l}</span>)}
        <div className="act">
          {decision
            ? <em>{decision === 'ok' ? lb('common.approved') : lb('common.waitChanges')}</em>
            : <><button className="chip chip-white" onClick={() => onDecide?.('ok')}>{lb('common.approve')}</button><button className="chip" onClick={() => onDecide?.('change')}>{lb('common.change')}</button></>}
        </div>
      </div>
    )
    default: return null
  }
}

export default function AppMock({ bots }: { bots: ClientBot[] }) {
  const lb = useT()
  const REPLIES = [lb('app.reply1'), lb('app.reply2'), lb('app.reply3')]
  const [activeId, setActiveId] = useState(bots[0]?.id)
  const [shown, setShown] = useState<Record<string, number>>({})
  const [typing, setTyping] = useState(false)
  const [decisions, setDecisions] = useState<Record<string, string>>({})
  const [extra, setExtra] = useState<Record<string, Msg[]>>({})
  const [draft, setDraft] = useState('')
  const [query, setQuery] = useState('')
  const [searching, setSearching] = useState(false)
  const scroller = useRef<HTMLDivElement>(null)

  const bot = bots.find((b) => b.id === activeId) || bots[0]
  const n = bot ? shown[bot.id] ?? 0 : 0
  const lastIdx = n - 1
  const last = bot?.script[lastIdx]
  const key = (i: number) => `${bot?.id}:${i}`
  const waiting = !!last && GATES.includes(last.kind) && !decisions[key(lastIdx)]
  const stopped = decisions[key(lastIdx)] === 'change'

  useEffect(() => {
    if (!bot || n >= bot.script.length || waiting || stopped) { setTyping(false); return }
    const next = bot.script[n]
    setTyping(n > 0 && next.kind !== 'me' && next.kind !== 'day')
    const t = setTimeout(() => { setTyping(false); setShown((s) => ({ ...s, [bot.id]: n + 1 })) }, n === 0 ? 700 : next.kind === 'day' ? 200 : STEP)
    return () => clearTimeout(t)
  }, [bot, n, waiting, stopped])

  useEffect(() => {
    const el = scroller.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [n, extra, typing, activeId])

  if (!bot) return null
  const addMsg = (m: Msg) => setExtra((x) => ({ ...x, [bot.id]: [...(x[bot.id] || []), m] }))
  const mk = (kind: Msg['kind'], text: string): Msg => ({ kind, text, via: '', cardLabel: '', cardTitle: '', cardLines: [] })
  const decide = (i: number) => (v: string) => {
    setDecisions((d) => ({ ...d, [key(i)]: v }))
    if (v === 'change') addMsg(mk('bot', lb('app.changeAsk')))
  }
  const send = (e: React.FormEvent) => {
    e.preventDefault()
    const t = draft.trim()
    if (!t) return
    setDraft(''); addMsg(mk('me', t)); setTyping(true)
    setTimeout(() => { setTyping(false); addMsg(mk('bot', REPLIES[Math.floor(Math.random() * REPLIES.length)])) }, 1300)
  }

  const list = bots.filter((b) => b.name.includes(query.trim()))
  const working = !!last && last.kind === 'computer' && waiting

  return (
    <div className="app" role="region" aria-label="نمونه‌ی زنده‌ی اپ کورو" style={{ ['--bot' as string]: bot.tint }}>
      <span className="lights" aria-hidden="true"><i /><i /><i /></span>
      <aside className="app-side">
        <div className="app-top">
          <div className="app-tools">
            <button className="ic" aria-label="کامپیوتر"><Icon d={<><rect x="3" y="5" width="18" height="12" rx="2" /><path d="M2 20h20" /></>} /></button>
            <button className="ic" aria-label="جستجو" aria-pressed={searching} onClick={() => { setSearching(!searching); setQuery('') }}><Icon d={<><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>} /></button>
            <button className="ic" aria-label="هم‌تیمی جدید"><Icon d={<path d="M12 5v14M5 12h14" />} /></button>
          </div>
        </div>
        {searching && <input className="app-search" autoFocus placeholder="جستجوی هم‌تیمی…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="جستجوی هم‌تیمی" />}
        <ul className="app-bots">
          {list.map((b) => {
            const bn = shown[b.id] ?? 0
            const bl = b.script[bn - 1]
            const bWait = !!bl && GATES.includes(bl.kind) && !decisions[`${b.id}:${bn - 1}`]
            return (
              <li key={b.id}>
                <button style={{ ['--bot' as string]: b.tint }} className={`app-bot ${b.id === bot.id ? 'is-active' : ''}`} onClick={() => setActiveId(b.id)} aria-current={b.id === bot.id}>
                  <img src={b.avatar} alt="" width={32} height={32} />
                  <span className="app-bot-t"><b>{b.name}</b><small>{bWait ? (bl.kind === 'computer' ? bl.text : lb('app.waitingYou')) : b.status}</small></span>
                  {bWait && <span className="dot" aria-label="منتظر توست" />}
                </button>
              </li>
            )
          })}
        </ul>
        <div className="app-foot">
          <ThemeToggle className="ic" />
          <button className="connect">{lb('app.connect')}
            <span className="apps" aria-hidden="true">{['gmail', 'slack', 'notion', 'github'].map((a) => <img key={a} src={`/apps/${a}.svg`} alt="" />)}</span>
          </button>
        </div>
      </aside>

      <div className="app-chat" style={{ ['--bot' as string]: bot.tint }}>
        <div className="app-head"><span className="who"><img src={bot.avatar} alt="" width={24} height={24} />{bot.name}</span></div>
        <div className="app-body" ref={scroller} aria-live="polite">
          <div className="app-stack" key={bot.id}>
            {bot.script.slice(0, n).map((m, i) => <Message key={i} m={m} bot={bot} decision={decisions[key(i)]} onDecide={decide(i)} />)}
            {(extra[bot.id] || []).map((m, i) => <Message key={'x' + i} m={m} bot={bot} />)}
            {typing && <div className="m-bot"><p className="typing" aria-label="در حال نوشتن"><i /><i /><i /></p></div>}
          </div>
        </div>
        <form className="composer" onSubmit={send}>
          <button type="button" className="ic" aria-label="پیوست فایل"><Icon d={<path d="M12 5v14M5 12h14" />} /></button>
          <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={working ? `بیشتر به ${bot.name} بگو` : `پیام به ${bot.name}`} aria-label={`پیام به ${bot.name}`} />
          <button type="button" className="ic" aria-label="ضبط صدا"><Icon d={<><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></>} /></button>
          {draft.trim()
            ? <button type="submit" className="ic ic-white" aria-label="ارسال"><Icon w={2.4} d={<path d="M12 19V5M5 12l7-7 7 7" />} /></button>
            : working
              ? <button type="button" className="ic ic-white" aria-label="توقف" onClick={() => decide(lastIdx)('ok')}><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><rect width="12" height="12" rx="3" fill="currentColor" /></svg></button>
              : <button type="button" className="ic ic-white" aria-label="حالت صوتی"><Icon d={<path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4" />} /></button>}
        </form>
      </div>
    </div>
  )
}
