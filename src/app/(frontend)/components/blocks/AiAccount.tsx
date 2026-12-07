'use client'
import '../../styles/sections/aiAccount.css'
import { useRef } from 'react'
import { gsap, useGSAP, reduced } from '../../lib/gsap'
import { src } from '../../lib/media'
import type { SectionProps } from '../../lib/data'

type Prov = { id: string | number; name: string; logo: string; mono: boolean }

function Tile({ p }: { p: Prov }) {
  return (
    <li className="aa-item">
      <span className="aa-tile">
        {p.logo ? (
          <img src={p.logo} alt="" className={p.mono ? 'aa-mono' : undefined} width={26} height={26} />
        ) : (
          <span className="aa-letter" aria-hidden="true">{p.name.charAt(0)}</span>
        )}
      </span>
      <span className="aa-name latin">{p.name}</span>
    </li>
  )
}

export default function AiAccount({ block, ctx }: SectionProps) {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const provs: Prov[] = (ctx.ai || []).map((d) => {
    const r = d as unknown as { id: string | number; name: string; logo?: unknown; mono?: boolean | null }
    return { id: r.id, name: r.name, logo: src(r.logo), mono: Boolean(r.mono) }
  })
  const cols = (Array.isArray(block.columns) ? block.columns : []) as { id?: string; text?: string }[]

  useGSAP(() => {
    const el = track.current
    if (!el || reduced() || !provs.length) return
    // the track holds two identical sets; moving it by one set width loops seamlessly.
    // In RTL the row flows right-to-left, so it travels toward the right (+x).
    const set = el.firstElementChild as HTMLElement
    const tween = gsap.fromTo(
      el,
      { x: 0 },
      { x: () => set.offsetWidth, duration: () => set.offsetWidth / 60, ease: 'none', repeat: -1, invalidateOnRefresh: true },
    )
    const band = el.parentElement!
    const slow = () => gsap.to(tween, { timeScale: 0.25, duration: 0.6, overwrite: true })
    const fast = () => gsap.to(tween, { timeScale: 1, duration: 0.6, overwrite: true })
    band.addEventListener('pointerenter', slow)
    band.addEventListener('pointerleave', fast)
    // re-measure when the set's width changes (fonts/logos loading, resize) so the loop never jumps
    let w = set.offsetWidth
    const onResize = () => { if (set.offsetWidth !== w) { w = set.offsetWidth; const p = tween.progress(); tween.invalidate(); tween.progress(p) } }
    const ro = new ResizeObserver(onResize); ro.observe(set)
    return () => {
      band.removeEventListener('pointerenter', slow)
      band.removeEventListener('pointerleave', fast)
      ro.disconnect()
    }
  }, { scope: root, dependencies: [provs.length] })

  return (
    <section className="sec s-aiAccount" ref={root} aria-labelledby="aa-h">
      <div className="wrap">
        <h2 id="aa-h" className="aa-h">{String(block.heading || '')}</h2>
      </div>
      {provs.length > 0 && (
        <div className="aa-band">
          <p className="sr-only" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>
            {provs.map((p) => p.name).join('، ')}
          </p>
          <div className="aa-track" ref={track} aria-hidden="true">
            {[0, 1, 2, 3].map((k) => (
              <ul className="aa-set" key={k}>
                {provs.map((p) => <Tile key={`${k}-${p.id}`} p={p} />)}
              </ul>
            ))}
          </div>
        </div>
      )}
      {cols.length > 0 && (
        <div className="wrap">
          <div className="aa-cols">
            {cols.map((c, i) => <p key={c.id || i}>{c.text}</p>)}
          </div>
        </div>
      )}
    </section>
  )
}
