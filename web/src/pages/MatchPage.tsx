import { useEffect, useRef, useState, type RefObject } from 'react'
import { List, Shuffle } from 'lucide-react'
import { MatchDirectory, MATCH_POOL_LABELS, matchOutline, matchSegment } from '@/components/match/MatchControls'
import { MatchDrawers } from '@/components/match/MatchDrawers'
import { MatchPrompt } from '@/components/match/MatchPrompt'
import { MatchResult } from '@/components/match/MatchResult'
import { MatchMobileActions, MatchSelection } from '@/components/match/MatchSelection'
import { Switch } from '@/components/ui/switch'
import {
  DRAWER_GROUPS, MATERIAL_MATCH_QUESTIONS,
  type DrawerPhraseId, type MatchConclusionChoice, type MatchDrawerId, type MatchPluginChoice, type MatchPool, type MaterialMatchQuestion,
} from '@/data/material-match'
import type { Navigate } from '@/lib/useHashRoute'
import { cn } from '@/lib/utils'
import { useStudyStore } from '@/store/useStudyStore'

type PoolFilter = MatchPool | 'all'

const QUESTIONS = MATERIAL_MATCH_QUESTIONS
const POOLS: Array<{ id: PoolFilter; label: string; questions: MaterialMatchQuestion[] }> = [
  { id: 'all', label: '全部', questions: QUESTIONS },
  { id: 'exam', label: MATCH_POOL_LABELS.exam, questions: QUESTIONS.filter(({ pool }) => pool === 'exam') },
  { id: 'everyday', label: MATCH_POOL_LABELS.everyday, questions: QUESTIONS.filter(({ pool }) => pool === 'everyday') },
]

interface MatchPageProps {
  routeParam?: string
  onNavigate: Navigate
  onOpenQuickCard: (id: string) => void
  shortcutsSuspended: boolean
}

function scrollToPanel(element: HTMLElement | null, smooth = false) {
  if (!element) return
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  element.scrollIntoView({ block: 'start', behavior: smooth && !reducedMotion ? 'smooth' : 'instant' })
}

