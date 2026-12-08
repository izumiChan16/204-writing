import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-[var(--surface2)] text-[var(--ink2)] border border-[var(--line)]',
        accent: 'bg-[var(--accent-soft)] text-[var(--accent-ink)]',
        method: 'bg-[var(--method-soft)] text-[var(--method-ink)]',
        ok: 'bg-[var(--ok-soft)] text-[var(--ok)]',
        warn: 'bg-[var(--warn-soft)] text-[var(--warn)]',
        danger: 'bg-[var(--danger-soft)] text-[var(--danger)]',
        trap: 'bg-[var(--trap-soft)] text-[var(--trap)]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}
