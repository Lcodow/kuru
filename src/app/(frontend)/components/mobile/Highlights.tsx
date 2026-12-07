'use client'
import { useEffect, useRef, useState, Children, isValidElement, type ReactNode } from 'react'
import { useT } from '../../lib/labels'
import { Lead } from './Phone'
import { ScrollTrigger, reduced } from '../../lib/gsap'

/**
 * Phone: several sections as the tiles of one swipeable gallery (Apple's "highlights" pattern):
 * one tile per screen width, the next one peeking, dots and paddles under it. Each tile keeps its own
 * heading and its own live scene, so nothing is lost; the page just gets shorter.
 */
const DWELL = 6000

export default function Highlights({ children, heading, intro, id, className = '' }: { children: ReactNode; heading?: string; intro?: string; id?: string; className?: string }) {
  const lb = useT()
  const track = useRef<HTMLDivElement>(null)
  const [at, setAt] = useState(0)
  const [playing, setPlaying] = useState(false)
  const seen = useRef(false)
  // a child may bring several slides of its own (the features cards): count what is really in the track
  const [n, setN] = useState(Children.count(children))
  useEffect(() => { if (track.current) setN(track.current.children.length) }, [children])

  useEffect(() => {
    const el = track.current
    if (!el) return
    const on = () => {
      const tile = el.firstElementChild as HTMLElement | null
      if (tile) setAt(Math.min(n - 1, Math.round(Math.abs(el.scrollLeft) / (tile.offsetWidth + 12))))
    }
    el.addEventListener('scroll', on, { passive: true })
    return () => el.removeEventListener('scroll', on)
  }, [n])
  // the page's vertical scroll walks the cards sideways: the gallery pins once its last line is on
  // screen and lets go only after the last card, so every card is seen before pricing
  const sec = useRef<HTMLElement>(null)
  const pinned = useRef(false)
  useEffect(() => {
    const el = track.current, root = sec.current
    if (!el || !root || reduced() || n < 2) return
    pinned.current = true
    const max = () => el.scrollWidth - el.clientWidth
    const rtl = getComputedStyle(el).direction === 'rtl'
    const st = ScrollTrigger.create({
      trigger: root, pin: true, start: () => {
        // the section's content (heading to dots) sits dead centre between the header and the screen's foot
        const cs = getComputedStyle(root)
        const padTop = parseFloat(cs.paddingTop), padBot = parseFloat(cs.paddingBottom)
        const mh = parseFloat(getComputedStyle(document.querySelector('.m-site') || root).getPropertyValue('--mh')) || 60
        const contentH = root.offsetHeight - padTop - padBot
        const offset = padTop - mh - Math.max(0, (innerHeight - mh - contentH) / 2)
        return `top+=${Math.round(offset)} top`
      },
      end: () => `+=${max() * 1.1}`, invalidateOnRefresh: true,
      scrub: 0.4, snap: { snapTo: 1 / (n - 1), duration: { min: 0.15, max: 0.4 }, ease: 'power1.inOut' },
      onToggle: (self) => { el.style.scrollSnapType = self.isActive ? 'none' : ''; document.documentElement.classList.toggle('is-hl-pinned', self.isActive) },
      onUpdate: (self) => { el.scrollLeft = (rtl ? -1 : 1) * self.progress * max() },
    })
    return () => { st.kill(); pinned.current = false; el.style.scrollSnapType = '' }
  }, [n])

  // autoplay once the gallery is on screen (never under reduced motion); a touch on it stops it
  useEffect(() => {
    const el = track.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches || pinned.current) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !seen.current) { seen.current = true; setPlaying(true) } }, { threshold: 0.5 })
    io.observe(el)
    const stop = () => setPlaying(false)
    el.addEventListener('pointerdown', stop)
    return () => { io.disconnect(); el.removeEventListener('pointerdown', stop) }
  }, [])

  const go = (k: number) => {
    // while the scroll drives the cards, a dot jumps the page to that card's scroll position
    const all = ScrollTrigger.getAll().find((t) => t.trigger === sec.current)
    if (all && n > 1) { window.scrollTo({ top: all.start + (all.end - all.start) * (k / (n - 1)), behavior: 'smooth' }); return }
    const el = track.current
    const tile = el?.children[k] as HTMLElement | undefined
    if (el && tile) el.scrollTo({ left: tile.offsetLeft - el.offsetLeft - (el.clientWidth - tile.offsetWidth) / 2, behavior: 'smooth' })
  }

  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => go((at + 1) % n), DWELL)
    return () => clearTimeout(t)
  }, [playing, at, n])

  return (
    <section ref={sec} className={`mhl ${className}`} id={id} aria-roledescription="carousel" aria-label={heading || lb('mobile.highlights')}>
      <h2 className="mhl-h">{heading || lb('mobile.highlights')}</h2>
      {intro && <Lead className="mhl-intro" text={intro} />}
      <div className="mhl-track" ref={track}>
        {Children.map(children, (c, k) => (isValidElement(c) && (c.props as { tiles?: boolean }).tiles ? c : <div className="mhl-tile" role="group" aria-roledescription="slide" aria-label={`${k + 1}`}>{c}</div>))}
      </div>
      <div className="mhl-nav">
        <div className="mhl-dots" key={`${at}-${playing}`}>{Array.from({ length: n }, (_, k) => <button key={k} type="button" aria-label={`${k + 1}`} aria-current={k === at} className={k === at ? (playing ? 'is-on is-run' : 'is-on') : ''} style={{ ['--dwell' as string]: `${DWELL}ms` }} onClick={() => go(k)} />)}</div>
        <button type="button" className="mhl-play" aria-label={playing ? lb('mobile.pause') : lb('mobile.play')} onClick={() => setPlaying((p) => !p)}>
          {playing
            ? <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><rect x="2" y="1" width="3.5" height="12" rx="1" fill="currentColor" /><rect x="8.5" y="1" width="3.5" height="12" rx="1" fill="currentColor" /></svg>
            : <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5v11l9-5.5z" fill="currentColor" /></svg>}
        </button>
      </div>
    </section>
  )
}
