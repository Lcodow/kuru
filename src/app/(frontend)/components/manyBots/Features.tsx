'use client'
import { useT } from '../../lib/labels'
import { useState } from 'react'
import { useLoop } from './useLoop'
import type { ClientBot } from '../../lib/data'

type V = { lines: string[]; bots: ClientBot[] }
const pair = (l: string) => { const [a, ...b] = l.split('|'); return [a.trim(), b.join('|').trim()] as const }
const bot = (bots: ClientBot[], i: number) => bots[i % Math.max(bots.length, 1)]

/* Team: a group thread where teammates @mention each other, one after another */
export function Team({ lines, bots }: V) {
  const rows = lines.map(pair)
  const { ref, step } = useLoop<HTMLDivElement>(rows.length + 1, 1100)
  return (
    <div className="ft ft-team" ref={ref}>
      {rows.map(([who, msg], i) => {
        const b = bot(bots, [3, 7, 5][i % 3])
        return (
          <div className={`ft-msg ${i < step ? 'is-on' : ''}`} key={i} style={{ ['--bot' as string]: b?.tint }}>
            {b && <img src={b.avatar} alt="" width={28} height={28} />}
            <p><b>@{who}</b> {msg}</p>
          </div>
        )
      })}
    </div>
  )
}

/* Recall: memories with their state — protected, from a conversation, forgotten */
export function Recall({ lines }: V) {
  const rows = lines.map(pair)
  return (
    <ul className="ft ft-recall">
      {rows.map(([text, tag], i) => (
        <li key={i} className={`is-${i}`}>
          <span>{text}</span><em>{tag}</em>
        </li>
      ))}
    </ul>
  )
}

/* Schedule: a daily routine and a long task with a progress bar */
export function Schedule({ lines }: V) {
  const rows = lines.map(pair)
  const { ref, step } = useLoop<HTMLDivElement>(6, 900)
  return (
    <div className="ft ft-sched" ref={ref}>
      {rows.map(([title, state], i) => (
        <div className="ft-job" key={i}>
          <i className={i === 0 ? 'is-clock' : 'is-run'} aria-hidden="true" />
          <span><b>{title}</b><small>{state}</small></span>
          {i === 1 && <span className="ft-bar" aria-hidden="true"><span style={{ width: `${Math.min(100, 40 + step * 12)}%` }} /></span>}
        </div>
      ))}
    </div>
  )
}

/* Vault: a card-use request the visitor can approve or deny */
export function Vault({ lines }: V) {
  const lb = useT()
  const [card, title, site, yes, no, holder, expiry] = lines
  const [state, setState] = useState<'ask' | 'ok' | 'no'>('ask')
  return (
    <div className="ft ft-vault">
      <div className="ft-card" aria-hidden="true">
        <div className="ft-card-top">
          <span className="ft-chip" />
          <svg className="ft-nfc" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M8.5 8.5a5 5 0 0 1 0 7M12 6a8.5 8.5 0 0 1 0 12M15.5 3.5a12 12 0 0 1 0 17" /></svg>
        </div>
        <span className="ft-num">•••• •••• •••• {(card.match(/[\d۰-۹]{4}/) || ['۴۲۴۲'])[0]}</span>
        <div className="ft-card-bot">
          <span><small>{lb('common.cardHolder')}</small>{holder}</span>
          <span><small>{lb('common.expiry')}</small>{expiry}</span>
          <b className="ft-brand">kuru</b>
        </div>
      </div>
      <div className="ft-req">
        <b>{title}</b>
        <small>{site}</small>
        {state === 'ask' ? (
          <div className="act">
            <button className="chip chip-white" onClick={() => setState('ok')}>{yes}</button>
            <button className="chip" onClick={() => setState('no')}>{no}</button>
          </div>
        ) : (
          <button className={`ft-state is-${state}`} onClick={() => setState('ask')}>{state === 'ok' ? '✓ ' + yes : '✕ ' + no} · {lb('common.again')}</button>
        )}
      </div>
    </div>
  )
}

/* Org: one teammate hands work to a colleague's; a shared credit pool with per-member caps */
export function Org({ lines, bots }: V) {
  const [handoff, ...tags] = lines
  const { ref, step } = useLoop<HTMLDivElement>(4, 900)
  const a = bot(bots, 2), b = bot(bots, 0)
  return (
    <div className="ft ft-org" ref={ref}>
      <div className="ft-hand">
        {a && <img src={a.avatar} alt="" width={36} height={36} style={{ ['--bot' as string]: a.tint }} />}
        <span className="ft-wire"><i style={{ insetInlineStart: `${(step / 3) * 100}%` }} /></span>
        {b && <img src={b.avatar} alt="" width={36} height={36} style={{ ['--bot' as string]: b.tint }} />}
      </div>
      <p className="ft-hand-t">{handoff}</p>
      <div className="ft-tags">{tags.map((t) => { const [k, v] = pair(t); return <span key={k}><small>{k}</small><b>{v}</b></span> })}</div>
    </div>
  )
}
