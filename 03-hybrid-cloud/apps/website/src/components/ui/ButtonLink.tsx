import { ArrowRight } from 'lucide-react'
import { Link, type LinkProps } from 'react-router-dom'
import { cn } from '../../lib/cn'

type Props = LinkProps & { variant?: 'primary' | 'secondary' | 'text'; children: React.ReactNode }

export function ButtonLink({ variant = 'primary', className, children, ...props }: Props) {
  return (
    <Link className={cn('group inline-flex min-h-12 items-center justify-center gap-2 rounded-sm px-5 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber', {
      'bg-gradient-to-r from-copper to-amber text-machinato-black hover:brightness-110': variant === 'primary',
      'border border-white/20 bg-black/20 text-warm hover:border-copper/70 hover:bg-copper/10': variant === 'secondary',
      'px-0 text-gold hover:text-warm': variant === 'text',
    }, className)} {...props}>
      {children}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
    </Link>
  )
}
