'use client'
import { useEffect, useRef, useState } from 'react'
import { reduced } from '../../lib/gsap'

const fa = (n: number) => String(n).padStart(2, '0').replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[+d])

/** 6. The teammate calls you: ringing -> answered (timer + typed transcript) or declined. */
export default function CallCard({ lines, avatar }: { lines: string[]; avatar: string }) {
  const [name, sub, yes, no, hang, declined, again, ...talk] = lines
  const script = talk.map((l) => ({ me: l.startsWith('تو:'), text: l.replace(/^(او|تو):\s*/, '') }))
  const [mode, setMode] = useState<'ring' | 'talk' | 'no' | 'end'>('ring')
  const [sec, setSec] = useState(0)
  const [shown, setShown] = useState<{ i: number; n: number }>({ i: 0, n: 0 })
  const focusRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (mode !== 'talk') return
    const t = setInterval(() => setSec((s) => s + 1), 1000)
    return () => clearInterval(t)
  }, [mode])

  useEffect(() => {
    if (mode !== 'talk') return
    if (reduced()) { setShown({ i: script.length, n: 0 }); return }
    const cur = script[shown.i]
    if (!cur) return
    const done = shown.n >= cur.text.length
    const t = setTimeout(() => setShown(done ? { i: shown.i + 1, n: 0 } : { i: shown.i, n: shown.n + 2 }), done ? 700 : 45)
    return () => clearTimeout(t)
  }, [mode, shown, script])

  const touched = useRef(false)
  useEffect(() => { if (touched.current) focusRef.current?.focus({ preventScroll: true }) }, [mode])

  const answer = () => { touched.current = true; setSec(0); setShown({ i: 0, n: 0 }); setMode('talk') }
  const restart = () => { touched.current = true; setMode('ring') }

  return (
    <div className={`mb-call is-${mode}`} aria-live="polite">
      <div className="mb-call-av">
        {mode === 'ring' && <><span className="mb-ring" /><span className="mb-ring" /><span className="mb-ring" /></>}
        {avatar && <img loading="lazy" decoding="async" src={avatar} alt="" width={72} height={72} />}
      </div>
      <b className="mb-call-name">{name}</b>
      {mode === 'ring' && (
        <>
          <p className="mb-call-sub">{sub}</p>
          <div className="mb-call-btns">
            <button className="mb-cb is-no" onClick={() => { touched.current = true; setMode('no') }}><Phone down />{no}</button>
            <button ref={focusRef} className="mb-cb is-yes" onClick={answer}><Phone />{yes}</button>
          </div>
        </>
      )}
      {mode === 'talk' && (
        <>
          <span className="mb-timer">{fa(Math.floor(sec / 60))}:{fa(sec % 60)}</span>
          <div className="mb-trans">
            {script.slice(0, shown.i + 1).map((l, i) => (
              <p key={i} className={l.me ? 'is-me' : ''}>{i < shown.i ? l.text : l.text.slice(0, shown.n)}</p>
            ))}
          </div>
          <button ref={focusRef} className="mb-cb is-no" onClick={() => { touched.current = true; setMode('end') }}><Phone down />{hang}</button>
        </>
      )}
      {(mode === 'no' || mode === 'end') && (
        <>
          <p className="mb-call-sub">{mode === 'no' ? declined : script[script.length - 1]?.text}</p>
          <button ref={focusRef} className="chip chip-white mb-again" onClick={restart}>{again}</button>
        </>
      )}
    </div>
  )
}

const Phone = ({ down }: { down?: boolean }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style={down ? { transform: 'rotate(135deg)' } : undefined}>
    <path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 013 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" />
  </svg>
)
