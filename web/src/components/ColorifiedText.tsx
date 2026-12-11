import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { cn } from '@/lib/utils'
import type { HandbookSegment } from '@/types/content'

export async function copyText(text: string) {
  if (!navigator.clipboard) return false
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

interface InlinePhraseProps {
  text: string
  selfTest?: boolean
  revealed?: boolean
  onToggle?: () => void
}

export function InlinePhrase({ text, selfTest, revealed, onToggle }: InlinePhraseProps) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  const activate = async () => {
    if (selfTest) {
      onToggle?.()
    } else if (await copyText(text)) {
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 900)
    }
  }

  const onKeyDown = (event: KeyboardEvent<HTMLSpanElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (!event.repeat) void activate()
    }
  }

  const label = selfTest ? (revealed ? `重遮 ${text}` : '揭晓词块') : `${copied ? '已复制' : '复制'} ${text}`
  return (
    <span
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-pressed={selfTest ? Boolean(revealed) : undefined}
      title={label}
      onClick={() => void activate()}
      onKeyDown={onKeyDown}
      className={cn('font-english inline-phrase', selfTest && !revealed && 'phrase-hidden',
        ((selfTest && revealed) || (!selfTest && copied)) && 'phrase-revealed')}
    >
      {text}
    </span>
  )
}

interface ColorifiedSegmentsProps {
  segments: HandbookSegment[]
  selfTest?: boolean
  revealedKeys?: Record<number, boolean>
  onToggleKey?: (index: number) => void
}

export function ColorifiedSegments({ segments, selfTest, revealedKeys, onToggleKey }: ColorifiedSegmentsProps) {
  return (
    <div className="template-prose font-english reading-prose whitespace-pre-line">
      {segments.map((seg, idx) => {
        if (selfTest && seg.maskable) {
          const text = seg.text.trim()
          return (
            <span key={idx}>
              {seg.text.match(/^\s*/)?.[0]}
              <InlinePhrase text={text} selfTest revealed={revealedKeys?.[idx]} onToggle={() => onToggleKey?.(idx)} />
              {seg.text.match(/\s*$/)?.[0]}
            </span>
          )
        }
        if (seg.role) return <span key={idx} className={`colorify-${seg.role}`}>{seg.text}</span>
        return (
          <span key={idx}>
            {seg.text.split(/(?:^|\n)[ \t]*【([^】\n]+)】\s*/).map((piece, part) => (
              part % 2 ? <span key={part} className="template-label">{piece}</span> : piece
            ))}
          </span>
        )
      })}
    </div>
  )
}

export function InlineBacktickText({ text, selfTest = false }: { text: string; selfTest?: boolean }) {
  return <BacktickPhrases key={`${selfTest}-${text}`} text={text} selfTest={selfTest} />
}

function BacktickPhrases({ text, selfTest }: { text: string; selfTest: boolean }) {
  const [revealed, setRevealed] = useState<Record<number, boolean>>({})
  return (
    <>
      {text.replace(/\*\*([^*]+)\*\*/g, '$1').split(/`([^`]+)`/g).map((part, index) => index % 2 ? (
        <InlinePhrase
          key={index}
          text={part}
          selfTest={selfTest}
          revealed={revealed[index]}
          onToggle={() => setRevealed((current) => ({ ...current, [index]: !current[index] }))}
        />
      ) : part)}
    </>
  )
}
