import { Fragment, useState, type Ref } from 'react'
import { ArrowRight, Check, Shuffle } from 'lucide-react'
import { ColorifiedSegments } from '@/components/ColorifiedText'
import {
  CONCLUSION_OPTIONS, DRAWER_PHRASE_MAP, PLUGIN_OPTIONS,
  type DrawerPhraseId, type MatchConclusionChoice, type MatchPluginChoice,
  type MaterialMatchQuestion, type PhraseAdaptation,
} from '@/data/material-match'
import { highlightModelParagraph } from '@/lib/mold-highlighter'
import { cn } from '@/lib/utils'
import { matchOutline, matchPill, matchPrimary, matchSegment, PhraseTags } from './MatchControls'

const OK = 'bg-[var(--ok-soft)] text-[var(--ink)]'
const METHOD = 'bg-[var(--method-soft)] text-[var(--method-ink)]'
const WARN = 'bg-[var(--warn-soft)] text-[var(--ink)]'

interface AlignmentProps<T extends string> {
  label: string
  options: Array<{ id: T; label: string; shortLabel: string }>
  recommended: T
  selected: T | null
  acceptable?: T[]
}

function Alignment<T extends string>({ label, options, recommended, selected, acceptable }: AlignmentProps<T>) {
  const recommendation = options.find(({ id }) => id === recommended)?.label
  const pick = options.find(({ id }) => id === selected)
  return (
    <div className="min-w-0 rounded-lg border border-[var(--line)] bg-[var(--surface2)]/30 px-2.5 py-1.5 text-xs leading-snug">
      <dt className="text-[var(--ink2)]">{label}</dt>
      <dd className="mt-0.5 flex flex-wrap items-center gap-1.5 font-semibold text-[var(--ink)]">
        {recommendation}
        {pick && (recommended === selected ? (
          <span className={cn(matchPill, OK)}><Check className="size-3 text-[var(--ok)]" aria-hidden="true" /> 一致</span>
        ) : acceptable?.includes(pick.id) ? (
          <span className={cn(matchPill, METHOD)}><Check className="size-3" aria-hidden="true" /> {pick.shortLabel} 同样可行</span>
        ) : (
          <span className={cn(matchPill, WARN)}>你选了{pick.shortLabel}，本题更适合{recommendation}</span>
        ))}
      </dd>
    </div>
  )
}

interface MatchFeedbackProps {
  question: MaterialMatchQuestion
  selected: ReadonlySet<DrawerPhraseId>
  plugin: MatchPluginChoice | null
  conclusion: MatchConclusionChoice | null
  titleRef: Ref<HTMLHeadingElement>
}

