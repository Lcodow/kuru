'use client'
import { useT } from '../lib/labels'
import { useEffect, useRef, useState } from 'react'

// The teammate's own computer: a mini desktop with a cursor that works through rows.
// "Take over" gives the cursor to the visitor (it follows the mouse); "Give back" returns it.
const ROWS = [0, 1, 2, 3, 4]
const PATH: [number, number][] = [[62, 30], [58, 46], [72, 58], [50, 70], [66, 82], [80, 22]]

export default function ComputerCard({ text, avatar, finished, onDone, compact = false }: {
  text?: string; avatar: string; finished?: boolean; onDone?: () => void; compact?: boolean
}) {
  const lb = useT()
  const [step, setStep] = useState(0)
  const [control, setControl] = useState(false)
  const [mine, setMine] = useState<[number, number]>([50, 50])
  const [filled, setFilled] = useState(0)
  const screen = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (control || finished) return
    const t = setInterval(() => {
      setStep((s) => (s + 1) % PATH.length)
      setFilled((f) => (f >= ROWS.length ? 0 : f + 1))
    }, 1300)
    return () => clearInterval(t)
  }, [control, finished])

  const move = (e: React.PointerEvent) => {
    if (!control || !screen.current) return
    const r = screen.current.getBoundingClientRect()
    setMine([((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100])
  }

  const pos = control ? mine : PATH[step]
  const status = finished ? lb('app.finished') : control ? lb('app.inControl') : lb('app.working')

  return (
    <div className={`comp ${compact ? 'is-compact' : ''}`}>
      <div className="comp-head">
        <b>{lb('app.computer')}</b>
        <span className={`pill ${control ? 'is-you' : ''} ${finished ? 'is-done' : ''}`}>
          {!finished && <i className="spin" aria-hidden="true" />}{status}
        </span>
      </div>
      {text && <p>{text}</p>}
      <div className={`screen ${control ? 'is-control' : ''}`} ref={screen} onPointerMove={move}
        onClick={() => control && setFilled((f) => Math.min(ROWS.length, f + 1))} role="img" aria-label="صفحه‌ی کامپیوتر هم‌تیمی">
        <div className="win">
          <div className="win-bar"><i /><i /><i /><span /></div>
          <div className="win-body">
            <div className="win-side"><span /><span /><span /><span /></div>
            <div className="win-main">
              <div className="win-title"><span /><em /></div>
              {ROWS.map((r) => <div key={r} className={`row ${r < filled ? 'is-filled' : ''}`}><i /><span style={{ width: `${88 - r * 9}%` }} /></div>)}
            </div>
          </div>
        </div>
        <div className="cursor" style={{ left: `${pos[0]}%`, top: `${pos[1]}%`, transition: control ? 'none' : undefined }}>
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2l16 9-7 2-3 7z" fill={control ? '#fff' : 'var(--bot, var(--accent))'} stroke="#0a0a0a" strokeWidth="1.5" strokeLinejoin="round" /></svg>
          {!control && <img src={avatar} alt="" />}
        </div>
      </div>
      {!finished && (
        <div className="act">
          {control
            ? <button className="chip chip-white" onClick={() => setControl(false)}>{lb('app.giveBack')}</button>
            : <button className="chip chip-white" onClick={() => setControl(true)}>{lb('app.takeControl')}</button>}
          {onDone && <button className="chip" onClick={() => { setControl(false); setFilled(ROWS.length); onDone() }}>{lb('app.finished')}</button>}
        </div>
      )}
    </div>
  )
}
