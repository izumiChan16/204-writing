import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:pointer-events-none disabled:opacity-45 active:scale-[0.98] cursor-pointer',
  {
    variants: {
      variant: {
        default: 'bg-[var(--accent)] text-[#fffdf9] hover:opacity-92 shadow-xs',
        method: 'bg-[var(--method)] text-[#fffdf9] hover:opacity-92 shadow-xs',
        secondary:
          'bg-[var(--surface2)] text-[var(--ink)] hover:bg-[var(--line)]/80 border border-[var(--line)]',
        outline:
          'border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface2)]',
        ghost: 'text-[var(--ink2)] hover:bg-[var(--surface2)] hover:text-[var(--ink)]',
        success: 'bg-[var(--ok)] text-[#fffdf9] hover:opacity-92',
        danger: 'bg-[var(--danger)] text-[#fffdf9] hover:opacity-92',
      },
      size: {
        default: 'h-9 px-3.5 py-2',
        sm: 'h-8 rounded-lg px-2.5 text-xs',
        lg: 'h-11 rounded-xl px-5 text-sm font-semibold',
        icon: 'h-9 w-9',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'