function MatchFeedback({ question, selected, plugin, conclusion, titleRef }: MatchFeedbackProps) {
  const coreHits = question.corePhrases.filter((id) => selected.has(id)).length
  const borrowed = question.acceptablePhrases.filter((id) => selected.has(id)).length
  const offTrack = [...selected].filter((id) => !question.corePhrases.includes(id) && !question.acceptablePhrases.includes(id))
  return (
    <section aria-labelledby="match-feedback-title" className="paper-card space-y-3 p-3 sm:p-4">
      <h2 id="match-feedback-title" ref={titleRef} tabIndex={-1} className="scroll-mt-[4.25rem] font-editorial text-[calc(17px*var(--font-scale))] font-bold text-[var(--ink)] focus:outline-none lg:scroll-mt-6">搭配反馈</h2>
      <div className="flex flex-wrap gap-1.5">
        {selected.size > 0 ? (
          <>
            <span className={cn(matchPill, 'px-2 py-1 text-xs tabular-nums', coreHits >= Math.min(2, question.corePhrases.length) ? OK : METHOD)}>主力命中 {coreHits} / {question.corePhrases.length}</span>
            {borrowed > 0 && <span className={cn(matchPill, OK, 'px-2 py-1 text-xs tabular-nums')}>合理借用 {borrowed} 条</span>}
            {offTrack.length > 0 && <span className={cn(matchPill, WARN, 'px-2 py-1 text-xs tabular-nums')}>方向提醒 {offTrack.length} 条</span>}
          </>
        ) : <span className={cn(matchPill, METHOD, 'px-2 py-1 text-xs')}>直接查看参考搭配</span>}
      </div>
      <dl className="grid gap-1.5 sm:grid-cols-2">
        <Alignment label="推荐中段插件" options={PLUGIN_OPTIONS} recommended={question.recommendedPlugin} selected={plugin} acceptable={question.acceptablePlugins} />
        <Alignment label="推荐尾段收尾" options={CONCLUSION_OPTIONS} recommended={question.recommendedConclusion} selected={conclusion} acceptable={question.acceptableConclusions} />
      </dl>
      <div className="rounded-r-lg border-l-[3px] border-[var(--accent)]/60 bg-[var(--accent-soft)]/35 px-3 py-2">
        <h3 className="text-xs font-bold text-[var(--accent-ink)]">破题思路</h3>
        <p className="mt-0.5 text-[calc(13px*var(--font-scale))] leading-relaxed text-[var(--ink)]">{question.strategyZh}</p>
      </div>
      <section aria-labelledby="match-core-title">
        <h3 id="match-core-title" className="mb-1 text-sm font-bold text-[var(--ink)]">主力推荐</h3>
        <ul className="divide-y divide-[var(--line)] rounded-lg border border-[var(--line)]">
          {question.corePhrases.map((id) => {
            const phrase = DRAWER_PHRASE_MAP[id]
            const hit = selected.has(id)
            return (
              <li key={id} className="px-2.5 py-1.5">
                <div className="flex flex-wrap items-center gap-1">
                  <PhraseTags phrase={phrase} />
                  <span className={cn(matchPill, 'ml-auto', hit ? OK : METHOD)}>
                    {hit && <Check className="size-3 text-[var(--ok)]" aria-hidden="true" />} {hit ? '已命中' : '主力补充'}
                  </span>
                </div>
                <p className="mt-0.5 text-[calc(13px*var(--font-scale))] font-semibold leading-snug">{phrase.zhCue}</p>
                <p className="font-english break-words text-[calc(13px*var(--font-scale))] leading-snug text-[var(--ink2)]" lang="en">{phrase.enPhrase}</p>
              </li>
            )
          })}
        </ul>
      </section>
      {question.acceptablePhrases.length > 0 && (
        <section aria-labelledby="match-borrow-title">
          <h3 id="match-borrow-title" className="mb-1.5 text-sm font-bold text-[var(--ink)]">也可合理借用</h3>
          <ul className="flex flex-wrap gap-1">
            {question.acceptablePhrases.map((id) => {
              const phrase = DRAWER_PHRASE_MAP[id]
              const hit = selected.has(id)
              return (
                <li key={id} className={cn(matchPill, 'px-2 py-1', hit ? OK : 'bg-[var(--surface2)] text-[var(--ink2)]')}>
                  {hit && <span className="inline-flex shrink-0 items-center gap-0.5"><Check className="size-3 text-[var(--ok)]" aria-hidden="true" /> 合理借用 ·</span>}
                  {phrase.badgeLabel} · {phrase.zhCue}
                </li>
              )
            })}
          </ul>
        </section>
      )}
      {offTrack.length > 0 && (
        <section aria-labelledby="match-direction-title" className="rounded-lg bg-[var(--warn-soft)]/80 px-2.5 py-2">
          <h3 id="match-direction-title" className="text-sm font-bold text-[var(--ink)]">方向提醒</h3>
          <ul className="mt-1 flex flex-wrap gap-1">
            {offTrack.map((id) => {
              const phrase = DRAWER_PHRASE_MAP[id]
              return <li key={id} className={cn(matchPill, 'bg-[var(--surface)] text-[var(--ink2)]')}>{phrase.badgeLabel} · {phrase.zhCue}</li>
            })}
          </ul>
          <p className="mt-1.5 text-[calc(13px*var(--font-scale))] leading-relaxed text-[var(--ink)]">{question.offTrackHintZh}</p>
        </section>
      )}
    </section>
  )
}

