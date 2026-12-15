import { ButtonLink } from '../ui/ButtonLink'
import { Tag } from '../ui/Tag'

export function PageHero({ eyebrow, title, text, image, imageAlt, cta = true, children }: { eyebrow: string; title: string; text: string; image: string; imageAlt: string; cta?: boolean; children?: React.ReactNode }) {
  const small = image.replace('.webp', '-sm.webp')
  return <section className="relative flex min-h-[72svh] items-end overflow-hidden border-b border-white/10 pt-32">
    <picture className="absolute inset-0"><source media="(max-width: 768px)" srcSet={small}/><img src={image} alt={imageAlt} className="h-full w-full object-cover" fetchPriority="high" /></picture>
    <div className="absolute inset-0 bg-gradient-to-r from-machinato-black via-machinato-black/85 to-machinato-black/20" />
    <div className="absolute inset-0 bg-gradient-to-t from-machinato-black via-transparent to-black/35" />
    <div className="site-container relative z-10 pb-16 sm:pb-24">
      <div className="max-w-3xl"><Tag>{eyebrow}</Tag><h1 className="mt-6 text-balance font-display text-4xl font-semibold leading-[1.02] tracking-tight text-warm sm:text-6xl lg:text-7xl">{title}</h1><p className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-white/75">{text}</p>{children}{cta && <div className="mt-8 flex flex-wrap gap-3"><ButtonLink to="/contact">Talk to an expert</ButtonLink><ButtonLink to="/solutions" variant="secondary">Explore solutions</ButtonLink></div>}</div>
    </div>
  </section>
}
