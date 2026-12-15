import { lazy, useLayoutEffect, useRef } from 'react'
import { ArrowDown, Check, Globe2, ShieldCheck, Sparkles, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { gsap, ScrollTrigger } from '../animation/gsap'
import { RouteMeta } from '../components/layout/RouteMeta'
import { ContactCTA } from '../components/sections/ContactCTA'
import { ButtonLink } from '../components/ui/ButtonLink'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Tag } from '../components/ui/Tag'
import { SceneCanvas } from '../components/three/SceneCanvas'
import { industries, products, services, solutions } from '../data/content'
import { useReducedMotion } from '../hooks/useMedia'
import { useReveal } from '../hooks/useReveal'

const HomeHeroScene = lazy(() => import('../scenes/HomeHeroScene'))
const PlatformScene = lazy(() => import('../scenes/PlatformScene'))

export default function HomePage() {
  const page = useRef<HTMLElement>(null)
  useReveal(page)
  return <article ref={page}>
    <RouteMeta title="Grand Machinato" description="Grand Machinato connects cloud infrastructure, data, AI, automation, and human expertise to build secure, connected digital operations." />
    <HomeHero />
    <Intro />
    <Capabilities />
    <Services />
    <PlatformStory />
    <Solutions />
    <Industries />
    <Why />
    <People />
    <Insights />
    <Careers />
    <ContactCTA />
  </article>
}

function HomeHero() {
  return <section className="relative min-h-[100svh] overflow-hidden bg-machinato-black">
    <SceneCanvas scene={HomeHeroScene} fallback="/images/hero-fallback.webp" alt="Precision metallic rings and illuminated pathways in a cinematic technology environment" className="absolute inset-0" />
    <div className="absolute inset-0 z-10 bg-gradient-to-r from-machinato-black via-machinato-black/80 to-transparent" />
    <div className="absolute inset-0 z-10 bg-gradient-to-t from-machinato-black via-transparent to-black/30" />
    <div className="site-container relative z-20 flex min-h-[100svh] items-end pb-20 pt-36 sm:items-center sm:pb-10">
      <div className="max-w-4xl">
        <Tag>Cloud · Data · AI · Automation</Tag>
        <h1 className="mt-6 text-balance font-display text-5xl font-semibold leading-[.95] tracking-[-.045em] text-warm sm:text-7xl lg:text-[5.75rem]">Engineering technology.<span className="block text-gradient">Connecting possibilities.</span></h1>
        <p className="mt-7 max-w-2xl text-pretty text-lg leading-8 text-white/75 sm:text-xl">From intelligent infrastructure to practical AI and automation, Grand Machinato helps organizations connect systems, data, people, and ideas.</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row"><ButtonLink to="/solutions">Explore our solutions</ButtonLink><ButtonLink to="/contact" variant="secondary">Talk to an expert</ButtonLink></div>
      </div>
    </div>
    <a href="#introduction" className="absolute bottom-5 right-6 z-20 hidden items-center gap-2 text-xs uppercase tracking-[.18em] text-muted transition hover:text-warm sm:flex">Explore <ArrowDown className="h-4 w-4"/></a>
  </section>
}

function Intro() {
  return <section id="introduction" className="section-pad border-b border-white/10">
    <div className="site-container grid gap-12 lg:grid-cols-[.65fr_1.35fr]">
      <div data-reveal><p className="eyebrow">One connected technology partner</p><p className="mt-5 max-w-sm text-sm leading-6 text-muted">Strategy, architecture, engineering, implementation, and responsible operation — connected through one point of view.</p></div>
      <div data-reveal><p className="text-balance font-display text-3xl leading-tight text-warm sm:text-5xl">Grand Machinato combines cloud infrastructure, data, artificial intelligence, automation, and human expertise to help organizations build secure and connected digital operations.</p></div>
    </div>
  </section>
}

