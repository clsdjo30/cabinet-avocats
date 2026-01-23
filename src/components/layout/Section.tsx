import { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import Container from './Container'

interface SectionProps {
  id?: string
  kicker?: string
  title?: string
  description?: string
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
  className?: string
  children: ReactNode
}

export default function Section({
  id,
  kicker,
  title,
  description,
  align = 'left',
  tone = 'light',
  className,
  children,
}: SectionProps) {
  const isDark = tone === 'dark'
  return (
    <section id={id} className={cn('py-12 sm:py-16 lg:py-20', className)}>
      <Container>
        {(kicker || title || description) && (
          <div className={cn('max-w-3xl', align === 'center' ? 'mx-auto text-center' : '')}>
            {kicker && <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">{kicker}</p>}
            {title && (
              <h2
                className={cn(
                  'mt-3 text-3xl font-semibold sm:text-4xl',
                  isDark ? 'text-primary-foreground' : 'text-primary'
                )}
              >
                {title}
              </h2>
            )}
            {description && (
              <p
                className={cn(
                  'mt-4 text-base',
                  isDark ? 'text-primary-foreground/80' : 'text-muted-foreground'
                )}
              >
                {description}
              </p>
            )}
          </div>
        )}
        <div className="mt-10">{children}</div>
      </Container>
    </section>
  )
}
