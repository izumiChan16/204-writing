import type { Ref } from 'react'
import { ArrowUpRight, BookOpen, Check, ChevronLeft, ChevronRight } from 'lucide-react'
import type { MaterialMatchQuestion } from '@/data/material-match'
import { cn } from '@/lib/utils'
import { matchButton, matchOutline, matchPill } from './MatchControls'

const TREND_COLORS = {
  up: 'bg-[var(--ok-soft)] text-[var(--ok)]',
  down: 'bg-[var(--warn-soft)] text-[var(--warn)]',
  flat: 'bg-[var(--surface2)] text-[var(--ink2)]',
}

function PromptData({ question }: { question: MaterialMatchQuestion }) {
  if (question.bars) {
    return (
      <ul aria-label="图表数据，满格为百分之百" className="space-y-1.5">
        {question.bars.map((bar) => (
          <li key={bar.label} className="grid grid-cols-[minmax(0,7.5em)_1fr_auto] items-center gap-2 leading-snug">
            <span>{bar.label}</span>
            <span aria-hidden="true" className="h-2 min-w-0 overflow-hidden rounded-full bg-[var(--surface2)]">
              <span
                className={cn('block h-full rounded-full', bar.emphasis === 'top'
                  ? question.pool === 'exam' ? 'bg-[var(--accent)]' : 'bg-[var(--method)]'
                  : bar.emphasis === 'low' ? 'bg-[var(--ink3)]/45' : 'bg-[var(--ink2)]/55')}
                style={{ width: `${bar.value}%` }}
              />
            </span>
            <span className="min-w-[3.8em] text-right font-semibold text-[var(--ink)] tabular-nums">{bar.display}</span>
          </li>
        ))}
      </ul>
    )
  }
  if (question.trends) {
    return (
      <dl aria-label="趋势数据" className="divide-y divide-[var(--line)] rounded-lg border border-[var(--line)]">
        {question.trends.map((trend) => (
          <div key={trend.label} className="px-2.5 py-1.5">
            <dt className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
              <span className="font-semibold">{trend.label}</span>
              <span className={cn(matchPill, TREND_COLORS[trend.direction])}>{trend.delta}</span>
            </dt>
            <dd className="mt-0.5 font-medium text-[var(--ink)] tabular-nums">{trend.steps}</dd>
          </div>
        ))}
      </dl>
    )
  }
  const { table } = question
  if (table) {
    return (
      <div className="overflow-hidden rounded-lg border border-[var(--line)]">
        <table aria-label="图表数据" className="w-full text-center tabular-nums">
          <thead className="bg-[var(--surface2)]/65">
            <tr>{table.headers.map((header) => <th key={header} scope="col" className="px-1 py-1.5">{header}</th>)}</tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row.group} className="border-t border-[var(--line)]">
                <th scope="row" className="px-1 py-1.5 font-semibold">{row.group}</th>
                {row.values.map((value, index) => (
                  <td
                    key={table.headers[index + 1]}
                    className={cn('px-1 py-1.5', value.tone === 'high' && 'bg-[var(--ok-soft)]/50 font-bold text-[var(--ok)]', value.tone === 'low' && 'bg-[var(--danger-soft)]/50 font-bold text-[var(--danger)]')}
                  >
                    {value.text}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }
  return null
}

interface MatchPromptProps {
  question: MaterialMatchQuestion
  practiced: boolean
  canGoBack: boolean
  canAdvance: boolean
  onPrevious: () => void
  onNext: () => void
  onOpenBase: () => void
  onOpenExam: (year: number) => void
  titleRef: Ref<HTMLHeadingElement>
}

export function MatchPrompt({ question, practiced, canGoBack, canAdvance, onPrevious, onNext, onOpenBase, onOpenExam, titleRef }: MatchPromptProps) {
  const { year } = question
  return (
    <section aria-labelledby="match-prompt-title" className="paper-card order-1 overflow-hidden">
      <div className="flex items-center justify-between gap-1.5 border-b border-[var(--line)] bg-[var(--surface2)]/35 px-3 py-1.5 sm:px-4">
        <div className="flex flex-wrap items-center gap-1">
          <span className={cn(matchPill, question.pool === 'exam' ? 'bg-[var(--accent-soft)] text-[var(--accent-ink)]' : 'bg-[var(--method-soft)] text-[var(--method-ink)]')}>{question.code}</span>
          <span className={cn(matchPill, 'bg-[var(--surface)] text-[var(--ink2)]')}>{question.chartLabel}</span>
          {practiced && <span className={cn(matchPill, 'bg-[var(--ok-soft)] text-[var(--ink)]')}><Check className="size-3 text-[var(--ok)]" aria-hidden="true" /> 已练</span>}
        </div>
        <div className="flex shrink-0 gap-1">
          <button type="button" className={cn(matchOutline, 'min-h-8 w-8 px-0')} onClick={onPrevious} disabled={!canGoBack} aria-label="上一题" title="上一题">
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>
          <button type="button" className={cn(matchOutline, 'min-h-8 w-8 px-0')} onClick={onNext} disabled={!canAdvance} aria-label="下一题" title="下一题">
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="space-y-2.5 px-3 py-3 sm:px-4">
        <div className="space-y-1">
          <h2 ref={titleRef} id="match-prompt-title" tabIndex={-1} className="scroll-mt-[8.5rem] font-editorial text-[calc(16px*var(--font-scale))] font-bold leading-snug text-[var(--ink)] focus:outline-none sm:text-[calc(18px*var(--font-scale))] lg:scroll-mt-6">{question.title}</h2>
          <p className="text-[calc(13px*var(--font-scale))] leading-relaxed text-[var(--ink2)]">{question.promptBrief}</p>
        </div>
        <div className="text-[calc(12px*var(--font-scale))] text-[var(--ink2)]"><PromptData question={question} /></div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-1 border-t border-[var(--line)] px-1.5 py-0.5 sm:px-2.5">
        <button type="button" onClick={onOpenBase} className={cn(matchButton, 'text-[var(--method-ink)] hover:bg-[var(--method-soft)]/65')}>
          <BookOpen className="size-3.5" aria-hidden="true" /> 回看 6 句底座
        </button>
        {year && (
          <button type="button" onClick={() => onOpenExam(year)} className={cn(matchButton, 'text-[var(--ink2)] hover:bg-[var(--surface2)]')}>
            去真题页看原图与首段 <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
    </section>
  )
}
