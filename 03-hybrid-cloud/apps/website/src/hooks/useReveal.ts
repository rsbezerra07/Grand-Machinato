import { useLayoutEffect, type RefObject } from 'react'
import { gsap, motion, ScrollTrigger } from '../animation/gsap'
import { useReducedMotion } from './useMedia'

export function useReveal<T extends HTMLElement>(scope: RefObject<T | null>) {
  const reduced = useReducedMotion()
  useLayoutEffect(() => {
    if (reduced || !scope.current) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
        gsap.fromTo(element, { y: 24, opacity: 0 }, {
          y: 0, opacity: 1, duration: motion.duration, ease: motion.ease,
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        })
      })
    }, scope)
    return () => { ctx.revert(); ScrollTrigger.getAll().forEach((trigger) => trigger.kill()) }
  }, [reduced, scope])
}
