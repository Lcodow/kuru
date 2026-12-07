'use client'
import { useEffect, useRef, useState } from 'react'
import { reduced } from '../../lib/gsap'

/** Steps 0..n-1 every `ms` while the element is on screen; frozen on the last step for reduced motion. */
export function useLoop<T extends HTMLElement>(n: number, ms: number) {
  const ref = useRef<T>(null)
  const [step, setStep] = useState(0)
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (reduced()) { setStep(n - 1); return }
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: '80px' })
    io.observe(el)
    return () => io.disconnect()
  }, [n])
  useEffect(() => {
    if (!on) return
    const t = setInterval(() => setStep((s) => (s + 1) % n), ms)
    return () => clearInterval(t)
  }, [on, n, ms])
  return { ref, step, on }
}
