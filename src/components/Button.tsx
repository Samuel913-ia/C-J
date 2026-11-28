import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'outline'

const base =
  'group relative inline-flex items-center justify-center gap-3 overflow-hidden px-7 py-4 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 focus-visible:outline-offset-4'

const variants: Record<Variant, string> = {
  primary: 'bg-crimson text-bone hover:bg-signal',
  outline:
    'border border-bone/35 text-bone hover:border-bone hover:bg-bone hover:text-ink',
}

type CommonProps = { variant?: Variant; children: ReactNode; className?: string }

export function ButtonLink({
  variant = 'primary',
  className = '',
  children,
  ...rest
}: CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </a>
  )
}

export function Button({
  variant = 'primary',
  className = '',
  children,
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </button>
  )
}
