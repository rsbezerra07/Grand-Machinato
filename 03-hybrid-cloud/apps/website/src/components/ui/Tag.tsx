import { cn } from '../../lib/cn'

export function Tag({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn('inline-flex rounded-full border border-copper/30 bg-copper/10 px-3 py-1 text-xs font-semibold uppercase tracking-[.16em] text-gold', className)}>{children}</span>
}
