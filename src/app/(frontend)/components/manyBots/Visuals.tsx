'use client'
import { useT } from '../../lib/labels'
import { useEffect, useState } from 'react'
import { useLoop } from './useLoop'
import type { ClientBot } from '../../lib/data'

type V = { lines: string[]; bots: ClientBot[] }
const av = (bots: ClientBot[], i: number) => bots.length ? bots[i % bots.length].avatar : ''
const nm = (bots: ClientBot[], i: number) => bots.length ? bots[i % bots.length].name : ''

/* 2. Teach: a recording pill and a chart being built under the visitor's cursor */
export function Teach({ lines }: V) {
  const { ref, step } = useLoop<HTMLDivElement>(6, 650)
  const bars = [42, 64, 50, 78, 92]
  const pos = [[18, 70], [34, 52], [50, 62], [66, 40], [82, 28], [82, 28]][step]
  return (
    <div className="mb-teach" ref={ref}>
      <span className="mb-rec"><i />{lines[0]} <b>{lines[1]}</b></span>
      <div className="mb-sheet">
        <div className="mb-sheet-head"><span /><span /><span /></div>
        <div className="mb-chart">
          {bars.map((h, i) => <span key={i} className={i < step ? 'is-on' : ''} style={{ height: `${h}%` }} />)}
        </div>
        <div className="mb-you" style={{ insetInlineStart: `${pos[0]}%`, top: `${pos[1]}%` }}>
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2l16 9-7 2-3 7z" fill="#fff" stroke="#0a0a0a" strokeWidth="1.5" strokeLinejoin="round" /></svg>
          <em aria-label={lines[2] || 'تو'}><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="8" r="4.2" /><path d="M3.5 21c.8-4.6 4.2-7 8.5-7s7.7 2.4 8.5 7z" /></svg></em>
        </div>
      </div>
    </div>
  )
}

/* 3. Memory: a message from you and a saved-to-memory note */
export function Memory({ lines, bots }: V) {
  const { ref, step } = useLoop<HTMLDivElement>(3, 1300)
  return (
    <div className="mb-mem" ref={ref}>
      <div className="mb-msg"><p>{lines[0]}</p></div>
      <div className={`mb-note ${step >= 1 ? 'is-on' : ''}`}>
        {av(bots, 2) && <img loading="lazy" decoding="async" src={av(bots, 2)} alt="" width={28} height={28} />}
        <span><svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5L20 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>{lines[1]}</span>
      </div>
      <div className={`mb-pill-row ${step >= 2 ? 'is-on' : ''}`}><span>{nm(bots, 2)}</span><span className="typing"><i /><i /><i /></span></div>
    </div>
  )
}

/* 4. Handoff: two threads and a card flying from one teammate to another */
export function Handoff({ lines, bots }: V) {
  const { ref, step } = useLoop<HTMLDivElement>(4, 900)
  return (
    <div className="mb-hand" ref={ref}>
      <div className="mb-thread">
        <header>{av(bots, 0) && <img loading="lazy" decoding="async" src={av(bots, 0)} alt="" width={26} height={26} />}<b>{nm(bots, 0)}</b></header>
        <p>{lines[0]}</p>
        <div className={`mb-doc ${step >= 1 ? 'is-fly' : ''} ${step >= 3 ? 'is-done' : ''}`}><i />{lines[0]}</div>
      </div>
      <div className="mb-thread">
        <header>{av(bots, 1) && <img loading="lazy" decoding="async" src={av(bots, 1)} alt="" width={26} height={26} />}<b>{nm(bots, 1)}</b></header>
        <p className="is-me">{lines[1]}</p>
        <span className={`mb-send ${step >= 1 && step < 3 ? 'is-on' : ''} ${step >= 3 ? 'is-done' : ''}`}><i className="spin" aria-hidden="true" />{lines[2]}</span>
      </div>
    </div>
  )
}

/* 5. Meet: a video call with three people and one KURU teammate; whoever speaks lights up */
type Person = { name: string; skin: string; hair: string; shirt: string; room: string; scarf?: string }
const LOOKS: Omit<Person, 'name'>[] = [
  { skin: '#e9b99a', hair: '#2b1d16', shirt: '#3f6fb5', room: '#3a3229', scarf: '#8a4b5c' },
  { skin: '#c98f6b', hair: '#1c1512', shirt: '#2f3b33', room: '#2a3038' },
  { skin: '#f0c6a8', hair: '#4a2c1f', shirt: '#b9733f', room: '#33292f' },
]

