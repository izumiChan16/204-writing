import { useEffect, useRef, useState } from 'react'
import { Check, Copy, Eye, EyeOff, Layers } from 'lucide-react'
import { AngleMemoryTable } from '@/components/AngleMemoryTable'
import { ColorifiedSegments, InlineBacktickText, copyText } from '@/components/ColorifiedText'
import { Button } from '@/components/ui/button'
import { ALL_FLASHCARDS } from '@/data/content'
import { getFlashcardsByHandbookCard } from '@/data/flashcards'
import { useStudyStore } from '@/store/useStudyStore'
import type { HandbookCard } from '@/types/content'

interface HandbookCardContentProps {
  card: HandbookCard
  selfTest: boolean
  onRecite: () => void
}

export function HandbookCardContent(props: HandbookCardContentProps) {
  return <CardDetails key={`${props.card.id}-${props.selfTest}`} {...props} />
}

function CardDetails({ card, selfTest, onRecite }: HandbookCardContentProps) {
  const [revealed, setRevealed] = useState<Record<number, boolean>>({})
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const markViewed = useStudyStore((state) => state.markHandbookViewed)
  useEffect(() => () => clearTimeout(timer.current), [])

  const cardCount = getFlashcardsByHandbookCard(ALL_FLASHCARDS, card.id).length
  const maskable = card.angleRows ? card.angleRows.map((_, index) => index) :
    card.segments.flatMap((segment, index) => segment.maskable ? [index] : [])
  const allShown = maskable.every((index) => revealed[index])
  const toggle = (index: number) => {
    markViewed(card.id)
    setRevealed((current) => ({ ...current, [index]: !current[index] }))
  }
  const examples = card.benchmarkItems ?? card.benchmarkEssay?.map((text) => ({ tag: '', text })) ?? []

  return (
    <div className="@container space-y-3.5">
      <p className="text-sm text-[var(--ink2)]">{card.summary}</p>
      {card.angleRows ? (
        <AngleMemoryTable topics={card.topics} rows={card.angleRows} selfTest={selfTest} revealed={revealed} onToggle={toggle} />
      ) : (
        <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)]/50 p-3.5 sm:p-4">
          <ColorifiedSegments segments={card.segments} selfTest={selfTest} revealedKeys={revealed} onToggleKey={toggle} />
        </div>
      )}

      <div className="flex flex-wrap gap-1.5">
        {selfTest && maskable.length > 0 && (
          <Button size="sm" variant="outline" onClick={() => {
            markViewed(card.id)
            setRevealed(allShown ? {} : Object.fromEntries(maskable.map((index) => [index, true])))
          }}>
            {allShown ? <EyeOff /> : <Eye />} {allShown ? '重遮' : '显示本卡'}
          </Button>
        )}
        <Button size="sm" variant="outline" onClick={async () => {
          if (await copyText(card.segments.map((segment) => segment.text).join(''))) {
            markViewed(card.id)
            setCopied(true)
            clearTimeout(timer.current)
            timer.current = setTimeout(() => setCopied(false), 900)
          }
        }}>
          {copied ? <Check /> : <Copy />} {copied ? '已复制' : '复制'}
        </Button>
        {cardCount > 0 && (
          <Button size="sm" variant="secondary" onClick={() => {
            markViewed(card.id)
            onRecite()
          }}>
            <Layers /> 背这组 ({cardCount} 题)
          </Button>
        )}
      </div>

      {card.pitfallNotes.length > 0 && (
        <ul className="list-disc space-y-1 border-l-2 border-[var(--line)] pl-4 text-xs leading-relaxed text-[var(--ink2)]">
          {card.pitfallNotes.map((note) => <li key={note}><InlineBacktickText text={note} /></li>)}
        </ul>
      )}

      {examples.length > 0 && (
        <details className="rounded-xl border border-[var(--line)] bg-[var(--bg)]/35 px-3.5 py-2">
          <summary className="cursor-pointer text-xs font-semibold text-[var(--ink2)]">{card.benchmarkTitle || '专项例句'}</summary>
          <div className="mt-2.5 space-y-2.5">
            {examples.map(({ tag, text }) => (
              <blockquote key={text} className="english-quote rounded-r-md">
                {tag && <div className="mb-1 text-xs font-semibold text-[var(--ink2)]">{tag}</div>}
                <ColorifiedSegments segments={[{ text }]} />
              </blockquote>
            ))}
          </div>
        </details>
      )}
    </div>
  )
}
