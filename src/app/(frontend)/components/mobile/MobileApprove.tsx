'use client'
import { useEffect, useRef, useState } from 'react'
import { useT } from '../../lib/labels'
import type { SectionProps } from '../../lib/data'
import PhoneStage, { Lead } from './Phone'

const buzz = (p: number | number[]) => { try { navigator.vibrate?.(p) } catch { /* not supported */ } }

/**
 * «تأیید از گوشی»: the teammate's request drops in as one big notification; the visitor approves it
 * the way a phone unlocks, by sliding (a range input: works with a thumb, a keyboard and a screen
 * reader). The reply lands under it, with a short vibration on Android.
 */
export default function MobileApprove({ block, ctx }: SectionProps) {
  const lb = useT()
  const b = ctx.bots.find((x) => x.name === block.agent) || ctx.bots[0]
  const [state, setState] = useState<'idle' | 'in' | 'done'>('idle')
  const [v, setV] = useState(0)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setState((s) => (s === 'idle' ? 'in' : s)) }, { threshold: 0.5 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  useEffect(() => { if (state === 'in') buzz([12, 60, 12]) }, [state])

  const slide = (n: number) => {
    setV(n)
    if (n >= 96) { buzz(30); setState('done') }
  }
  const release = () => { if (state === 'in') setV(0) }

  const screen = (
    <div className={`mapp-scene is-${state}`} ref={root} style={b ? { ['--bot' as string]: b.tint } : undefined}>
      {state !== 'idle' && (
        <div className="mapp-n" role="status" aria-live="polite">
          <span className="mapp-n-top">
            {b?.avatar && <img loading="lazy" decoding="async" src={b.avatar} alt="" width={36} height={36} />}
            <span><b>{block.agent}</b><small>{state === 'done' ? lb('common.done') : block.title}</small></span>
            <em>{lb('mobile.now')}</em>
          </span>
          <p>{state === 'done' ? block.done : block.body}</p>
          {state === 'in' && (
            <label className="mapp-slide" style={{ ['--v' as string]: `${v}%` }}>
              <span className="mapp-slide-tx">{block.approve}</span>
              <input type="range" min={0} max={100} value={v} aria-label={block.approve}
                onChange={(e) => slide(+e.target.value)} onPointerUp={release} onTouchEnd={release} onKeyUp={(e) => { if (e.key === 'Enter') slide(100) }} />
            </label>
          )}
        </div>
      )}
    </div>
  )
  return (
    <PhoneStage bare className="mapp" screen={screen} glass={<>
      <h2>{block.heading}</h2>
      <Lead text={block.text} />
      {state === 'done' && (
        <button type="button" className="mph-link" onClick={() => { setV(0); setState('idle'); requestAnimationFrame(() => setState('in')) }}>{block.replay}</button>
      )}
    </>} />
  )
}
