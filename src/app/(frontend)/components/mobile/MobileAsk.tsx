'use client'
import { useEffect, useRef, useState } from 'react'
import type { SectionProps } from '../../lib/data'
import PhoneStage, { Lead } from './Phone'

type Prompt = { id?: string; ask: string; keywords?: string; agent: string; replies: string }
type Line = { who: 'me' | 'bot'; text: string; agent?: string }

const buzz = (p: number | number[]) => { try { navigator.vibrate?.(p) } catch { /* not supported */ } }
const norm = (s: string) => s.replace(/[ي]/g, 'ی').replace(/[ك]/g, 'ک').replace(/‌/g, ' ').trim()

/**
 * «بگو چه کار داری»: a tap on a suggestion sends a task;
 * the agent it belongs to answers in the thread. Prompts, keywords and replies come from Payload.
 */
export default function MobileAsk({ block, ctx }: SectionProps) {
  const prompts: Prompt[] = block.prompts || []
  const [lines, setLines] = useState<Line[]>([])
  const [typing, setTyping] = useState<string | null>(null)
  const [cur, setCur] = useState<string | null>(null)
  const thread = useRef<HTMLDivElement>(null)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  useEffect(() => { thread.current?.scrollTo({ top: thread.current.scrollHeight, behavior: 'smooth' }) }, [lines, typing])


  const bot = (name: string) => ctx.bots.find((b) => b.name === name)
  const answer = (said: string) => {
    const t = norm(said)
    if (!t) return
    timers.current.forEach(clearTimeout); timers.current = []
    const hit = prompts.find((p) => norm(p.ask) === t) || prompts.find((p) => (p.keywords || '').split(/[,،]/).map(norm).filter(Boolean).some((k) => t.includes(k)))
    const agent = hit?.agent || ctx.bots[0]?.name || ''
    const replies = hit ? hit.replies.split('\n').map((l) => l.trim()).filter(Boolean) : [String(block.fallback || '')]
    buzz(10)
    setCur(hit?.ask ?? null)
    // one exchange at a time keeps the card compact
    setLines([{ who: 'me', text: said.trim() }])
    replies.forEach((r, i) => {
      timers.current.push(setTimeout(() => setTyping(agent), 350 + i * 1300))
      timers.current.push(setTimeout(() => { setTyping(null); setLines((l) => [...l, { who: 'bot', text: r, agent }]); if (i === replies.length - 1) buzz(8) }, 1150 + i * 1300))
    })
  }


  // the first sample plays by itself once the card is on screen, so it never opens empty
  useEffect(() => {
    const el = thread.current
    if (!el || !prompts[0]) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); timers.current.push(setTimeout(() => answer(prompts[0].ask), 500)) } }, { threshold: 0.6 })
    io.observe(el)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const typingBot = typing ? bot(typing) : undefined
  const screen = (
    <div className="mask-app">
            <div className="mask-thread" ref={thread} aria-live="polite">
        {lines.map((l, i) => {
          const b = l.agent ? bot(l.agent) : undefined
          return l.who === 'me'
            ? <p key={i} className="mask-me">{l.text}</p>
            : (
              <div key={i} className="mask-bot" style={b ? { ['--bot' as string]: b.tint } : undefined}>
                {b?.avatar && <img loading="lazy" decoding="async" src={b.avatar} alt="" width={28} height={28} />}
                <p><b>{l.agent}</b>{l.text}</p>
              </div>
            )
        })}
        {typingBot && (
          <div className="mask-bot" style={{ ['--bot' as string]: typingBot.tint }}>
            <img loading="lazy" decoding="async" src={typingBot.avatar} alt="" width={28} height={28} />
            <p className="typing" aria-label="در حال نوشتن"><i /><i /><i /></p>
          </div>
        )}
      </div>
      {prompts.length > 0 && (
        <ul className="mask-replies" aria-label="درخواست‌های نمونه">
          {prompts.filter((p) => p.ask !== cur).map((p, i) => <li key={p.id || i}><button type="button" onClick={() => answer(p.ask)}>{p.ask}</button></li>)}
        </ul>
      )}
    </div>
  )
  return (
    <PhoneStage bare id="ask" className="mask" screen={screen} glass={<>
      <h2>{block.heading}</h2>
      <Lead text={block.text} />
    </>} />
  )
}
