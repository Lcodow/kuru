'use client'
import { useEffect, useState } from 'react'
import DeviceButton from '../download/DeviceButton'
import { MENU_EVENT } from './MobileHeader'

/**
 * Thumb-zone action bar. Hidden while the hero (whose button it repeats) is on screen; afterwards
 * it floats at the bottom with the visit's agent, the download button and the menu.
 */
export default function Dock({ label, href, watch }: { label: string; href: string; watch: string }) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const el = document.getElementById(watch)
    if (!el) return
    // also step aside while the install section's own buttons are on screen: same action, no double
    let past = false, near = false
    const sync = () => setShow(past && !near)
    const io = new IntersectionObserver(([e]) => { past = !e.isIntersecting; sync() }, { rootMargin: '0px 0px -40% 0px' })
    io.observe(el)
    const seen = new Set<Element>()
    const io2 = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target))); near = seen.size > 0; sync() })
    document.querySelectorAll('.mev-cta, .mpr-cta').forEach((n) => io2.observe(n))
    return () => { io.disconnect(); io2.disconnect() }
  }, [watch])
  return (
    <div className={`dock ${show ? 'is-on' : ''}`} inert={!show}>
      <span className="dock-av" aria-hidden="true" />
      <DeviceButton label={label} href={href} className="btn btn-white dock-cta" />
      <button type="button" className="dock-menu" aria-label="منو" onClick={() => window.dispatchEvent(new Event(MENU_EVENT))}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M5 9h14M5 15h14" /></svg>
      </button>
    </div>
  )
}
