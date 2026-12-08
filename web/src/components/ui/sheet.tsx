import * as React from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

export const Sheet = DialogPrimitive.Root
export const SheetTrigger = DialogPrimitive.Trigger
export const SheetClose = DialogPrimitive.Close

export function SheetContent({
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px]" />
      <DialogPrimitive.Content
        className={cn(
          'fixed z-50 flex flex-col border border-[var(--line)] bg-[var(--surface)] shadow-2xl focus:outline-none',
          'inset-x-0 bottom-0 max-h-[86dvh] rounded-t-[20px] sm:inset-auto sm:left-1/2 sm:top-1/2 sm:w-[min(92vw,680px)] sm:max-h-[84dvh] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-2xl',
          className
        )}
        {...props}
      >
        <div className="mx-auto mt-2.5 h-1 w-10 rounded-full bg-[var(--line)] sm:hidden" />
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
}

export function SheetHeader({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'flex items-start justify-between gap-3 border-b border-[var(--line)] px-4 py-3 sm:px-5',
        className
      )}
      {...props}
    >
      <div className="min-w-0 flex-1">{children}</div>
      <DialogPrimitive.Close
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--ink3)] hover:bg-[var(--surface2)] hover:text-[var(--ink)] cursor-pointer"
        aria-label="关闭抽屉"
      >
        <X className="h-4 w-4" />
      </DialogPrimitive.Close>
    </div>
  )
}

export const SheetTitle = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn('font-editorial text-base font-bold text-[var(--ink)]', className)}
    {...props}
  />
))
SheetTitle.displayName = 'SheetTitle'
