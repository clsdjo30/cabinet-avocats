import { ReactNode, ElementType, HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

interface CardProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode
  className?: string
  padding?: 'md' | 'lg'
  as?: ElementType
}

export default function Card({
  children,
  className,
  padding = 'lg',
  as: Component = 'div',
  ...props
}: CardProps) {
  const paddings = {
    md: 'p-4 sm:p-6',
    lg: 'p-6 sm:p-8',
  }

  return (
    <Component
      className={cn('rounded-3xl border bg-card text-card-foreground shadow-sm', paddings[padding], className)}
      {...props}
    >
      {children}
    </Component>
  )
}