function Cam({ p }: { p: Person }) {
  return (
    <svg className="mb-cam" viewBox="20 0 120 100" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id={`r-${p.name}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={p.room} /><stop offset="1" stopColor="#15171b" /></linearGradient>
      </defs>
      <rect width="160" height="100" fill={`url(#r-${p.name})`} />
      <rect x="112" y="10" width="34" height="44" rx="3" fill="#ffffff10" />
      <rect x="18" y="58" width="22" height="42" rx="2" fill="#00000030" />
      <path d="M38 100c2-19 18-29 42-29s40 10 42 29z" fill={p.shirt} />
      <rect x="72" y="58" width="16" height="16" rx="6" fill={p.skin} />
      {p.scarf
        ? <><path d="M56 52c0-22 10-34 24-34s24 12 24 34c0 12-6 20-24 22-18-2-24-10-24-22z" fill={p.scarf} /><ellipse cx="80" cy="47" rx="15" ry="18" fill={p.skin} /></>
        : <><ellipse cx="80" cy="46" rx="16" ry="19" fill={p.skin} /><path d="M63 42c0-14 8-21 17-21s18 7 18 19c-5-6-12-8-18-8s-12 3-17 10z" fill={p.hair} /></>}
      {!p.scarf && p.hair === '#1c1512' && <path d="M66 50c2 12 7 17 14 17s12-5 14-17c-3 5-8 7-14 7s-11-2-14-7z" fill={p.hair} opacity=".85" />}
      <circle cx="74" cy="46" r="1.6" fill="#1a1a1a" /><circle cx="86" cy="46" r="1.6" fill="#1a1a1a" />
      <path d="M76 55q4 2.5 8 0" stroke="#7a4a3a" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export function Meet({ lines, bots, images, people = [] }: V & { images: string[]; people?: string[] }) {
  const lb = useT()
  const PEOPLE: Person[] = people.slice(0, LOOKS.length).map((name, i) => ({ name, ...LOOKS[i] }))
  // lines: [title, "speaker|text", ...]; a speaker name that is not a person is the KURU teammate
  const caps = lines.slice(1).map((l) => { const [who, ...t] = l.split('|'); return t.length ? { who: who.trim(), text: t.join('|').trim() } : { who: '', text: l } })
  const { ref, step, on } = useLoop<HTMLDivElement>(Math.max(caps.length, 1), 3200)
  const [lvl, setLvl] = useState(0.4)
  useEffect(() => {
    if (!on) return
    const t = setInterval(() => setLvl(0.25 + Math.random() * 0.75), 140)
    return () => clearInterval(t)
  }, [on])
  const cap = caps[step]
  const kuru = nm(bots, 0)
  const speaker = cap?.who || kuru
  const isKuru = !PEOPLE.some((p) => p.name === speaker)
  return (
    <div className="mb-meet" ref={ref}>
      <div className="mb-meet-bar"><span className="mb-live" />{lines[0]}<span className="mb-meet-n">{lb('common.people', { n: (PEOPLE.length + 1).toLocaleString('fa-IR') })}</span></div>
      <div className="mb-tiles">
        {PEOPLE.map((p, i) => (
          <div className={`mb-tile ${speaker === p.name ? 'is-talk' : ''}`} key={p.name} style={speaker === p.name ? { ['--lvl' as string]: lvl } : undefined}>
            {images[i] ? <img className="mb-photo" src={images[i]} alt="" loading="lazy" decoding="async" /> : <Cam p={p} />}
            <span className="mb-tag">{speaker !== p.name && <MicOff />}{p.name}</span>
          </div>
        ))}
        <div className={`mb-tile is-kuru ${isKuru ? 'is-talk' : ''}`} style={isKuru ? { ['--lvl' as string]: lvl } : undefined}>
          {av(bots, 0) && <img loading="lazy" decoding="async" className="mb-tile-av" src={av(bots, 0)} alt="" width={64} height={64} />}
          <span className="mb-tag mb-tag-ai">{kuru}<i>{lb('common.teammate')}</i></span>
        </div>
      </div>
      {cap && <p className="mb-cap" key={step}><b className={isKuru ? 'is-ai' : ''}>{isKuru ? kuru : speaker}:</b> {cap.text}</p>}
    </div>
  )
}

const MicOff = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M3 3l18 18M9 9v2a3 3 0 0 0 5 2.2M15 10V5a3 3 0 0 0-5.7-1.3M19 11a7 7 0 0 1-1.2 3.9M5 11a7 7 0 0 0 10.6 6M12 18v3" /></svg>
)
