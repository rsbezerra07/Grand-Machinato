import { cn } from '../../lib/cn'

export function SectionHeading({ eyebrow, title, text, align = 'left' }: { eyebrow?: string; title: string; text?: string; align?: 'left' | 'center' }) {
  return <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center')} data-reveal>
    {eyebrow && <p className="eyebrow">{eyebrow}</p>}
    <h2 className="mt-4 text-balance font-display text-3xl font-semibold tracking-tight text-warm sm:text-4xl lg:text-5xl">{title}</h2>
    {text && <p className="mt-5 text-pretty text-base leading-7 text-muted sm:text-lg">{text}</p>}
  </div>
}