function Capabilities() {
  const items = [['Infrastructure', 'Modernize the foundation'], ['Data', 'Create reliable context'], ['Intelligence', 'Apply AI practically'], ['Automation', 'Move work with clarity']]
  return <section className="section-pad overflow-hidden"><div className="site-container"><SectionHeading eyebrow="Core capabilities" title="A continuous path from foundation to action." text="Infrastructure, data, intelligence, and automation work best as an operating system—not isolated initiatives."/>
    <div className="relative mt-14 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4" data-reveal>{items.map(([title,text],i)=><div className="group relative bg-graphite p-7 sm:min-h-64" key={title}><span className="text-xs font-semibold text-copper">0{i+1}</span><div className="mt-16"><h3 className="font-display text-2xl text-warm">{title}</h3><p className="mt-2 text-sm text-muted">{text}</p></div><div className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-copper to-violet transition-transform duration-500 group-hover:scale-x-100"/></div>)}</div>
  </div></section>
}

function Services() {
  return <section className="section-pad bg-carbon/45"><div className="site-container"><div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-end"><SectionHeading eyebrow="Services" title="Engineering depth, focused on operations." text="We connect architecture choices to implementation and long-term operability."/><ButtonLink to="/services" variant="text">View all services</ButtonLink></div>
    <div className="mt-14 grid gap-5 lg:grid-cols-2">{services.map((service, i) => {const Icon=service.icon;return <Link key={service.slug} to={`/services#${service.slug}`} className={`group relative min-h-80 overflow-hidden border border-white/10 ${i===0||i===5?'lg:col-span-2':''}`} data-reveal><img src={service.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"/><div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/10"/><div className="relative flex h-full min-h-80 flex-col justify-end p-7 sm:p-9"><Icon className="mb-6 h-7 w-7 text-amber"/><h3 className="font-display text-2xl text-warm sm:text-3xl">{service.title}</h3><p className="mt-3 max-w-xl text-sm leading-6 text-white/65">{service.short}</p></div></Link>})}</div>
  </div></section>
}

function PlatformStory() {
  const section = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  useLayoutEffect(() => {
    if (reduced || !section.current) return
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      const steps = section.current!.querySelectorAll('[data-platform-step]')
      gsap.fromTo(steps, { opacity: .3 }, { opacity: 1, stagger: .25, scrollTrigger: { trigger: section.current, start: 'top top', end: '+=75%', scrub: .5, pin: true } })
    })
    return () => { mm.revert(); ScrollTrigger.refresh() }
  }, [reduced])
  return <section ref={section} className="section-pad min-h-screen border-y border-white/10 bg-machinato-black"><div className="site-container grid items-center gap-12 lg:grid-cols-2">
    <div><p className="eyebrow">The Grand Machinato Platform</p><h2 className="mt-4 font-display text-4xl font-semibold text-warm sm:text-6xl">Connect. Understand. Automate.</h2><p className="mt-5 max-w-xl leading-7 text-muted">Three practical product concepts designed to work as one. Each can stand alone; together they turn context into coordinated action.</p>
      <div className="mt-10 space-y-3">{products.map((p,i)=><Link data-platform-step key={p.slug} to={`/products/${p.slug}`} className="grid grid-cols-[auto_1fr_auto] items-center gap-4 border-l-2 border-copper bg-white/[.025] p-5 transition hover:bg-white/[.06]"><span className="font-mono text-xs text-muted">0{i+1}</span><span><strong className="block font-display text-xl text-warm">{p.name}</strong><small className="text-muted">{p.category}</small></span><span className="text-xs font-bold uppercase tracking-widest text-amber">{p.verb}</span></Link>)}</div>
      <ButtonLink to="/products" className="mt-7" variant="text">Explore the platform</ButtonLink>
    </div>
    <SceneCanvas scene={PlatformScene} fallback="/images/solutions.webp" alt="Connected architectural nodes representing Nexus, Atlas, and Flow" className="aspect-square border border-white/10 lg:aspect-[4/5]" />
  </div></section>
}

function Solutions() {
  return <section className="section-pad"><div className="site-container"><SectionHeading eyebrow="Solutions" title="Strategy + Services + Technology + Products" text="Solutions assemble the right capabilities around an operational outcome, rather than forcing every challenge into the same platform."/>
    <div className="mt-14 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">{solutions.map(([title,text,Icon],i)=><div key={title} className="group bg-graphite p-7 transition hover:bg-carbon" data-reveal><div className="flex items-center justify-between"><Icon className="h-6 w-6 text-copper"/><span className="font-mono text-xs text-muted">{String(i+1).padStart(2,'0')}</span></div><h3 className="mt-12 font-display text-xl text-warm">{title}</h3><p className="mt-3 text-sm leading-6 text-muted">{text}</p></div>)}</div>
  </div></section>
}

function Industries() {
  return <section className="section-pad bg-carbon/35"><div className="site-container grid gap-12 lg:grid-cols-[.9fr_1.1fr]"><div className="lg:sticky lg:top-28 lg:self-start"><SectionHeading eyebrow="Industries" title="Industry context. Engineering discipline." text="We start with the operating constraints, information boundaries, and resilience requirements of each environment."/><ButtonLink to="/industries" className="mt-7" variant="text">Explore industries</ButtonLink></div><div className="divide-y divide-white/10 border-y border-white/10">{industries.map(({name,challenge,icon:Icon})=><div key={name} className="grid gap-4 py-7 sm:grid-cols-[auto_1fr]" data-reveal><Icon className="h-6 w-6 text-amber"/><div><h3 className="font-display text-xl text-warm">{name}</h3><p className="mt-2 text-sm leading-6 text-muted">{challenge}</p></div></div>)}</div></div></section>
}

function Why() {
  const items = [{icon:ShieldCheck,title:'Trust by design',text:'Sources, ownership, access, and limitations stay visible.'},{icon:Sparkles,title:'Practical innovation',text:'Prototype to answer a question—not to create theatre.'},{icon:Globe2,title:'Connected perspective',text:'Architect across cloud, data, applications, and operations.'},{icon:Users,title:'Human operation',text:'Design systems people can understand, govern, and improve.'}]
  return <section className="section-pad"><div className="site-container"><SectionHeading eyebrow="Why Grand Machinato" title="Precision without unnecessary complexity."/><div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{items.map(({icon:Icon,title,text})=><div key={title} data-reveal><Icon className="h-8 w-8 text-copper"/><h3 className="mt-6 font-display text-xl text-warm">{title}</h3><p className="mt-3 text-sm leading-6 text-muted">{text}</p></div>)}</div></div></section>
}

function People() {
  return <section className="grid min-h-[70svh] lg:grid-cols-2"><div className="relative min-h-96"><img src="/images/technology-people.webp" alt="A team collaborating around an illuminated technology structure" loading="lazy" className="absolute inset-0 h-full w-full object-cover"/><div className="absolute inset-0 bg-gradient-to-r from-transparent to-machinato-black/40"/></div><div className="flex items-center bg-graphite p-8 sm:p-14 lg:p-20"><div data-reveal><p className="eyebrow">Technology + People</p><h2 className="mt-4 font-display text-4xl font-semibold text-warm sm:text-5xl">Systems create capacity. People create progress.</h2><p className="mt-6 max-w-xl leading-7 text-muted">The strongest architecture is one teams can operate, question, and evolve. We pair technical rigor with collaboration, knowledge transfer, and clear decisions.</p><ul className="mt-8 grid gap-3 text-sm text-warm">{['Co-design with operators','Document decisions and ownership','Build capability alongside technology'].map(x=><li className="flex items-center gap-3" key={x}><Check className="h-4 w-4 text-amber"/>{x}</li>)}</ul></div></div></section>
}

function Insights() {
  const insights=[['Architecture note','Designing a visible source trail for enterprise AI'],['Field guide','When integration needs orchestration—not another point connection'],['Operating model','Resilience is a system property, not a backup checkbox']]
  return <section className="section-pad"><div className="site-container"><SectionHeading eyebrow="Insights" title="Ideas for connected digital operations."/><div className="mt-12 grid gap-5 lg:grid-cols-3">{insights.map(([type,title],i)=><article key={title} className="border border-white/10 bg-carbon/40 p-7" data-reveal><p className="text-xs uppercase tracking-widest text-copper">{type}</p><h3 className="mt-8 font-display text-2xl text-warm">{title}</h3><p className="mt-5 text-sm text-muted">Editorial concept · {String(i+1).padStart(2,'0')}</p></article>)}</div></div></section>
}

function Careers(){return <section className="section-pad bg-carbon/35"><div className="site-container grid items-center gap-10 lg:grid-cols-[1.2fr_.8fr]"><div><SectionHeading eyebrow="Careers" title="Build technology people can trust and operate." text="A culture concept centered on learning, collaboration, inclusion, flexible work, innovation, and long-term craft."/><ButtonLink to="/careers" className="mt-7">Explore careers</ButtonLink></div><div className="aspect-[4/3] overflow-hidden border border-white/10" data-reveal><img src="/images/careers.webp" alt="Professionals in a warm collaborative technology workplace" loading="lazy" className="h-full w-full object-cover"/></div></div></section>}
