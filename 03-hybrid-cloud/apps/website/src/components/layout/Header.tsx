import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Logo } from '../ui/Logo'
import { cn } from '../../lib/cn'
import { products } from '../../data/content'

const links = [
  ['Services', '/services'], ['Solutions', '/solutions'], ['Industries', '/industries'],
  ['About', '/about'], ['Careers', '/careers'], ['Contact', '/contact'],
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)
  const location = useLocation()
  const firstMobileLink = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => { setOpen(false); setProductsOpen(false) }, [location.pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (open) window.setTimeout(() => firstMobileLink.current?.focus(), 50)
    return () => { document.body.style.overflow = '' }
  }, [open])

  return <header className={cn('fixed inset-x-0 top-0 z-[60] border-b transition-all duration-300', scrolled ? 'border-white/10 bg-machinato-black/95 py-2 shadow-2xl backdrop-blur-xl' : 'border-transparent bg-gradient-to-b from-black/75 to-transparent py-4')}>
    <div className="site-container flex h-12 items-center justify-between gap-6">
      <Logo />
      <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
        <NavLink to="/services" className={({isActive}) => navClass(isActive)}>Services</NavLink>
        <div className="relative" onMouseEnter={() => setProductsOpen(true)} onMouseLeave={() => setProductsOpen(false)}>
          <button className={navClass(location.pathname.startsWith('/products'))} aria-expanded={productsOpen} aria-controls="product-menu" onClick={() => setProductsOpen((v) => !v)}>
            Products <ChevronDown className={cn('h-3.5 w-3.5 transition', productsOpen && 'rotate-180')} aria-hidden="true" />
          </button>
          <div id="product-menu" className={cn('absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 pt-3 transition', productsOpen ? 'pointer-events-auto visible translate-y-0 opacity-100' : 'pointer-events-none invisible -translate-y-2 opacity-0')}>
            <div className="border border-white/10 bg-graphite p-2 shadow-2xl">
              <Link to="/products" className="block border-b border-white/10 px-4 py-3 text-xs font-semibold uppercase tracking-[.18em] text-muted hover:text-warm">The platform</Link>
              {products.map((product) => <Link key={product.slug} to={`/products/${product.slug}`} className="group grid grid-cols-[1fr_auto] items-center gap-4 px-4 py-3 hover:bg-white/[.04] focus-visible:bg-white/[.04]">
                <span><strong className="block font-display text-sm uppercase tracking-[.12em] text-warm">{product.slug}</strong><small className="text-muted">{product.positioning}</small></span>
                <span className="text-xs font-bold uppercase tracking-widest text-copper group-hover:text-amber">{product.verb}</span>
              </Link>)}
            </div>
          </div>
        </div>
        {links.slice(1).map(([label, href]) => <NavLink key={href} to={href} className={({isActive}) => navClass(isActive)}>{label}</NavLink>)}
      </nav>
      <Link to="/contact" className="hidden min-h-10 items-center bg-warm px-4 text-sm font-semibold text-machinato-black transition hover:bg-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber lg:inline-flex">Talk to an expert</Link>
      <button className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-warm lg:hidden" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen((v) => !v)}>{open ? <X/> : <Menu/>}</button>
    </div>
    <div className={cn('fixed inset-x-0 bottom-0 top-[72px] overflow-y-auto bg-machinato-black transition lg:hidden', open ? 'visible opacity-100' : 'invisible opacity-0')} aria-hidden={!open}>
      <nav className="site-container flex min-h-full flex-col py-8" aria-label="Mobile navigation">
        <Link ref={firstMobileLink} to="/services" className="mobile-nav-link">Services</Link>
        <Link to="/products" className="mobile-nav-link">Products</Link>
        <div className="mb-5 grid gap-2 border-l border-copper/40 pl-5">
          {products.map((product) => <Link key={product.slug} to={`/products/${product.slug}`} className="flex items-center justify-between py-2 text-muted"><span>{product.name}</span><small className="text-copper">{product.verb}</small></Link>)}
        </div>
        {links.slice(1).map(([label, href]) => <Link key={href} to={href} className="mobile-nav-link">{label}</Link>)}
        <Link to="/contact" className="mt-8 inline-flex min-h-12 items-center justify-center bg-gradient-to-r from-copper to-amber px-5 font-semibold text-machinato-black">Talk to an expert</Link>
      </nav>
    </div>
  </header>
}

function navClass(active: boolean) {
  return cn('inline-flex min-h-10 items-center gap-1 rounded-sm px-3 text-sm font-medium text-muted transition hover:text-warm focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber', active && 'text-warm')
}
