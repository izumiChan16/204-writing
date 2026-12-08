import { useState } from 'react'
import { cn } from '@/lib/utils'
import type { HandbookSegment, SegmentRole } from '@/types/content'

const ROLE_CLASS: Record<SegmentRole, string> = {
  verb: 'colorify-verb',
  chunk: 'colorify-chunk',
  data: 'colorify-data',
  trap: 'colorify-trap',
  connector: 'colorify-connector',
}

interface ColorifiedSegmentsProps {
  segments: HandbookSegment[]
  selfTest: boolean
  revealedKeys: Record<number, boolean>
  onToggleKey: (index: number) => void
}

export function ColorifiedSegments({
  segments,
  selfTest,
  revealedKeys,
  onToggleKey,
}: ColorifiedSegmentsProps) {
  return (
    <div className="reading-prose whitespace-pre-line text-[var(--ink)]">
      {segments.map((seg, idx) => {
        const isMask = selfTest && seg.maskable && !revealedKeys[idx]
        if (isMask) {
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onToggleKey(idx)}
              className="mx-0.5 inline-flex items-center rounded-md border border-dashed border-[var(--ink3)]/60 bg-[var(--surface2)] px-2 py-0.5 text-[0.9em] font-medium text-transparent select-none transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]/50 cursor-pointer"
              title="点击揭晓"
            >
              <span className="pointer-events-none">{seg.text}</span>
            </button>
          )
        }
        if (seg.role) {
          return (
            <span
              key={idx}
              onClick={() => {
                if (selfTest && seg.maskable) onToggleKey(idx)
              }}
              className={cn(
                ROLE_CLASS[seg.role],
                selfTest && seg.maskable && 'cursor-pointer ring-1 ring-inset ring-[var(--accent)]/30'
              )}
            >
              {seg.text}
            </span>
          )
        }
        return <span key={idx}>{seg.text}</span>
      })}
    </div>
  )
}

interface InlineBacktickTextProps {
  text: string
  selfTest?: boolean
}

export function InlineBacktickText({ text, selfTest = false }: InlineBacktickTextProps) {
  const [revealed, setRevealed] = useState<Record<number, boolean>>({})
  const parts = text.split(/(`[^`]+`)/g)

  return (
    <span>
      {parts.map((part, idx) => {
        if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
          const phrase = part.slice(1, -1)
          const hidden = selfTest && !revealed[idx]
          return (
            <button
              key={idx}
              type="button"
              onClick={() => {
                if (selfTest) {
                  setRevealed((r) => ({ ...r, [idx]: !r[idx] }))
                } else if (navigator.clipboard) {
                  navigator.clipboard.writeText(phrase).catch(() => {})
                }
              }}
              title={selfTest ? '点击揭晓' : '点击复制短语'}
              className={cn(
                'mx-0.5 inline-block rounded-md px-1.5 py-0.5 font-mono text-[0.88em] transition-all cursor-pointer',
                hidden
                  ? 'border border-dashed border-[var(--ink3)]/60 bg-[var(--surface2)] text-transparent select-none'
                  : 'bg-[var(--method-soft)] text-[var(--method-ink)] hover:opacity-85'
              )}
            >
              {phrase}
            </button>
          )
        }
        return <span key={idx}>{part}</span>
      })}
    </span>
  )
}