function AdaptationHighlights({ paragraph, adaptations, selected }: {
  paragraph: string
  adaptations: PhraseAdaptation[]
  selected: ReadonlySet<DrawerPhraseId>
}) {
  const lower = paragraph.toLowerCase()
  const spans: Array<{ start: number; end: number; id: DrawerPhraseId }> = []
  const candidates: Array<{ phraseId: DrawerPhraseId; needle: string }> = []
  for (const { phraseId, usedAs } of adaptations) {
    const full = usedAs.trim().toLowerCase()
    if (full) candidates.push({ phraseId, needle: full })
    for (const part of full.split(/\s+(?:and|rather than)\s+/)) {
      if (part !== full && part.split(/\s+/).length >= 2) {
        candidates.push({ phraseId, needle: part })
      }
    }
  }
  candidates.sort((a, b) => b.needle.length - a.needle.length)

  for (const { phraseId, needle } of candidates) {
    for (let start = lower.indexOf(needle); start !== -1; start = lower.indexOf(needle, start + 1)) {
      const end = start + needle.length
      const before = start > 0 ? lower[start - 1] : ' '
      const after = end < lower.length ? lower[end] : ' '
      if (/[a-z0-9]/.test(before) || /[a-z0-9]/.test(after)) continue
      if (!spans.some((span) => start < span.end && end > span.start)) spans.push({ start, end, id: phraseId })
    }
  }
  spans.sort((a, b) => a.start - b.start)

  return (
    <p className="font-english reading-prose break-words">
      {spans.map(({ start, end, id }, index) => {
        const hit = selected.has(id)
        return (
          <Fragment key={start}>
            {paragraph.slice(spans[index - 1]?.end ?? 0, start)}
            <mark className={cn('box-decoration-clone rounded-sm border-b-2 px-0.5 text-[var(--ink)]', hit ? 'border-[var(--ok)] bg-[var(--ok-soft)]' : 'border-[var(--method)] bg-[var(--method-soft)]')}>
              {paragraph.slice(start, end)}
            </mark>
            <sup aria-hidden="true" className={cn('mx-0.5 whitespace-nowrap rounded px-0.5 font-sans text-[0.65em] font-bold', hit ? OK : METHOD)}>
              {DRAWER_PHRASE_MAP[id].badgeLabel}
            </sup>
          </Fragment>
        )
      })}
      {paragraph.slice(spans.at(-1)?.end ?? 0)}
    </p>
  )
}

const HIGHLIGHT_MODES = [
  { id: 'phrases', label: '抽屉词条高亮' },
  { id: 'spine', label: '纯骨架高亮' },
  { id: 'plain', label: '纯文本' },
] as const

