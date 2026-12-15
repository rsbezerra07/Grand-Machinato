import { ButtonLink } from '../ui/ButtonLink'

export function ContactCTA({ title = 'Build the next layer with intention.', text = 'Connect strategy, engineering, and operations around one clear modernization path.' }: { title?: string; text?: string }) {
  return <section className="section-pad"><div className="site-container"><div className="relative overflow-hidden border border-copper/30 bg-gradient-to-br from-carbon to-graphite p-8 shadow-copper sm:p-12 lg:p-16" data-reveal><div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-copper/10 blur-3xl"/><p className="eyebrow">Start a conversation</p><div className="relative mt-4 grid items-end gap-8 lg:grid-cols-[1fr_auto]"><div><h2 className="max-w-3xl font-display text-3xl font-semibold text-warm sm:text-5xl">{title}</h2><p className="mt-4 max-w-2xl text-muted">{text}</p></div><ButtonLink to="/contact">Talk to an expert</ButtonLink></div></div></div></section>
}
