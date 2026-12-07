'use client'
import { useEffect, useRef, useState } from 'react'
import { src } from '../../lib/media'
import type { SectionProps } from '../../lib/data'
import PhoneStage, { Lead } from './Phone'

type Prov = { id: string | number; name: string; logo: string; mono: boolean }
const ROW = 56
const buzz = () => { try { navigator.vibrate?.(4) } catch { /* not supported */ } }

/**
 * «همه‌ی مدل‌ها، یک جا» on a phone: an iOS picker wheel of the models (Payload → ارائه‌دهندگان هوش
 * مصنوعی), scrolled with the thumb. The teammate's avatar above it takes whatever lands in the middle.
 */
export default function MobileModels({ block, ctx }: SectionProps) {
  const bot = ctx.bots[0]
  const provs: Prov[] = (ctx.ai || []).map((d) => {
    const r = d as unknown as { id: string | number; name: string; logo?: unknown; mono?: boolean | null }
    return { id: r.id, name: r.name, logo: src(r.logo), mono: Boolean(r.mono) }
  })
  const [at, setAt] = useState(0)
  const wheel = useRef<HTMLUListElement>(null)
  const cols = (Array.isArray(block.columns) ? block.columns : []) as { id?: string; text?: string }[]

  useEffect(() => {
    const el = wheel.current
    if (!el) return
    let last = 0
    const on = () => {
      const k = Math.max(0, Math.min(provs.length - 1, Math.round(el.scrollTop / ROW)))
      if (k !== last) { last = k; setAt(k); buzz() }
    }
    el.addEventListener('scroll', on, { passive: true })
    return () => el.removeEventListener('scroll', on)
  }, [provs.length])
  const go = (k: number) => wheel.current?.scrollTo({ top: k * ROW, behavior: 'smooth' })

  const cur = provs[at]
  const screen = (
    <div className="mwh">
      <div className="mwh-who" style={bot ? { ['--bot' as string]: bot.tint } : undefined}>
        {bot?.avatar && <img loading="lazy" decoding="async" src={bot.avatar} alt="" width={64} height={64} />}
        <span><b>{bot?.name}</b><small aria-live="polite">{cur?.name}</small></span>
      </div>
      <div className="mwh-box">
        <span className="mwh-lens" aria-hidden="true" />
        <ul className="mwh-list" ref={wheel} role="listbox" aria-label="مدل هوش مصنوعی" tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'ArrowDown') { e.preventDefault(); go(Math.min(provs.length - 1, at + 1)) } if (e.key === 'ArrowUp') { e.preventDefault(); go(Math.max(0, at - 1)) } }}>
          {provs.map((p, k) => (
            <li key={p.id} role="option" aria-selected={k === at} className={k === at ? 'is-on' : ''} style={{ ['--d' as string]: Math.min(3, Math.abs(k - at)) }} onClick={() => go(k)}>
              <span className="mmod-ic">{p.logo ? <img loading="lazy" decoding="async" src={p.logo} alt="" className={p.mono ? 'is-mono' : undefined} width={22} height={22} /> : p.name[0]}</span>
              {p.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
  return (
    <PhoneStage bare id="models" className="mmods" screen={screen} glass={<>
      <h2>{String(block.mobileHeading || block.heading || '')}</h2>
      <Lead text={block.mobileText || cols[0]?.text} />
    </>} />
  )
}
