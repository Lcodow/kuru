'use client'
import { useT } from '../../lib/labels'
import '../../styles/sections/org.css'
import { useState } from 'react'
import { Stepper } from 'glisse'
import { roleAvatar } from '../../lib/roles'
import type { SectionProps } from '../../lib/data'

type Seat = 'on' | 'new' | 'leaving'
const MAX = 16

/**
 * Seats as people: every seat is a colleague who arrives with a Kuru teammate fitted to their job.
 * The stepper adds a colleague now; taking one away keeps them (faded) until renewal, so nobody loses access mid-period.
 */
export default function SeatPlanner({ block }: SectionProps) {
  const lb = useT()
  const roster = String(block.roster || '').split('\n').filter(Boolean).map((l) => l.split('|').map((x) => x.trim()))
  const start = Math.max(1, Math.min(Number(block.seats) || 8, MAX))
  const [seats, setSeats] = useState<Seat[]>(Array(start).fill('on'))
  const [note, setNote] = useState('')
  const facts = String(block.facts || '').split('\n').filter(Boolean).map((l) => l.split('|').map((x) => x.trim()))
  const active = seats.filter((s) => s !== 'leaving').length
  const fa = (n: number) => n.toLocaleString('fa-IR')

  const step = (v: number) => {
    if (v > active) {
      const i = seats.indexOf('leaving')
      setSeats(i >= 0 ? seats.map((s, j) => (j === i ? 'on' : s)) : [...seats, 'new'])
      setNote(block.addNote || '')
    } else if (v < active) {
      let i = -1
      for (let j = seats.length - 1; j >= 1; j--) if (seats[j] !== 'leaving') { i = j; break }
      if (i < 0) return
      setSeats(seats.map((s, j) => (j === i ? 'leaving' : s)))
      setNote(block.removeNote || '')
    }
  }

  return (
    <section className="sec s-seats is-roster" id={block.anchor || undefined}>
      <div className="wrap">
        <div className="seats-copy sl-copy">
          {block.heading && <h2>{block.heading}</h2>}
          {block.text && <p>{block.text}</p>}
        </div>

        <div className="sr-card">
          <div className="sr-top">
            <div className="sl-count"><b>{fa(active)}</b><small>{lb('teams.activeSeats')}</small></div>
            <Stepper size="lg" aria-label={lb('teams.activeSeats')} value={active} min={1} max={MAX} onValueChange={step} />
          </div>

          <ul className="sr-grid">
            {seats.map((s, i) => {
              const [name, role] = roster[i] || [lb('teams.newMate'), '']
              const fit = roleAvatar(role || '')
              return (
                <li key={i} className={`sr-seat is-${s}`} style={fit ? { ['--bot' as string]: fit.tint } : undefined}>
                  <span className="sr-pair" aria-hidden="true">
                    <i className="sr-face">{name.slice(0, 1)}</i>
                    {fit && <img className="sr-mate" src={fit.src} alt="" width={30} height={30} />}
                  </span>
                  <b>{name}</b>
                  <small>{s === 'leaving' ? lb('teams.seatLeaving') : role ? lb('teams.mateArrives', { role }) : s === 'new' ? lb('teams.seatNew') : lb('teams.seatOn')}</small>
                </li>
              )
            })}
          </ul>
          <p className="seats-note" role="status">{note}</p>
        </div>

        <dl className="sl-facts">{facts.map(([t, x], i) => <div key={i}><dt>{t}</dt><dd>{x}</dd></div>)}</dl>
      </div>
    </section>
  )
}
