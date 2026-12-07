'use client'
import { useT } from '../../lib/labels'
import '../../styles/sections/teams.css'
import { useId, useState, type KeyboardEvent } from 'react'
import { src } from '../../lib/media'
import type { SectionProps } from '../../lib/data'
import { photoMap } from '../../lib/people'
import { roleAvatar } from '../../lib/roles'
import { SegmentedControl, Switch } from 'glisse'

type Tab = { id?: string; title: string; text?: string; kind: string; rows?: string; extra?: string }
const rows = (s?: string) => (s || '').split('\n').filter(Boolean).map((l) => l.split('|').map((x) => x.trim()))

function Face({ n, ph }: { n: string; ph: Record<string, string> }) {
  return ph[n] ? <img className="ac-init" src={ph[n]} alt="" width={28} height={28} /> : <span className="ac-init" aria-hidden="true">{n.slice(0, 1)}</span>
}

/** A colleague with their Kuru teammate tucked beside them (rule 1: the teammate ring takes its own colour). */
function Pair({ n, role, ph }: { n: string; role?: string; ph: Record<string, string> }) {
  const fit = roleAvatar(role || '')
  return (
    <span className="ac-pair">
      <Face n={n} ph={ph} />
      {fit && <img className="ac-mate" src={fit.src} alt="" width={22} height={22} style={{ ['--bot' as string]: fit.tint }} />}
    </span>
  )
}

function Work({ r, x, ph }: { r: string[][]; x: string[][]; ph: Record<string, string> }) {
  const lb = useT()
  const [f, setF] = useState('all')
  const list = r.filter((w) => f === 'all' || (w[3] || 'done') === f)
  return (
    <div className="ac-p">
      <div className="ac-work-top" dir="ltr">{/* glisse places its thumb left-to-right; items are listed reversed so they read RTL */}
        <SegmentedControl size="sm" aria-label={lb('teams.workFilter')} value={f} onValueChange={setF}
          items={[{ value: 'done', label: lb('teams.workDoneTab') }, { value: 'on', label: lb('teams.workOn') }, { value: 'all', label: lb('teams.workAll') }]} />
      </div>
      <ul className="ac-work">
        {list.map(([n, role, task, st], i) => {
          const fit = roleAvatar(role || '')
          return (
            <li key={`${f}-${i}`} style={fit ? { ['--bot' as string]: fit.tint } : undefined}>
              <Pair n={n} role={role} ph={ph} />
              <span><b>{n} <small>{lb('teams.withMate', { role })}</small></b>{task}</span>
              <em className={`is-${st || 'done'}`}>{st === 'on' ? lb('teams.workOn') : lb('teams.workDone')}</em>
            </li>
          )
        })}
      </ul>
      {x[0] && <p className="ac-foot">{x[0][0]}</p>}
    </div>
  )
}

