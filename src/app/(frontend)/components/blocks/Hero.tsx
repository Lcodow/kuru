'use client'
import { useRef } from 'react'
import '../../styles/sections/hero.css'
import { gsap, useGSAP, reduced } from '../../lib/gsap'
import AppMock from '../AppMock'
import DeviceButton from '../download/DeviceButton'
import type { SectionProps } from '../../lib/data'

/**
 * Hero: «بسپارش به [agent] کورو».
 * The inline character is this visit's agent (html[data-agent] → --agent-avatar, set in layout.tsx),
 * so the headline, the primary colour and section 2 always match.
 */
export default function Hero({ block, ctx }: SectionProps) {
  const bots = ctx.bots.filter((b) => b.inHero)
  const root = useRef<HTMLElement>(null)
  const av = useRef<HTMLSpanElement>(null)

  useGSAP(() => {
    if (reduced()) return
    const tl = gsap.timeline({ defaults: { ease: 'expo.out', duration: 1 } })
    tl.from('.hero-h1 > *', { y: 28, opacity: 0, stagger: 0.08 })
      .from(av.current, { scale: 0, rotate: -40, duration: 1.1, ease: 'back.out(2)' }, '<0.15')
      .from('.hero-lead, .hero-ctas, .hero-note', { y: 18, opacity: 0, stagger: 0.08 }, '<0.2')
      .from('.app', { y: 60, opacity: 0, duration: 1.3 }, '<0.15')

    // the agent in the headline looks toward the pointer
    const x = gsap.quickTo(av.current, 'x', { duration: 0.6, ease: 'power3' })
    const y = gsap.quickTo(av.current, 'y', { duration: 0.6, ease: 'power3' })
    const r = gsap.quickTo(av.current, 'rotate', { duration: 0.6, ease: 'power3' })
    const move = (e: PointerEvent) => {
      const b = av.current!.getBoundingClientRect()
      x(((e.clientX - (b.left + b.width / 2)) / innerWidth) * 12)
      y(((e.clientY - (b.top + b.height / 2)) / innerHeight) * 9)
      r(((e.clientX - (b.left + b.width / 2)) / innerWidth) * 10)
    }
    addEventListener('pointermove', move)
    return () => removeEventListener('pointermove', move)
  }, { scope: root })

  const hop = () => {
    if (reduced() || !av.current) return
    gsap.timeline()
      .to(av.current, { y: -18, scale: 1.08, duration: 0.22, ease: 'power2.out' })
      .to(av.current, { y: 0, scale: 1, duration: 0.5, ease: 'bounce.out' })
  }

  return (
    <section className="hero" ref={root}>
      <div className="hero-copy">
        <h1 className="hero-h1">
          <span>{block.before}</span>
          <span ref={av} className="hero-av" aria-hidden="true" onPointerEnter={hop} />
          <span className="hero-name">{block.brand}</span>
        </h1>
        {block.text && <p className="hero-lead">{block.text}</p>}
        <div className="hero-ctas">
          {block.primary?.label && <DeviceButton label={block.primary.label} href={block.primary.href || 'https://app.kuru-bot.com'} />}
          {block.secondary?.label && <a className="btn btn-dark btn-lg" href={block.secondary.href || '#pricing'}>{block.secondary.label}</a>}
        </div>
        {block.note && <p className="hero-note">{block.note}</p>}
      </div>
      <AppMock bots={bots} />
    </section>
  )
}
