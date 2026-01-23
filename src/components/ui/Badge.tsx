import { ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface BadgeProps {
  children: ReactNode
  variant?: 'default' | 'outline'
  className?: string
}

export default function Badge({ children, variant = 'default', className }: BadgeProps) {
  const styles =
    variant === 'default'
      ? 'bg-secondary text-secondary-foreground'
      : 'border border-primary text-primary bg-white'

  return (
    <span className={cn('inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide', styles, className)}>
      {children}
    </span>
  )
}
