import { ButtonHTMLAttributes, forwardRef } from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cn } from '../../lib/cn'

const baseStyles =
  'inline-flex items-center justify-center rounded-full text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-60 disabled:pointer-events-none px-6 py-2'

const variants: Record<string, string> = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-secondary',
  secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/90 focus-visible:ring-primary',
  ghost: 'bg-transparent text-primary hover:text-primary/80 hover:bg-primary/10 focus-visible:ring-primary',
  outline:
    'border border-primary text-primary hover:bg-primary hover:text-primary-foreground focus-visible:ring-primary',
  link: 'text-secondary hover:text-secondary/80 underline-offset-4 hover:underline focus-visible:ring-secondary',
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variants
  fullWidth?: boolean
  asChild?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', fullWidth, children, asChild = false, type, ...props }, ref) => {
    const Component = asChild ? Slot : 'button'

    if (asChild) {
      return (
        <Component className={cn(baseStyles, variants[variant], fullWidth && 'w-full', className)} {...props} ref={ref}>
          {children}
        </Component>
      )
    }

    return (
      <Component
        ref={ref}
        type={type ?? 'button'}
        className={cn(baseStyles, variants[variant], fullWidth && 'w-full', className)}
        {...props}
      >
        {children}
      </Component>
    )
  }
)

Button.displayName = 'Button'

export default Button
