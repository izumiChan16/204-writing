import { useRef, type ReactNode } from 'react'
import { Check } from 'lucide-react'
import { Dialog, DialogCloseButton, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { SLOT_COLORS } from '@/components/AngleMemoryTable'
import { MATERIAL_MATCH_QUESTIONS, type DrawerPhraseEntry, type MatchPool } from '@/data/material-match'
import type { MatchProgressEntry } from '@/store/useStudyStore'
import { cn } from '@/lib/utils'

export const MATCH_POOL_LABELS: Record<MatchPool, string> = {
  exam: '17年真题',
  everyday: '日常微切口',
}

const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--method)]'
export const matchButton = `${focus} inline-flex min-h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold leading-tight transition-colors disabled:cursor-default disabled:opacity-40`
export const matchOutline = `${matchButton} border border-[var(--line)] bg-[var(--surface)] text-[var(--ink2)] hover:enabled:bg-[var(--surface2)]`
export const matchPrimary = `${matchButton} border border-transparent bg-[var(--accent)] text-[var(--surface)] hover:enabled:bg-[var(--accent-ink)] dark:hover:enabled:text-[var(--bg)]`
export const matchSegment = `${focus} min-h-8 cursor-pointer rounded-md px-1.5 text-xs font-semibold leading-tight text-[var(--ink2)] hover:bg-[var(--surface)]/60 aria-pressed:bg-[var(--surface)] aria-pressed:text-[var(--accent-ink)] aria-pressed:shadow-xs`
export const matchPill = 'inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-semibold leading-snug'

export function PhraseTags({ phrase }: { phrase: DrawerPhraseEntry }) {
  return (
    <>
      <span className={cn(matchPill, phrase.drawerId === 'B-C-01' ? 'bg-[var(--trap-soft)] text-[var(--trap)]' : 'bg-[var(--surface2)] text-[var(--ink2)]')}>{phrase.badgeLabel}</span>
      <span className={cn(matchPill, SLOT_COLORS[phrase.slot])}>{phrase.slot}</span>
    </>
  )
}

interface MatchDirectoryProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  progress: Record<string, MatchProgressEntry>
  activeId?: string
  onSelect: (id: string) => void
  children: ReactNode
}

export function MatchDirectory({ open, onOpenChange, progress, activeId, onSelect, children }: MatchDirectoryProps) {
  const activeRow = useRef<HTMLButtonElement>(null)
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent
        className="flex flex-col"
        aria-describedby={undefined}
        onOpenAutoFocus={(event) => {
          if (!activeRow.current) return
          event.preventDefault()
          activeRow.current.focus()
        }}
      >
        <DialogHeader>
          <DialogTitle>题单目录</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <div className="min-h-0 overflow-y-auto overscroll-contain px-3 pb-3 sm:px-4">
          {(Object.keys(MATCH_POOL_LABELS) as MatchPool[]).map((pool) => {
            const questions = MATERIAL_MATCH_QUESTIONS.filter((question) => question.pool === pool)
            const practiced = questions.filter(({ id }) => progress[id]?.completed).length
            return (
              <section key={pool} aria-label={MATCH_POOL_LABELS[pool]}>
                <h3 className="sticky top-0 z-10 flex items-center justify-between bg-[var(--surface)] px-2 pb-1 pt-3 text-xs font-bold text-[var(--ink2)]">
                  {MATCH_POOL_LABELS[pool]}
                  <span className="tabular-nums">已练 {practiced} / {questions.length}</span>
                </h3>
                <ul className="space-y-0.5">
                  {questions.map((question) => {
                    const entry = progress[question.id]
                    const active = question.id === activeId
                    return (
                      <li key={question.id}>
                        <button
                          ref={active ? activeRow : undefined}
                          type="button"
                          aria-current={active ? 'true' : undefined}
                          className={cn(focus, 'flex min-h-10 w-full cursor-pointer scroll-mt-8 items-center gap-2 rounded-lg border px-2 py-1.5 text-left hover:bg-[var(--surface2)]/65', active ? 'border-[var(--accent)]/35 bg-[var(--accent-soft)]/55' : 'border-transparent')}
                          onClick={() => onSelect(question.id)}
                        >
                          <span className="w-3.5 shrink-0 text-[var(--ok)]">
                            {entry?.completed && <Check aria-hidden="true" className="size-3.5" />}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-[11px] text-[var(--ink2)]">{question.code}</span>
                            <span className="block text-sm font-semibold leading-snug text-[var(--ink)]">{question.title}</span>
                          </span>
                          {entry?.completed && (
                            <span className={cn(matchPill, 'shrink-0 bg-[var(--ok-soft)] text-[var(--ink)] tabular-nums')}>
                              <span className="sr-only">已练，最佳命中 </span>{entry.bestCoreHits}/{entry.totalCore}
                            </span>
                          )}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </section>
            )
          })}
        </div>
      </DialogContent>
    </Dialog>
  )
}
