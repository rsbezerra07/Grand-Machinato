import { Link } from 'react-router-dom'
import { Logo } from '../ui/Logo'
import { products, services } from '../../data/content'

export function Footer() {
  return <footer className="border-t border-white/10 bg-[#060709] py-16">
    <div className="site-container grid gap-12 lg:grid-cols-[1.3fr_2fr]">
      <div>
        <Logo />
        <p className="mt-6 max-w-sm text-sm leading-6 text-muted">Engineering technology. Connecting possibilities. Grand Machinato is a fictional technology organization presented as a design and product demonstration.</p>
      </div>
      <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
        <div><h2 className="footer-title">Services</h2>{services.slice(0,4).map((s) => <Link className="footer-link" key={s.slug} to={`/services#${s.slug}`}>{s.title}</Link>)}</div>
        <div><h2 className="footer-title">Platform</h2>{products.map((p) => <Link className="footer-link" key={p.slug} to={`/products/${p.slug}`}>{p.name}</Link>)}</div>
        <div><h2 className="footer-title">Company</h2><Link className="footer-link" to="/about">About</Link><Link className="footer-link" to="/careers">Careers</Link><Link className="footer-link" to="/contact">Contact</Link><Link className="footer-link" to="/solutions">Solutions</Link></div>
      </div>
    </div>
    <div className="site-container mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-muted sm:flex-row sm:justify-between"><p>© {new Date().getFullYear()} Grand Machinato. Fictional demonstration.</p><p>No partnership, certification, or customer relationship is implied.</p></div>
  </footer>
}
