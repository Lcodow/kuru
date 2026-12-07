'use client'
import { roleAvatar } from '../../lib/roles'
import { useT } from '../../lib/labels'
import { useEffect, useState } from 'react'
import { reduced } from '../../lib/gsap'
import '../../styles/sections/org.css'
import { photoMap } from '../../lib/people'
import type { SectionProps } from '../../lib/data'

type Level = { id?: string; role: string; note?: string; nodes?: string }

/** Structure (a hierarchy tree) beside workflow (the numbered steps of one cycle). */
export default function OrgFlow({ block }: SectionProps) {
  if (block.layout === 'rings') return <OrgRings block={block} />
  if (block.layout === 'layers') return <OrgLayers block={block} />
  if (block.layout === 'units') return <OrgUnits block={block} />
  const ph = photoMap(block.people)
  const levels: Level[] = block.levels || []
  const steps: { id?: string; title: string; text?: string }[] = block.steps || []
  return (
    <section className="sec s-flow" id={block.anchor || undefined}>
      <div className="wrap">
        <div className="sqa-head">
          {block.heading && <h2>{block.heading}</h2>}
          {block.text && <p>{block.text}</p>}
        </div>
        <div className="fl-grid">
          <div className="fl-tree">
            {block.treeTitle && <h3>{block.treeTitle}</h3>}
            <ol>
              {levels.map((l, i) => {
                const nodes = (l.nodes || '').split('\n').map((x) => x.trim()).filter(Boolean)
                return (
                  <li key={l.id || i} className="fl-level">
                    <div className="fl-role"><b>{l.role}</b>{l.note && <small>{l.note}</small>}</div>
                    <ul className="fl-nodes">
                      {nodes.map((n, j) => {
                        const agent = n.startsWith('کورو:')
                        const name = agent ? n.slice(5).trim() : n
                        const fit = agent ? roleAvatar(name) : null // the character that fits this job
                        return (
                          <li key={j} className={agent ? 'is-agent' : ''} style={fit ? { ['--bot' as string]: fit.tint } : undefined}>
                            {agent ? (fit ? <img className="fl-av is-agent" src={fit.src} alt="" width={36} height={36} /> : <span className="fl-av is-agent" aria-hidden="true" />) : ph[name] ? <img className="fl-av" src={ph[name]} alt="" width={36} height={36} /> : <span className="fl-av" aria-hidden="true">{name.slice(0, 1)}</span>}
                            <span>{name}</span>
                          </li>
                        )
                      })}
                    </ul>
                  </li>
                )
              })}
            </ol>
          </div>
          <div className="fl-flow">
            {block.flowTitle && <h3>{block.flowTitle}</h3>}
            <ol>
              {steps.map((s, i) => (
                <li key={s.id || i}>
                  <span className="fl-n" aria-hidden="true">{(i + 1).toLocaleString('fa-IR')}</span>
                  <div><b>{s.title}</b>{s.text && <p>{s.text}</p>}</div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

/** One member of a ring: a photo or a role-fit avatar (rule 4), placed around the circle by angle. */
function Node({ n, ph, i, count, ring }: { n: string; ph: Record<string, string>; i: number; count: number; ring: number }) {
  const agent = n.startsWith('کورو:')
  const name = agent ? n.slice(5).trim() : n
  const fit = agent ? roleAvatar(name) : null
  const a = (i / count) * 360 + (ring === 2 ? 30 : -90)
  return (
    <li className={`or-node${agent ? ' is-agent' : ''}`} style={{ ['--a' as string]: `${a}deg`, ...(fit ? { ['--bot' as string]: fit.tint } : {}) }}>
      <span className="or-chip">
        {fit ? <img src={fit.src} alt="" width={40} height={40} /> : ph[name] ? <img src={ph[name]} alt="" width={40} height={40} /> : <i aria-hidden="true">{name.slice(0, 1)}</i>}
        <b>{name}</b>
      </span>
    </li>
  )
}

/**
 * Teams layout: the structure as rings — you in the middle, colleagues around you, Kuru teammates
 * orbiting outside — beside the work cycle, whose current step moves on by itself.
 */
function OrgRings({ block }: { block: Record<string, any> }) {
  const ph = photoMap(block.people)
  const levels: Level[] = block.levels || []
  const steps: { id?: string; title: string; text?: string }[] = block.steps || []
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (reduced() || steps.length < 2) return
    const t = setInterval(() => setStep((s) => (s + 1) % steps.length), 2600)
    return () => clearInterval(t)
  }, [steps.length])
  const nodes = (l?: Level) => (l?.nodes || '').split('\n').map((x) => x.trim()).filter(Boolean)
  const [center, ...rings] = levels
  return (
    <section className="sec s-flow is-rings" id={block.anchor || undefined}>
      <div className="wrap">
        <div className="sqa-head">
          {block.heading && <h2>{block.heading}</h2>}
          {block.text && <p>{block.text}</p>}
        </div>
        <div className="or-grid">
          <figure className="or-map" aria-label={block.treeTitle || undefined}>
            {rings.slice(0, 2).map((l, r) => {
              const list = nodes(l)
              return (
                <div key={l.id || r} className={`or-ring is-${r + 1}`}>
                  <span className="or-label"><b>{l.role}</b>{l.note && <small>{l.note}</small>}</span>
                  <ul>{list.map((n, i) => <Node key={i} n={n} ph={ph} i={i} count={list.length} ring={r + 1} />)}</ul>
                </div>
              )
            })}
            {center && (
              <div className="or-core">
                <b>{center.role}</b>
                {center.note && <small>{center.note}</small>}
              </div>
            )}
          </figure>
          <div className="or-cycle">
            {block.flowTitle && <h3>{block.flowTitle}</h3>}
            <ol>
              {steps.map((s, i) => (
                <li key={s.id || i} className={i === step ? 'is-on' : i < step ? 'is-past' : ''}>
                  <span className="fl-n" aria-hidden="true">{(i + 1).toLocaleString('fa-IR')}</span>
                  <div><b>{s.title}</b>{s.text && <p>{s.text}</p>}</div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

/**
 * Enterprise layout: access as layers. Each role is a floor whose width shows how far its access reaches
 * (the top floor widest); its members sit on it. Under it, one cycle of the organisation runs as a line of steps.
 */
function OrgLayers({ block }: { block: Record<string, any> }) {
  const ph = photoMap(block.people)
  const levels: Level[] = block.levels || []
  const steps: { id?: string; title: string; text?: string }[] = block.steps || []
  const [step, setStep] = useState(0)
  const n = levels.length
  return (
    <section className="sec s-flow is-layers" id={block.anchor || undefined}>
      <div className="wrap">
        <div className="sqa-head">
          {block.heading && <h2>{block.heading}</h2>}
          {block.text && <p>{block.text}</p>}
        </div>
        <figure className="ly" aria-label={block.treeTitle || undefined}>
          {block.treeTitle && <figcaption>{block.treeTitle}</figcaption>}
          <ol className="ly-floors">
            {levels.map((l, i) => {
              const nodes = (l.nodes || '').split('\n').map((x) => x.trim()).filter(Boolean)
              return (
                <li key={l.id || i} className="ly-floor" style={{ ['--w' as string]: `${100 - (i * 34) / Math.max(n - 1, 1)}%`, ['--i' as string]: i }}>
                  <div className="ly-role"><b>{l.role}</b>{l.note && <small>{l.note}</small>}</div>
                  <ul className="ly-nodes">
                    {nodes.map((x, j) => {
                      const agent = x.startsWith('کورو:')
                      const name = agent ? x.slice(5).trim() : x
                      const fit = agent ? roleAvatar(name) : null
                      return (
                        <li key={j} className={agent ? 'is-agent' : ''} style={fit ? { ['--bot' as string]: fit.tint } : undefined}>
                          {fit ? <img src={fit.src} alt="" width={30} height={30} /> : ph[name] ? <img src={ph[name]} alt="" width={30} height={30} /> : <i aria-hidden="true">{name.slice(0, 1)}</i>}
                          <span>{name}</span>
                        </li>
                      )
                    })}
                  </ul>
                </li>
              )
            })}
          </ol>
        </figure>
        <div className="ly-cycle">
          {block.flowTitle && <h3>{block.flowTitle}</h3>}
          <ol className="ly-steps" style={{ ['--n' as string]: steps.length, ['--s' as string]: step }}>
            {steps.map((s, i) => (
              <li key={s.id || i} className={i === step ? 'is-on' : i < step ? 'is-past' : ''}>
                <button type="button" onClick={() => setStep(i)} aria-current={i === step ? 'step' : undefined}>
                  <span className="fl-n" aria-hidden="true">{(i + 1).toLocaleString('fa-IR')}</span>
                  <b>{s.title}</b>
                </button>
              </li>
            ))}
          </ol>
          {steps[step]?.text && <p className="ly-detail" key={step}>{steps[step].text}</p>}
        </div>
      </div>
    </section>
  )
}

/**
 * Enterprise structure as collaboration: each unit is a card with its colleague and its teammate; one piece of work
 * travels from unit to unit (step i lands on unit i), the baton lights the unit holding it, and a strip below holds
 * the teammates every unit shares. Auto-advances, pauses on hover/focus, steps are clickable.
 */
function OrgUnits({ block }: { block: Record<string, any> }) {
  const lb = useT()
  const ph = photoMap(block.people)
  const all: Level[] = block.levels || []
  const split = (l: Level) => (l.nodes || '').split('\n').map((x) => x.trim()).filter(Boolean)
  const shared = all.filter((l) => split(l).every((x) => x.startsWith('کورو:')))
  const units = all.filter((l) => !shared.includes(l))
  const steps: { id?: string; title: string; text?: string }[] = block.steps || []
  const [cur, setCur] = useState(0)
  const [hold, setHold] = useState(false)
  useEffect(() => {
    if (hold || reduced() || steps.length < 2) return
    const t = setTimeout(() => setCur((c) => (c + 1) % steps.length), 3600)
    return () => clearTimeout(t)
  }, [cur, hold, steps.length])

  const who = (x: string, size: number) => {
    const agent = x.startsWith('کورو:')
    const name = agent ? x.slice(5).trim() : x
    const fit = agent ? roleAvatar(name) : null
    return { agent, name, fit, img: fit ? fit.src : ph[name], size }
  }
  const unitTint = (l: Level) => roleAvatar((split(l).find((x) => x.startsWith('کورو:')) || '').slice(5))?.tint

  return (
    <section className="sec s-flow is-units" id={block.anchor || undefined}>
      <div className="wrap" onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
        <div className="sqa-head">
          {block.heading && <h2>{block.heading}</h2>}
          {block.text && <p>{block.text}</p>}
        </div>

        <ol className="un-row" aria-label={block.treeTitle || undefined}>
          {units.map((l, i) => {
            const tint = unitTint(l)
            const st = !steps.length ? '' : i === cur ? ' is-on' : i < cur ? ' is-past' : ''
            return (
              <li key={l.id || i} className={`un-card${st}`} style={tint ? { ['--bot' as string]: tint } : undefined}>
                <div className="un-faces">
                  {split(l).map((x, j) => {
                    const w = who(x, 48)
                    return w.img ? <img key={j} className={w.agent ? 'is-agent' : ''} src={w.img} alt="" width={48} height={48} /> : <i key={j} aria-hidden="true">{w.name.slice(0, 1)}</i>
                  })}
                </div>
                <b>{l.role}</b>
                {/* note «what the teammate does|what the colleague keeps»: the split of the work, each with its face */}
                {(l.note || '').includes('|') ? (
                  <dl className="un-split">
                    {split(l).map((x, j) => {
                      const w = who(x, 24)
                      const part = (l.note || '').split('|')[w.agent ? 0 : 1]?.trim()
                      return part ? (
                        <div key={j} className={w.agent ? 'is-agent' : ''}>
                          <dt>{w.agent ? lb('teams.mateOf', { role: w.name }) : w.name}</dt>
                          <dd>{part}</dd>
                        </div>
                      ) : null
                    })}
                  </dl>
                ) : (
                  <><small>{split(l).map((x) => who(x, 0).name).join(' + ')}</small>{l.note && <p>{l.note}</p>}</>
                )}
                {steps.length > 0 && i < units.length - 1 && <span className="un-link" aria-hidden="true"><i /></span>}
              </li>
            )
          })}
        </ol>

        {steps.length > 0 && <div className="un-story">
          {block.flowTitle && <h3>{block.flowTitle}</h3>}
          <div className="un-steps" role="group" aria-label={block.flowTitle || undefined}>
            {steps.map((s, i) => {
              const tint = units[i] ? unitTint(units[i]) : undefined
              return (
                <button key={s.id || i} type="button" className={`un-step${i === cur ? ' is-on' : i < cur ? ' is-past' : ''}`} aria-pressed={i === cur}
                  style={tint ? { ['--bot' as string]: tint } : undefined} onClick={() => setCur(i)}>
                  <span className="fl-n" aria-hidden="true">{(i + 1).toLocaleString('fa-IR')}</span>{s.title}
                </button>
              )
            })}
          </div>
          {steps[cur]?.text && <p className="un-detail" key={cur} aria-live="polite" style={units[cur] && unitTint(units[cur]) ? { ['--bot' as string]: unitTint(units[cur]) } : undefined}>{steps[cur].text}</p>}
        </div>}

        {shared.map((l, i) => (
          <div key={l.id || i} className="un-shared">
            <span><b>{l.role}</b>{l.note && <small>{l.note}</small>}</span>
            <ul>
              {split(l).map((x, j) => {
                const w = who(x, 32)
                return (
                  <li key={j} style={w.fit ? { ['--bot' as string]: w.fit.tint } : undefined}>
                    {w.img && <img src={w.img} alt="" width={32} height={32} />}{w.name}
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