function Panel({ t, ai, ph }: { t: Tab; ai: SectionProps['ctx']['ai']; ph: Record<string, string> }) {
  const lb = useT()
  const r = rows(t.rows)
  const x = rows(t.extra)
  const [allowed, setAllowed] = useState<Record<string, boolean>>({})
  switch (t.kind) {
    case 'work':
      return <Work r={r} x={x} ph={ph} />
    case 'usage':
      return (
        <div className="ac-p">
          <div className="ac-stats">{r.slice(0, 3).map(([l, v, sub], i) => <div key={i}><small>{l}</small><b>{v}</b>{sub && <em>{sub}</em>}</div>)}</div>
          {x.length > 0 && <ul className="ac-alerts">{x.map(([a, lvl], i) => <li key={i} className={`is-${lvl || 'info'}`}><i aria-hidden="true" />{a}</li>)}</ul>}
          {r.length > 3 && (
            <div className="ac-top"><small>{lb('teams.topUse')}</small>
              <ul>{r.slice(3).map(([n, v], i) => <li key={i}><Face n={n} ph={ph} /><b>{n}</b><span className="ac-meter"><span style={{ width: `${Number(v) || 0}%` }} /></span><small>{`${Number(v || 0).toLocaleString('fa-IR')}٪`}</small></li>)}</ul>
            </div>
          )}
        </div>
      )
    case 'members':
      return (
        <div className="ac-p">
          <table className="ac-table"><thead><tr><th>{lb('teams.member')}</th><th>{lb('teams.role')}</th><th>{lb('teams.limit')}</th></tr></thead>
            <tbody>{r.map(([n, role, cap, mate], i) => <tr key={i}><td><Pair n={n} role={mate} ph={ph} />{n}</td><td><span className={`ac-role is-${i}`}>{role}</span></td><td>{cap}</td></tr>)}</tbody>
          </table>
          {x.length > 0 && <p className="ac-foot">{x.map((l) => l[0]).join(' · ')}</p>}
        </div>
      )
    case 'models':
      return (
        <div className="ac-p">
          <ul className="ac-models">
            {ai.slice(0, 8).map((m, i) => {
              const on = allowed[m.id] ?? i < 4
              return (
                <li key={m.id}>
                  {src(m.logo) ? <img src={src(m.logo)} alt="" width={24} height={24} className={m.mono ? 'is-mono' : ''} /> : <i aria-hidden="true">{String(m.name).slice(0, 1)}</i>}
                  <span>{m.name}</span>
                  <Switch aria-label={`اجازه‌ی ${m.name}`} checked={on} onCheckedChange={(v) => setAllowed({ ...allowed, [m.id]: v })} />
                </li>
              )
            })}
          </ul>
          {r[0] && <p className="ac-foot">{r[0][0]}</p>}
        </div>
      )
    case 'security':
      return (
        <div className="ac-p">
          <ul className="ac-sec">{r.map(([l, v, st], i) => <li key={i}><span>{l}</span><b className={st ? `is-${st}` : ''}>{v}</b></li>)}</ul>
        </div>
      )
    case 'audit':
      return (
        <div className="ac-p">
          <ol className="ac-log">{r.map(([time, ev, who], i) => <li key={i}><time>{time}</time><span>{ev}</span>{who && <small>{who}</small>}</li>)}</ol>
          {x.length > 0 && <div className="ac-export">{x.map(([l], i) => <span key={i} className="chip">{l}</span>)}</div>}
        </div>
      )
    default:
      return null
  }
}

/** Organization admin console. Sidebar tabs (click / arrow keys) switch the panel. */
export default function AdminConsole({ block, ctx }: SectionProps) {
  const tabs: Tab[] = block.tabs || []
  const [cur, setCur] = useState(0)
  const uid = useId()
  const key = (e: KeyboardEvent) => {
    const d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0
    if (!d) return
    e.preventDefault()
    const n = (cur + d + tabs.length) % tabs.length
    setCur(n); document.getElementById(`${uid}-t${n}`)?.focus()
  }
  const t = tabs[cur]
  if (!t) return null
  return (
    <section className="sec s-ac is-split" id={block.anchor || undefined}>
      <div className="wrap ax">
        {/* the list drives the screen: pick a part of the console, the window shows it */}
        <div className="ax-copy">
          <div className="rl-head">
            {block.heading && <h2>{block.heading}</h2>}
            {block.text && <p>{block.text}</p>}
          </div>
          <div className="ax-list" role="tablist" aria-orientation="vertical" aria-label={block.heading || 'کنسول'} onKeyDown={key}>
            {tabs.map((x, i) => (
              <button key={x.id || i} id={`${uid}-t${i}`} type="button" role="tab" aria-selected={i === cur} aria-controls={`${uid}-p`} tabIndex={i === cur ? 0 : -1} className="ax-tab" onClick={() => setCur(i)}>
                <span className="fl-n" aria-hidden="true">{(i + 1).toLocaleString('fa-IR')}</span>
                <span><b>{x.title}</b>{x.text && <small>{x.text}</small>}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="ac-win ax-win on-dark">
          <div className="ac-bar"><span className="ar-lights" aria-hidden="true"><i /><i /><i /></span><b>{block.orgName}</b><span className="ax-crumb">{t.title}</span><span className="ac-av" aria-hidden="true" /></div>
          <div className="ac-pane" role="tabpanel" id={`${uid}-p`} aria-labelledby={`${uid}-t${cur}`}>
            <Panel key={cur} t={t} ai={ctx.ai || []} ph={photoMap(block.people)} />
          </div>
        </div>
      </div>
    </section>
  )
}
