import { Link } from 'react-router-dom'

export function Logo({ compact = false }: { compact?: boolean }) {
  return <Link to="/" className="inline-flex items-center gap-3 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber" aria-label="Grand Machinato home">
    <svg viewBox="0 0 64 64" className="h-9 w-9 shrink-0" aria-hidden="true"><path d="M8 50V14h10l14 18 14-18h10v36H46V30L32 48 18 30v20z" fill="#F3EFE8"/><path d="M8 8h31l-6 8H8z" fill="#C66A32"/><circle cx="51" cy="10" r="5" fill="#8B4DFF"/></svg>
    {!compact && <span className="hidden font-display text-sm font-semibold tracking-[.16em] text-warm sm:inline">GRAND MACHINATO</span>}
  </Link>
}
