'use client'
import { useT } from '../../lib/labels'
import { useEffect, useRef, useState } from 'react'
import { reduced } from '../../lib/gsap'

type App = { name: string; logo: string }
type Bot = { name: string; avatar: string; tint: string }
type Props = { avatar: string; label: string; listening: string; heading: string; apps: App[]; bots: Bot[]; lines: { text: string; who: string }[]; brands: App[] }
type Tok = { t: 'w'; v: string } | { t: 'a'; v: string }
const parse = (s: string): Tok[] => s.split(/(\{[^}]+\})/).filter(Boolean).flatMap((p) =>
  p.startsWith('{') ? [{ t: 'a', v: p.slice(1, -1) } as Tok] : p.split(/(\s+)/).filter(Boolean).map((v) => ({ t: 'w', v }) as Tok))

export default function VoiceStrip({ heading, apps, bots, lines, brands }: Props) {
  const lb = useT()
  const LINES = lines.length ? lines.map((l) => l.text) : ['']
  const WHO = lines.map((l) => l.who)
  const [line, setLine] = useState(0)
  const [n, setN] = useState(0)
  const on = false
  const root = useRef<HTMLDivElement>(null)
  const [live, setLive] = useState(false)
  const toks = parse(LINES[line])
  const who = bots.find((b) => b.name === WHO[line]) || bots[line % Math.max(bots.length, 1)]
  const byName = (v: string) => brands.find((b) => b.name === v) || apps.find((a) => a.name.toLowerCase() === v.toLowerCase())
  const lit = new Set(toks.slice(0, n).filter((t) => t.t === 'a').map((t) => t.v.toLowerCase()))

  useEffect(() => {
    const el = root.current; if (!el) return
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.3 })
    io.observe(el); return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!live) return
    if (reduced()) { setN(toks.length); return }
    const done = n >= toks.length
    const t = setTimeout(() => {
      if (done) { setLine((l) => (l + 1) % LINES.length); setN(0) } else setN(n + 1)
    }, done ? 2600 : toks[n]?.t === 'a' ? 420 : on ? 70 : 120)
    return () => clearTimeout(t)
  }, [live, n, line, on, toks])

  return (
    <div className={`vx${on ? ' is-on' : ''}`} ref={root} style={{ ['--bot' as string]: who?.tint }}>
      {who && (
        <div className="vx-call" key={who.name} aria-hidden="true">
          <span className="vx-rings"><i /><i /><i /></span>
          <img src={who.avatar} alt="" width={300} height={300} />
          <span className="vx-tag">{n >= toks.length ? '✓ ' : ''}{who.name}</span>
        </div>
      )}
      <p className="vx-say" aria-live="off">
        <span className="sr-only" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{LINES[line].replace(/[{}]/g, '')}</span>
        <span aria-hidden="true">
          <span className="vx-q"><span className="vx-qm">»</span>
            {toks.map((tk, i) => {
              const shown = i < n
              if (tk.t === 'w') return <span key={i} className={`vx-w${shown ? ' is-in' : ''}`}>{tk.v}</span>
              const a = byName(tk.v)
              return (
                <span key={i} className={`vx-app${shown ? ' is-in' : ''}`}>
                  {a?.logo ? <img src={a.logo} alt="" width={30} height={30} /> : <b className="vx-ini">{tk.v.charAt(0)}</b>}<span className={/[a-z]/i.test(tk.v) ? 'latin' : undefined}>{tk.v}</span>
                </span>
              )
            })}
            <span className={`vx-caret${n >= toks.length ? ' is-done' : ''}`} /><span className="vx-qm">«</span>
          </span>
        </span>
      </p>

      <ul className="vx-apps" aria-label={heading || 'اپ‌ها'}>
        {[...brands, ...apps].map((a) => (
          <li key={a.name} className={lit.has(a.name.toLowerCase()) ? 'is-lit' : ''} title={a.name}>
            <img src={a.logo} alt={a.name} width={24} height={24} loading="lazy" decoding="async" />
          </li>
        ))}
        <li className="vx-more" aria-hidden="true">{lb('common.moreApps')}</li>
      </ul>
    </div>
  )
}