export function MatchPage({ routeParam, onNavigate, onOpenQuickCard, shortcutsSuspended }: MatchPageProps) {
  const progress = useStudyStore((state) => state.matchProgress)
  const [pool, setPool] = useState<PoolFilter>('all')
  const [onlyUnpracticed, setOnlyUnpracticed] = useState(false)
  const [chineseOnly, setChineseOnly] = useState(false)
  const [directoryOpen, setDirectoryOpen] = useState(false)
  const [previousRoute, setPreviousRoute] = useState(routeParam)
  const promptTitle = useRef<HTMLHeadingElement>(null)
  const emptyMessage = useRef<HTMLHeadingElement>(null)
  const focusOnJump = useRef(false)
  const linkedQuestion = QUESTIONS.find(({ id }) => id === routeParam)

  if (routeParam !== previousRoute) {
    setPreviousRoute(routeParam)
    // A search result or browser history can point outside the current pool.
    if (linkedQuestion && pool !== 'all' && pool !== linkedQuestion.pool) setPool('all')
    if (linkedQuestion && onlyUnpracticed && progress[linkedQuestion.id]?.completed) setOnlyUnpracticed(false)
  }

  const poolQuestions = POOLS.find(({ id }) => id === pool)?.questions ?? QUESTIONS
  const practiced = (id: string) => Boolean(progress[id]?.completed)
  const eligible = onlyUnpracticed ? poolQuestions.filter(({ id }) => !practiced(id)) : poolQuestions
  const question = linkedQuestion && poolQuestions.includes(linkedQuestion) ? linkedQuestion : eligible[0]
  const questionId = question?.id
  const currentIndex = question ? poolQuestions.indexOf(question) : -1
  const poolPracticed = poolQuestions.filter(({ id }) => practiced(id)).length
  const totalPracticed = QUESTIONS.filter(({ id }) => practiced(id)).length

  useEffect(() => {
    if (!focusOnJump.current) return
    focusOnJump.current = false
    const target = promptTitle.current ?? emptyMessage.current
    target?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [questionId])

  function chooseFilter(nextPool: PoolFilter, unpracticed: boolean) {
    const nextQuestions = POOLS.find(({ id }) => id === nextPool)?.questions ?? QUESTIONS
    const available = unpracticed ? nextQuestions.filter(({ id }) => !practiced(id)) : nextQuestions
    const next = question && available.includes(question) ? question : available[0]
    setPool(nextPool)
    setOnlyUnpracticed(unpracticed)
    if (next?.id !== routeParam) onNavigate('match', next?.id)
  }

  function jump(id?: string, focus = true) {
    if (id === questionId) return
    focusOnJump.current = focus
    onNavigate('match', id)
  }

  function stepTarget(direction: -1 | 1) {
    if (!question) return undefined
    const currentIndex = poolQuestions.indexOf(question)
    for (let offset = 1; offset < poolQuestions.length; offset++) {
      const index = (currentIndex + direction * offset + poolQuestions.length) % poolQuestions.length
      const alternate = poolQuestions[index]
      if (eligible.includes(alternate)) return alternate.id
    }
    return undefined
  }

  const previousId = stepTarget(-1)
  const nextId = stepTarget(1)
  const exhausted = onlyUnpracticed && eligible.length === 0
  const canAdvance = Boolean(nextId || (question && exhausted))
  const otherQuestions = poolQuestions.filter(({ id }) => id !== questionId)
  const unpracticedOthers = otherQuestions.filter(({ id }) => !practiced(id))
  const randomChoices = unpracticedOthers.length > 0
    ? unpracticedOthers
    : onlyUnpracticed || (question && !practiced(question.id)) ? [] : otherQuestions

  function randomNext() {
    const pick = randomChoices[Math.floor(Math.random() * randomChoices.length)]
    if (pick) jump(pick.id)
  }

  function selectDirectoryQuestion(id: string) {
    const target = QUESTIONS.find((item) => item.id === id)
    if (!target) return
    if (pool !== 'all' && pool !== target.pool) setPool(target.pool)
    if (onlyUnpracticed && practiced(id)) setOnlyUnpracticed(false)
    setDirectoryOpen(false)
    jump(id, false)
  }

  return (
    <div className="min-w-0 space-y-3.5 [&_button]:scroll-mb-36 lg:[&_button]:scroll-mb-4">
      <header className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <div className="flex items-baseline gap-2.5">
            <h1 className="font-editorial text-[calc(23px*var(--font-scale))] font-bold leading-tight tracking-tight text-[var(--ink)] sm:text-[calc(27px*var(--font-scale))]">素材搭配</h1>
            <span className="whitespace-nowrap text-xs font-semibold text-[var(--accent-ink)] tabular-nums">已练 {totalPracticed} / {QUESTIONS.length}</span>
          </div>
          <div className="flex flex-wrap items-center gap-1 sm:gap-1.5">
            <label className="inline-flex min-h-9 cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg border border-[var(--line)] bg-[var(--surface)] px-1.5 text-xs font-semibold text-[var(--ink2)] sm:gap-1.5 sm:px-2">
              仅看中文
              <Switch
                checked={chineseOnly}
                onCheckedChange={setChineseOnly}
                className="scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--method)]"
              />
            </label>
            <MatchDirectory open={directoryOpen} onOpenChange={setDirectoryOpen} progress={progress} activeId={questionId} onSelect={selectDirectoryQuestion}>
              <button type="button" className={cn(matchOutline, 'gap-1 whitespace-nowrap px-1.5 tabular-nums sm:gap-1.5 sm:px-2')}>
                <List className="size-3.5" aria-hidden="true" /> 题单目录 <span>({currentIndex >= 0 ? `${currentIndex + 1}/${poolQuestions.length}` : `${poolPracticed}/${poolQuestions.length}`})</span>
              </button>
            </MatchDirectory>
            <button type="button" onClick={randomNext} disabled={!randomChoices.length} className={cn(matchOutline, 'gap-1 whitespace-nowrap px-1.5 sm:gap-1.5 sm:px-2')}>
              <Shuffle className="size-3.5" aria-hidden="true" /> 随机抽题
            </button>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <div role="group" aria-label="题池" className="inline-grid grid-cols-[auto_auto_auto] gap-0.5 rounded-lg border border-[var(--line)] bg-[var(--surface2)]/75 p-0.5">
            {POOLS.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={pool === option.id}
                onClick={() => chooseFilter(option.id, onlyUnpracticed)}
                className={cn(matchSegment, 'whitespace-nowrap px-1.5 sm:px-2.5')}
              >
                {option.label} <span className="tabular-nums">{option.questions.length}</span>
              </button>
            ))}
          </div>
          <button type="button" aria-pressed={onlyUnpracticed} onClick={() => chooseFilter(pool, !onlyUnpracticed)} className={cn(matchOutline, 'whitespace-nowrap px-2 aria-pressed:border-[var(--accent)]/45 aria-pressed:bg-[var(--accent-soft)] aria-pressed:text-[var(--accent-ink)]')}>仅看未练</button>
        </div>
      </header>

      {question ? (
        <MatchRound
          key={question.id}
          question={question}
          practiced={practiced(question.id)}
          chineseOnly={chineseOnly}
          shortcutsSuspended={shortcutsSuspended || directoryOpen}
          promptTitle={promptTitle}
          canGoBack={Boolean(previousId)}
          canAdvance={canAdvance}
          canRandom={randomChoices.length > 0}
          onPrevious={() => jump(previousId)}
          onNext={() => jump(nextId)}
          onRandom={randomNext}
          onOpenBase={() => onOpenQuickCard('B-M-00')}
          onOpenExam={(year) => onNavigate('exams', String(year))}
        />
      ) : (
        <section className="paper-card space-y-3 px-4 py-6 sm:px-5">
          <h2 ref={emptyMessage} tabIndex={-1} className="scroll-mt-16 font-editorial text-lg font-bold text-[var(--ink)] focus:outline-none">当前池已全刷完</h2>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={matchOutline} onClick={() => chooseFilter(pool, false)}>查看全部题目</button>
            {pool !== 'all' && (
              <button type="button" className={matchOutline} onClick={() => chooseFilter(pool === 'exam' ? 'everyday' : 'exam', true)}>
                切换到{MATCH_POOL_LABELS[pool === 'exam' ? 'everyday' : 'exam']}
              </button>
            )}
          </div>
        </section>
      )}
    </div>
  )
}

