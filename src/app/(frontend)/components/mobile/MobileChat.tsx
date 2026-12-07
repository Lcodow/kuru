'use client'
import { useEffect, useRef, useState } from 'react'
import { useT } from '../../lib/labels'
import type { ClientBot } from '../../lib/data'
import { Message, GATES, STEP, type Msg } from '../AppMock'

/**
 * The app on a phone: a row of agent avatars to swipe through, and below it one conversation that
 * plays by itself. Same scripts as the desktop window (Payload → هم‌تیمی‌ها → اسکریپت), phone layout.
 */
export default function MobileChat({ bots, initialId }: { bots: ClientBot[]; initialId?: ClientBot["id"] }) {
  const lb = useT()
  const [activeId, setActiveId] = useState(initialId ?? bots[0]?.id)
  const [shown, setShown] = useState<Record<string, number>>({})
  const [typing, setTyping] = useState(false)
  const [decisions, setDecisions] = useState<Record<string, string>>({})
  const [extra, setExtra] = useState<Record<string, Msg[]>>({})
  const [live, setLive] = useState(false)
  const thread = useRef<HTMLDivElement>(null)

  const bot = bots.find((b) => b.id === activeId) || bots[0]
  const n = bot ? shown[bot.id] ?? 0 : 0
  const last = bot?.script[n - 1]
  const key = (i: number) => `${bot?.id}:${i}`
  const waiting = !!last && GATES.includes(last.kind) && !decisions[key(n - 1)]
  const stopped = decisions[key(n - 1)] === 'change'

  // starts as soon as the page is up, so the thread already has messages when the visitor scrolls to it
  useEffect(() => { const t = setTimeout(() => setLive(true), 600); return () => clearTimeout(t) }, [])

  useEffect(() => {
    if (!live || !bot || n >= bot.script.length || waiting || stopped) { setTyping(false); return }
    const next = bot.script[n]
    setTyping(n > 0 && next.kind !== 'me' && next.kind !== 'day')
    const t = setTimeout(() => { setTyping(false); setShown((s) => ({ ...s, [bot.id]: n + 1 })) }, n === 0 ? 500 : next.kind === 'day' ? 200 : STEP)
    return () => clearTimeout(t)
  }, [live, bot, n, waiting, stopped])

  useEffect(() => {
    const el = thread.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [n, extra, typing, activeId])

  if (!bot) return null
  const decide = (i: number) => (v: string) => {
    setDecisions((d) => ({ ...d, [key(i)]: v }))
    if (v === 'change') setExtra((x) => ({ ...x, [bot.id]: [...(x[bot.id] || []), { kind: 'bot', text: lb('app.changeAsk'), via: '', cardLabel: '', cardTitle: '', cardLines: [] }] }))
  }

  return (
    <div className="mc" role="region" aria-label="نمونه‌ی زنده‌ی اپ کورو" style={{ ['--bot' as string]: bot.tint }}>
      <ul className="mc-bots" aria-label="هم‌تیمی‌ها">
        {bots.map((b) => {
          const bn = shown[b.id] ?? 0
          const bl = b.script[bn - 1]
          const wait = !!bl && GATES.includes(bl.kind) && !decisions[`${b.id}:${bn - 1}`]
          return (
            <li key={b.id}>
              <button type="button" style={{ ['--bot' as string]: b.tint }} className={`mc-bot ${b.id === bot.id ? 'is-on' : ''}`} aria-pressed={b.id === bot.id} onClick={() => { setActiveId(b.id); setLive(true) }}>
                <span className="mc-av"><img loading="lazy" decoding="async" src={b.avatar} alt="" width={52} height={52} />{wait && <i aria-label={lb('app.waitingYou')} />}</span>
                <small>{b.name}</small>
              </button>
            </li>
          )
        })}
      </ul>
      <div className="mc-screen">
        <div className="mc-head">
          <img loading="lazy" decoding="async" src={bot.avatar} alt="" width={32} height={32} />
          <span><b>{bot.name}</b><small>{waiting ? lb('app.waitingYou') : bot.status}</small></span>
        </div>
        <div className="mc-thread app-stack" ref={thread} aria-live="polite" key={bot.id}>
          {bot.script.slice(0, n).map((m, i) => <Message key={i} m={m} bot={bot} decision={decisions[key(i)]} onDecide={decide(i)} />)}
          {(extra[bot.id] || []).map((m, i) => <Message key={'x' + i} m={m} bot={bot} />)}
          {typing && <div className="m-bot"><p className="typing" aria-label="در حال نوشتن"><i /><i /><i /></p></div>}
        </div>
      </div>
    </div>
  )
}