function MatchModel({ question, selected }: Pick<MatchFeedbackProps, 'question' | 'selected'>) {
  const [mode, setMode] = useState<(typeof HIGHLIGHT_MODES)[number]['id']>('phrases')
  const conclusionLabel = CONCLUSION_OPTIONS.find(({ id }) => id === question.recommendedConclusion)?.label
  const blocks = [
    { label: `中段 · 6 句底座 · 插件 ${question.recommendedPlugin}`, paragraph: question.bodyParagraph },
    { label: `尾段 · ${conclusionLabel}`, paragraph: question.conclusionParagraph },
  ]
  return (
    <section aria-labelledby="match-model-title" className="paper-card space-y-3.5 p-3 sm:p-4">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5">
          <h2 id="match-model-title" className="font-editorial text-[calc(17px*var(--font-scale))] font-bold text-[var(--ink)]">锁定模板示范</h2>
          <div role="group" aria-label="示范高亮方式" className="inline-grid grid-cols-[auto_auto_auto] gap-0.5 rounded-lg border border-[var(--line)] bg-[var(--surface2)]/65 p-0.5">
            {HIGHLIGHT_MODES.map((option) => (
              <button type="button" key={option.id} aria-pressed={mode === option.id} className={cn(matchSegment, 'whitespace-nowrap px-2')} onClick={() => setMode(option.id)}>
                {option.label}
              </button>
            ))}
          </div>
        </div>
        {mode === 'phrases' && (
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--ink2)]">
            <span className="inline-flex items-center gap-1">
              <span className="inline-block h-2.5 w-2.5 rounded-xs border-b-2 border-[var(--ok)] bg-[var(--ok-soft)]" aria-hidden="true" />
              你已选中的词条
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="inline-block h-2.5 w-2.5 rounded-xs border-b-2 border-[var(--method)] bg-[var(--method-soft)]" aria-hidden="true" />
              参考补充词条
            </span>
          </div>
        )}
        {mode === 'spine' && (
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--ink2)]">
            <span className="colorify-verb">蓝=骨架动词</span>
            <span className="colorify-connector">红=逻辑衔接</span>
            <span className="colorify-chunk">绿=固定收尾/状语</span>
            <span className="text-[var(--ink3)]">（未标色处 = 题干词 + 你选的抽屉词条）</span>
          </div>
        )}
      </div>
      <div className="space-y-3">
        {blocks.map(({ label, paragraph }) => (
          <div key={label} className="space-y-1 rounded-lg border border-[var(--line)] bg-[var(--bg)]/40 px-2.5 py-2 sm:px-3">
            <h3 className="text-xs font-bold text-[var(--ink2)]">{label}</h3>
            <div lang="en" className="text-[var(--ink)]">
              {mode === 'phrases' && <AdaptationHighlights paragraph={paragraph} adaptations={question.adaptations} selected={selected} />}
              {mode === 'spine' && <ColorifiedSegments segments={highlightModelParagraph(paragraph, 'partB')} />}
              {mode === 'plain' && <p className="font-english reading-prose">{paragraph}</p>}
            </div>
          </div>
        ))}
      </div>
      <section aria-labelledby="match-adapt-title">
        <h3 id="match-adapt-title" className="font-editorial text-sm font-bold text-[var(--ink)]">词条嵌入与现场微调</h3>
        <ul className="mt-1 divide-y divide-[var(--line)]">
          {question.adaptations.map(({ phraseId, usedAs, noteZh }, index) => {
            const phrase = DRAWER_PHRASE_MAP[phraseId]
            const parsed = /^(原样[^：:]*|精简[^：:]*|微调[^：:]*|半句[^：:]*)[：:]\s*(.+)$/.exec(noteZh)
            const kind = parsed?.[1]
            const detail = parsed?.[2] ?? noteZh
            const isDirect = Boolean(kind && (kind.startsWith('原样') || kind.startsWith('精简')))
            return (
              <li key={`${phraseId}-${index}`} className="space-y-1 py-2">
                <div className="flex flex-wrap gap-1"><PhraseTags phrase={phrase} /></div>
                <p className="text-[calc(13px*var(--font-scale))] leading-snug text-[var(--ink2)]">
                  {phrase.zhCue} · <span lang="en" className="font-english leading-snug">{phrase.enPhrase}</span>
                </p>
                <p className="flex items-baseline gap-1.5 text-[calc(13px*var(--font-scale))] text-[var(--ink)]">
                  <span className="text-[var(--method-ink)]" aria-hidden="true">→</span>
                  <strong lang="en" className="font-english break-words leading-snug">{usedAs}</strong>
                </p>
                <p className="text-[calc(12px*var(--font-scale))] leading-snug text-[var(--ink2)]">
                  {kind && <span className={cn(matchPill, 'mr-1', isDirect ? OK : WARN)}>{kind}</span>}
                  {detail}
                </p>
              </li>
            )
          })}
        </ul>
      </section>
    </section>
  )
}

interface MatchResultProps extends MatchFeedbackProps {
  canAdvance: boolean
  canRandom: boolean
  onRetry: () => void
  onRandom: () => void
  onNext: () => void
}

export function MatchResult({ question, selected, plugin, conclusion, titleRef, canAdvance, canRandom, onRetry, onRandom, onNext }: MatchResultProps) {
  return (
    <div className="space-y-3.5">
      <MatchFeedback question={question} selected={selected} plugin={plugin} conclusion={conclusion} titleRef={titleRef} />
      <MatchModel question={question} selected={selected} />
      <div aria-label="揭晓后操作" role="group" className="flex flex-wrap justify-end gap-1.5">
        <button type="button" className={matchOutline} onClick={onRetry}>再选一次</button>
        <button type="button" className={matchOutline} onClick={onRandom} disabled={!canRandom}><Shuffle className="size-3.5" aria-hidden="true" /> 随机下一题</button>
        <button type="button" className={matchPrimary} onClick={onNext} disabled={!canAdvance}>下一题 <ArrowRight className="size-3.5" aria-hidden="true" /></button>
      </div>
    </div>
  )
}
