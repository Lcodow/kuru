'use client'
import { useEffect, useState, type ReactNode } from 'react'
import StatusBar from '../jobs/StatusBar'

const fa = (s: string) => s.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[+d])

/** The visitor's own time, in Persian digits, for the phone's status bar and lock screen. */
export function useClock(every = 15000) {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => { setNow(new Date()); const t = setInterval(() => setNow(new Date()), every); return () => clearInterval(t) }, [every])
  return now
}
export const hhmm = (d: Date | null) => (d ? fa(`${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`) : '')

/**
 * A mobile section in the hero's language: the cherry iPhone (same asset as the hero and the jobs
 * section, 1470/3000, never stretched) with its screen, and a liquid-glass panel over its lower third
 * carrying the section's heading, text and action.
 */
export default function PhoneStage({ id, screen, glass, status = true, wall, label, className = '', bare = false }: {
  id?: string; screen: ReactNode; glass: ReactNode; status?: boolean; wall?: boolean; label?: string; className?: string
  /** no iPhone (it is the hero's alone): Apple-style, the copy first and start-aligned, then the scene in one compact tile */
  bare?: boolean
}) {
  const now = useClock()
  return (
    <section className={`mph-sec ${bare ? 'is-bare' : ''} ${className}`} id={id}>
      {!bare && <div className="mph-aura" aria-hidden="true"><i /><i /></div>}
      {bare && <div className="mph-copy">{glass}</div>}
      {bare ? <div className="mph-bare">{screen}</div> : <div className="mph" role={label ? 'img' : undefined} aria-label={label}>
        <span className="mph-frame" aria-hidden="true" />
        <div className={`mph-screen ${wall ? 'is-wall' : ''}`}>
          {status && <StatusBar time={hhmm(now)} />}
          {screen}
          <span className="mph-home" aria-hidden="true" />
        </div>
      </div>}
      {!bare && <div className="mph-glass">{glass}</div>}
    </section>
  )
}

/** Apple-style lead: `**a bold lead.** the rest` → the lead in full ink, the rest grey. Plain text stays plain. */
export function Lead({ text, className }: { text?: string; className?: string }) {
  if (!text) return null
  const parts = String(text).split(/\*\*(.+?)\*\*/g)
  return <p className={className}>{parts.map((p, i) => (i % 2 ? <b key={i}>{p}</b> : p))}</p>
}
