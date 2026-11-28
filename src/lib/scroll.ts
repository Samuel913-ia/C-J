import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap'

let lenis: Lenis | null = null

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Starts Lenis smooth scrolling and keeps ScrollTrigger in sync. */
export function initSmoothScroll(): () => void {
  if (prefersReducedMotion()) return () => {}

  const instance = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95 })
  lenis = instance
  instance.on('scroll', ScrollTrigger.update)

  const tick = (time: number) => instance.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  return () => {
    gsap.ticker.remove(tick)
    instance.destroy()
    lenis = null
  }
}

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) {
    lenis.scrollTo(el, { duration: 1.4 })
  } else {
    el.scrollIntoView({ behavior: 'auto' })
  }
}

/** Pauses page scrolling while an overlay (menu, lightbox) is open. */
export function setScrollLocked(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop()
    else lenis.start()
  }
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}