interface MatchRoundProps {
  question: MaterialMatchQuestion
  practiced: boolean
  chineseOnly: boolean
  shortcutsSuspended: boolean
  promptTitle: RefObject<HTMLHeadingElement | null>
  canGoBack: boolean
  canAdvance: boolean
  canRandom: boolean
  onPrevious: () => void
  onNext: () => void
  onRandom: () => void
  onOpenBase: () => void
  onOpenExam: (year: number) => void
}

const FIRST_DRAWER = DRAWER_GROUPS[0].id

function MatchRound({
  question, practiced, chineseOnly, shortcutsSuspended, promptTitle, canGoBack, canAdvance, canRandom,
  onPrevious, onNext, onRandom, onOpenBase, onOpenExam,
}: MatchRoundProps) {
  const recordAttempt = useStudyStore((state) => state.recordMatchAttempt)
  const [selected, setSelected] = useState<Set<DrawerPhraseId>>(() => new Set())
  const [seen, setSeen] = useState<Set<DrawerPhraseId>>(() => new Set())
  const [plugin, setPlugin] = useState<MatchPluginChoice | null>(null)
  const [conclusion, setConclusion] = useState<MatchConclusionChoice | null>(null)
  const [activeDrawer, setActiveDrawer] = useState<MatchDrawerId>(FIRST_DRAWER)
  const [showSpine, setShowSpine] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const [inspectDrawers, setInspectDrawers] = useState(false)
  const workspace = useRef<HTMLDivElement>(null)
  const feedbackTitle = useRef<HTMLHeadingElement>(null)
  const focusWorkspace = useRef(false)

  useEffect(() => {
    if (!focusWorkspace.current) return
    focusWorkspace.current = false
    const region = workspace.current
    const target = revealed ? feedbackTitle.current : region
    target?.focus({ preventScroll: true })
    const mobile = !window.matchMedia('(min-width: 1024px)').matches
    const top = region?.getBoundingClientRect().top ?? 0
    if (mobile || top < 20 || top > window.innerHeight - 100) scrollToPanel(region, mobile)
  }, [revealed])

  function togglePhrase(id: DrawerPhraseId) {
    setSelected((current) => {
      const next = new Set(current)
      if (!next.delete(id)) next.add(id)
      return next
    })
    if (chineseOnly) setSeen((current) => new Set(current).add(id))
  }

  function reveal() {
    if (revealed) return
    const hits = question.corePhrases.filter((id) => selected.has(id)).length
    focusWorkspace.current = true
    setRevealed(true)
    recordAttempt(question.id, hits, question.corePhrases.length)
  }

  function retry() {
    setSelected(new Set())
    setSeen(new Set())
    setPlugin(null)
    setConclusion(null)
    setActiveDrawer(FIRST_DRAWER)
    setShowSpine(false)
    setInspectDrawers(false)
    focusWorkspace.current = true
    setRevealed(false)
  }

  useEffect(() => {
    if (shortcutsSuspended) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.isComposing || event.keyCode === 229 || event.repeat ||
          event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      const target = event.target instanceof Element ? event.target : null
      if (target?.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"], [role="dialog"]')) return

      if (/^[1-6]$/.test(event.key) && (!revealed || inspectDrawers)) {
        event.preventDefault()
        const targetDrawer = DRAWER_GROUPS[Number(event.key) - 1]
        if (targetDrawer) setActiveDrawer(targetDrawer.id)
      } else if (event.key === 'ArrowLeft' && canGoBack) {
        event.preventDefault()
        onPrevious()
      } else if (event.key === 'ArrowRight' && canAdvance) {
        event.preventDefault()
        onNext()
      } else if (event.key === 'Enter' && !target?.closest('button, a, summary, [role="button"], [role="link"], [role="switch"]')) {
        if (!revealed || canAdvance) {
          event.preventDefault()
          if (revealed) onNext()
          else reveal()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  return (
    <div className="space-y-3.5">
      <div className="grid items-start gap-3.5 lg:grid-cols-12 lg:gap-4">
        <div className="contents lg:sticky lg:top-6 lg:col-span-5 lg:block lg:min-w-0 lg:space-y-3.5">
          <MatchPrompt
            question={question}
            practiced={practiced}
            canGoBack={canGoBack}
            canAdvance={canAdvance}
            onPrevious={onPrevious}
            onNext={onNext}
            onOpenBase={onOpenBase}
            onOpenExam={onOpenExam}
            titleRef={promptTitle}
          />
          <MatchSelection
            selected={selected}
            plugin={plugin}
            conclusion={conclusion}
            revealed={revealed}
            canAdvance={canAdvance}
            onRemove={togglePhrase}
            onClear={() => setSelected(new Set())}
            onPlugin={(id) => setPlugin((current) => current === id ? null : id)}
            onConclusion={(id) => setConclusion((current) => current === id ? null : id)}
            onReveal={reveal}
            onRetry={retry}
            onNext={onNext}
          />
        </div>

        <div ref={workspace} tabIndex={-1} className="order-2 min-w-0 scroll-mt-[4.25rem] space-y-2.5 focus:outline-none lg:order-none lg:col-span-7 lg:scroll-mt-6">
          {revealed && (
            <div role="group" aria-label="揭晓后视图" className="inline-grid grid-cols-2 gap-0.5 rounded-xl border border-[var(--line)] bg-[var(--surface2)]/75 p-1">
              <button type="button" aria-pressed={!inspectDrawers} onClick={() => setInspectDrawers(false)} className={cn(matchSegment, 'px-2.5')}>搭配解析与示范</button>
              <button type="button" aria-pressed={inspectDrawers} onClick={() => setInspectDrawers(true)} className={cn(matchSegment, 'px-2.5')}>回看六套词库</button>
            </div>
          )}
          {(!revealed || inspectDrawers) && (
            <MatchDrawers
              question={question}
              activeDrawer={activeDrawer}
              onDrawerChange={setActiveDrawer}
              selected={selected}
              selectedPlugin={plugin}
              selectedConclusion={conclusion}
              seen={seen}
              chineseOnly={chineseOnly}
              inspecting={revealed}
              showSpine={showSpine}
              onToggleSpine={() => setShowSpine((current) => !current)}
              onTogglePhrase={togglePhrase}
            />
          )}
          {revealed && (
            <div hidden={inspectDrawers}>
              <MatchResult
                question={question}
                selected={selected}
                plugin={plugin}
                conclusion={conclusion}
                titleRef={feedbackTitle}
                canAdvance={canAdvance}
                canRandom={canRandom}
                onRetry={retry}
                onRandom={onRandom}
                onNext={onNext}
              />
            </div>
          )}
        </div>
      </div>
      <MatchMobileActions
        selectedCount={selected.size}
        plugin={plugin}
        conclusion={conclusion}
        revealed={revealed}
        canAdvance={canAdvance}
        onReveal={reveal}
        onRetry={retry}
        onNext={onNext}
      />
    </div>
  )
}
