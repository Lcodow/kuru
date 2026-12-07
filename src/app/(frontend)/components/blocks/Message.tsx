'use client'
import '../../styles/sections/message.css'
import { useRef, useState } from 'react'
import { gsap, useGSAP, reduced } from '../../lib/gsap'
import { src } from '../../lib/media'
import type { SectionProps } from '../../lib/data'

export default function Message({ block }: SectionProps) {
  const root = useRef<HTMLElement>(null)
  const fig = useRef<HTMLButtonElement>(null)
  const img = useRef<HTMLSpanElement>(null)
  const bub = useRef<HTMLSpanElement>(null)
  const [said, setSaid] = useState(0)
  const figure = src(block.figure)

  const { contextSafe } = useGSAP(() => {
    if (reduced() || !fig.current) return
    const x = gsap.quickTo(fig.current, 'x', { duration: 0.8, ease: 'power3' })
    const y = gsap.quickTo(fig.current, 'y', { duration: 0.8, ease: 'power3' })
    const r = gsap.quickTo(fig.current, 'rotate', { duration: 0.8, ease: 'power3' })
    const move = (e: PointerEvent) => {
      const b = fig.current!.getBoundingClientRect()
      if (b.bottom < 0 || b.top > innerHeight) return
      const dx = Math.max(-1, Math.min(1, (e.clientX - (b.left + b.width / 2)) / (innerWidth / 2)))
      const dy = Math.max(-1, Math.min(1, (e.clientY - (b.top + b.height / 2)) / innerHeight))
      x(dx * 18); y(dy * 10); r(dx * 6)
    }
    addEventListener('pointermove', move)
    return () => removeEventListener('pointermove', move)
  }, { scope: root })

  const hover = contextSafe(() => {
    if (reduced()) return
    gsap.fromTo(img.current, { scaleY: 1 }, { scaleY: 0.96, duration: 0.14, yoyo: true, repeat: 1, ease: 'sine.inOut', transformOrigin: '50% 100%' })
  })

  const hop = contextSafe(() => {
    setSaid((n) => n + 1)
    if (reduced()) { gsap.set(bub.current, { autoAlpha: 1 }); gsap.to(bub.current, { autoAlpha: 0, delay: 2 }); return }
    gsap.timeline()
      .to(img.current, { scaleY: 0.9, scaleX: 1.04, duration: 0.12, ease: 'power2.in', transformOrigin: '50% 100%' })
      .to(img.current, { y: -40, scaleY: 1.05, scaleX: 0.97, duration: 0.3, ease: 'power2.out' })
      .to(img.current, { y: 0, scaleY: 1, scaleX: 1, duration: 0.5, ease: 'bounce.out' })
    gsap.killTweensOf(bub.current)
    gsap.timeline()
      .fromTo(bub.current, { autoAlpha: 0, scale: 0.4, y: 10 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.5, ease: 'back.out(2.5)' })
      .to(bub.current, { autoAlpha: 0, y: -8, duration: 0.3, delay: 1.6 })
  })

  return (
    <section className="sec s-message" ref={root}>
      <div className="wrap">
        <div className="msg-card">
          <span className="msg-glow" aria-hidden="true" />
          <span className="msg-fade" aria-hidden="true" />
          <span className="msg-stitch is-top" aria-hidden="true" />
          <span className="msg-stitch is-bottom" aria-hidden="true" />
          <span className="msg-edge" aria-hidden="true" />
          <div className="msg-copy">
            {block.heading && <h2 className="msg-h">{block.heading}</h2>}
            {block.text && <p className="msg-p">{block.text}</p>}
          </div>
          {(
            <div className="msg-fig-wrap">
              <button ref={fig} type="button" className="msg-fig" onPointerEnter={hover} onClick={hop}
                aria-label={block.bubble ? `${block.figureAlt || ''} ${block.bubble}`.trim() : block.figureAlt || ''}>
                {block.bubble && <span ref={bub} className="msg-bubble" aria-live="polite">{said ? block.bubble : ''}</span>}
                <span ref={img} className="msg-art" style={figure ? ({ ['--fallback-figure' as string]: `url("${figure}")` }) : undefined} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
