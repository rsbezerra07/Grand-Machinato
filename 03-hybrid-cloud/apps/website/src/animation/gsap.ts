import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const motion = {
  duration: 0.8,
  ease: 'power3.out',
  stagger: 0.09,
}

export { gsap, ScrollTrigger }
