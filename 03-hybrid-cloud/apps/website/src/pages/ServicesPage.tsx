import { useRef } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { RouteMeta } from '../components/layout/RouteMeta'
import { PageHero } from '../components/sections/PageHero'
import { ContactCTA } from '../components/sections/ContactCTA'
import { SectionHeading } from '../components/ui/SectionHeading'
import { services } from '../data/content'
import { useReveal } from '../hooks/useReveal'

export default function ServicesPage(){
 const ref=useRef<HTMLElement>(null);useReveal(ref)
 return <article ref={ref}><RouteMeta title="Technology Services" path="/services" description="Cloud, infrastructure, data, AI, integration, automation, resilience, workplace, and technology advisory services."/>
 <PageHero eyebrow="Technology services" title="Engineer the foundation. Connect the operation." text="Grand Machinato brings architecture, implementation, and operating clarity to cloud, data, AI, automation, security, and the digital workplace." image="/images/cloud-infrastructure.webp" imageAlt="Layered metallic infrastructure in a dark, copper-lit technology environment"/>
 <section className="section-pad"><div className="site-container"><SectionHeading eyebrow="Capabilities" title="Six disciplines. One operating perspective." text="Every engagement connects the challenge, technical capability, technology choices, business value, and a practical next step."/>
 <nav aria-label="Service sections" className="mt-10 flex flex-wrap gap-2">{services.map(s=><a key={s.slug} href={`#${s.slug}`} className="border border-white/10 px-4 py-2 text-sm text-muted transition hover:border-copper hover:text-warm">{s.title}</a>)}</nav></div></section>
 {services.map((s,i)=>{const Icon=s.icon;return <section id={s.slug} key={s.slug} className={`scroll-mt-24 border-t border-white/10 section-pad ${i%2?'bg-carbon/30':''}`}><div className="site-container grid gap-10 lg:grid-cols-[.85fr_1.15fr]">
 <div data-reveal><div className="aspect-[4/3] overflow-hidden border border-white/10"><img src={s.image} alt="" loading="lazy" className="h-full w-full object-cover"/></div><div className="mt-6 flex items-center gap-3 text-copper"><Icon className="h-6 w-6"/><span className="text-xs font-semibold uppercase tracking-[.16em]">Service {String(i+1).padStart(2,'0')}</span></div><h2 className="mt-4 font-display text-3xl font-semibold text-warm sm:text-5xl">{s.title}</h2><p className="mt-5 text-lg leading-8 text-muted">{s.short}</p></div>
 <div className="space-y-8" data-reveal><Info title="The challenge" text={s.challenge}/><Info title="Our capability" text={s.capability}/><div><h3 className="detail-title">What it can include</h3><ul className="mt-4 grid gap-3 sm:grid-cols-2">{s.capabilities.map(x=><li key={x} className="flex gap-3 text-sm text-white/75"><Check className="mt-0.5 h-4 w-4 shrink-0 text-amber"/>{x}</li>)}</ul></div><div><h3 className="detail-title">Technology examples</h3><div className="mt-4 flex flex-wrap gap-2">{s.technologies.map(x=><span key={x} className="border border-white/10 bg-white/[.025] px-3 py-2 text-xs text-muted">{x}</span>)}</div></div><Info title="Business value" text={s.value}/><div className="grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2"><p className="text-sm text-muted">Related solution<strong className="mt-1 block text-warm">{s.relatedSolution}</strong></p><p className="text-sm text-muted">Related product<strong className="mt-1 block text-warm">{s.relatedProduct}</strong></p></div><Link to="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-warm">Discuss this capability <ArrowUpRight className="h-4 w-4"/></Link></div>
 </div></section>})}
 <ContactCTA title="Connect the services around your operating need."/></article>
}
function Info({title,text}:{title:string;text:string}){return <div><h3 className="detail-title">{title}</h3><p className="mt-3 leading-7 text-muted">{text}</p></div>}
