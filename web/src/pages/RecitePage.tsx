import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowLeft, Bookmark, BookOpen, CheckCircle2, Eye, Keyboard, MousePointerClick, RotateCcw } from 'lucide-react'
import { InlinePhrase } from '@/components/ColorifiedText'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { ALL_FLASHCARDS } from '@/data/content'
import { DECK_LABELS, getFlashcardsByHandbookCard, RECITE_GROUP_LABELS } from '@/data/flashcards'
import { HANDBOOK_CARDS } from '@/data/handbook-cards'
import { isCardDue, isCardLearned, previewIntervals, type FsrsCardState, type FsrsRating } from '@/lib/fsrs'
import { checkSpelling, parseClozeSegments } from '@/lib/spelling-diff'
import { cn, getTodayKey } from '@/lib/utils'
import { useStudyStore } from '@/store/useStudyStore'
import type { Navigate } from '@/lib/useHashRoute'
import type { FlashcardDeckId, FlashcardItem } from '@/types/content'

interface RecitePageProps {
  routeQuery: Record<string, string>
  onNavigate: Navigate
  onOpenQuickCard: (cardId: string) => void
  shortcutsSuspended: boolean
}

type InputMode = 'tap' | 'type'
type Session = { title: string; cards: FlashcardItem[]; mode: InputMode }
type UndoSnapshot = {
  cardId: string
  previous: FsrsCardState | undefined
  appended: boolean
  reviewDay: string
  mode: InputMode
  revealed: Record<number, boolean>
  typed: Record<number, string>
}

const ANGLE_SHORT_LABELS: Record<string, string> = {
  'B-A-01': '视角1·数字AI',
  'B-A-02': '视角2·消费文旅',
  'B-A-03': '视角3·健康减压',
  'B-A-04': '视角4·成长职场',
  'B-A-05': '视角5·公服政策',
}
const ANGLES = HANDBOOK_CARDS.filter((card) => card.angleRows)
const SPELLING_CARDS = ALL_FLASHCARDS.filter((card) => card.deck === 'spelling')
const TOPICS = [
  {
    deck: 'drills-partB',
    groups: [
      { sub: 'b-g1', label: '句2·特质' }, { sub: 'b-g2', label: '句3·赋能' },
      { sub: 'b-g3', label: '插件B' }, { sub: 'b-g4', label: '插件A+尾' },
    ],
  },
  {
    deck: 'drills-partA',
    groups: [
      { sub: 'a-g1', label: '第1组·活动邀约介绍' }, { sub: 'a-g2', label: '第2组·建议计划辩题' },
      { sub: 'a-g3', label: '第3组·感谢道歉投诉' },
    ],
  },
  {
    deck: 'templates',
    groups: [
      { sub: 'b-intro', label: '大作文首段' }, { sub: 'b-body', label: '中段与尾段' }, { sub: 'a-shell', label: '小作文外壳' },
    ],
  },
] as const

function limitBatch(cards: FlashcardItem[], size: number) {
  return size ? cards.slice(0, size) : cards
}

function resolveSession(query: Record<string, string>, batchSize: number): Session | null {
  if (query.autostart !== '1') return null
  if (query.flashcard) {
    const card = ALL_FLASHCARDS.find((item) => item.id === query.flashcard)
    return card ? { title: card.title, cards: [card], mode: card.isSpelling ? 'type' : 'tap' } : null
  }
  if (query.card) {
    const handbook = HANDBOOK_CARDS.find((card) => card.id === query.card)
    const cards = getFlashcardsByHandbookCard(ALL_FLASHCARDS, query.card)
    return handbook && cards.length ? { title: handbook.title, cards, mode: 'tap' } : null
  }
  const deck = query.deck as FlashcardDeckId | undefined
  const { sub, angle } = query
  if (!deck && !angle && !sub) return null
  const cards = ALL_FLASHCARDS.filter((card) =>
    (!deck || card.deck === deck) && (!sub || card.subGroup === sub) && (!angle || card.angleId === angle),
  )
  const first = cards[0]
  if (!first) return null
  const title = ANGLES.find((card) => card.id === angle)?.title ||
    (sub && first.subGroup ? RECITE_GROUP_LABELS[first.subGroup] : DECK_LABELS[first.deck])
  const direct = Boolean(sub || angle || deck === 'spelling')
  return { title, cards: direct ? cards : limitBatch(cards, batchSize), mode: first.deck === 'spelling' ? 'type' : 'tap' }
}

export function RecitePage({ routeQuery, onNavigate, onOpenQuickCard, shortcutsSuspended }: RecitePageProps) {
  const fsrsCards = useStudyStore((state) => state.fsrsCards)
  const dailyActivity = useStudyStore((state) => state.dailyActivity)
  const dailyNewLimit = useStudyStore((state) => state.dailyNewLimit)
  const [batchSize, setBatchSize] = useState(10)
  const [localSession, setLocalSession] = useState<Session | null>(null)
  const lobbyHeading = useRef<HTMLHeadingElement>(null)
  const routeKey = JSON.stringify(routeQuery)
  const routedSession = resolveSession(routeQuery, batchSize)
  const session = routedSession ?? localSession
  const showingLobby = !session
  const sourceCard = routeQuery.from === 'study' && routeQuery.card &&
    HANDBOOK_CARDS.find((card) => card.id === routeQuery.card)

  useEffect(() => setLocalSession(null), [routeKey])
  useLayoutEffect(() => {
    if (showingLobby) lobbyHeading.current?.focus()
  }, [showingLobby])

  const showLobby = () => {
    setLocalSession(null)
    onNavigate('recite')
  }

  if (session) {
    return (
      <ReciteSession
        key={routedSession ? routeKey : 'lobby-session'}
        session={session}
        shortcutsSuspended={shortcutsSuspended}
        onLobby={showLobby}
        onHandbook={sourceCard ? () => onNavigate('study', undefined, { part: sourceCard.part, card: sourceCard.id }) : undefined}
        onExams={() => onNavigate('exams')}
        onOpenQuickCard={onOpenQuickCard}
      />
    )
  }

  const now = Date.now()
  const today = getTodayKey()
  const todayReviews = dailyActivity[today]?.reviews ?? 0
  const due = ALL_FLASHCARDS.filter((card) => isCardDue(fsrsCards[card.id], now))
  const learnedCount = ALL_FLASHCARDS.filter((card) => isCardLearned(fsrsCards[card.id])).length
  const fresh = ALL_FLASHCARDS.filter((card) => !isCardLearned(fsrsCards[card.id]))
  const dueIds = new Set(due.map((card) => card.id))
  const quota = Math.max(0, dailyNewLimit - todayReviews)
  const plan = limitBatch([...due, ...fresh.filter((card) => !dueIds.has(card.id)).slice(0, quota)], batchSize)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 ref={lobbyHeading} tabIndex={-1} className="scroll-mt-16 rounded-sm font-editorial text-xl font-bold sm:text-2xl">挖空背诵</h2>
        <div role="group" aria-label="今日计划和整组全刷的每轮题量" className="flex gap-1 rounded-xl border bg-[var(--surface)] p-1">
          {[10, 20, 0].map((size) => (
            <button key={size} type="button" aria-pressed={batchSize === size} onClick={() => setBatchSize(size)} className={cn(
              'cursor-pointer rounded-lg px-3 py-1 text-xs font-medium', batchSize === size ? 'bg-[var(--accent)] text-[#fffdf9]' : 'text-[var(--ink2)]',
            )}>
              {size ? `${size} 题` : '全部'}
            </button>
          ))}
        </div>
      </div>

      <dl className="grid grid-cols-3 gap-2.5">
        {[['待复习', due.length], ['今日已背', todayReviews], ['总覆盖', `${learnedCount}/${ALL_FLASHCARDS.length}`]].map(([label, value]) => (
          <div key={label} className="paper-card px-3.5 py-2.5">
            <dt className="text-xs text-[var(--ink2)]">{label}</dt>
            <dd className="font-editorial text-xl font-bold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-3 sm:grid-cols-2">
        <Card className="bg-[var(--accent-soft)]/30">
          <CardContent className="space-y-3">
            <h3 className="font-editorial text-base font-bold">今日智能复习 <span className="text-xs font-normal text-[var(--ink2)]">FSRS</span></h3>
            <p className="text-xs text-[var(--ink2)]">待复习 {due.length} 题 · 今日可加 {Math.min(fresh.length, quota)} 张新卡</p>
            <Button disabled={plan.length === 0} onClick={() => setLocalSession({ title: '今日智能复习', cards: plan, mode: 'tap' })}>
              {plan.length ? `开始今日计划 (${plan.length} 题)` : '今日计划已完成'}
            </Button>
          </CardContent>
        </Card>
        <Card className="bg-[var(--method-soft)]/25">
          <CardContent className="space-y-3">
            <h3 className="font-editorial text-base font-bold">{DECK_LABELS.spelling}</h3>
            <p className="text-xs text-[var(--ink2)]">{SPELLING_CARDS.length} 词 · 逐字母核对</p>
            <Button variant="method" onClick={() => onNavigate('recite', undefined, { deck: 'spelling', autostart: '1' })}>
              <Keyboard /> 开始盲打
            </Button>
          </CardContent>
        </Card>
      </div>

      {TOPICS.map(({ deck, groups }) => {
        const deckCards = ALL_FLASHCARDS.filter((card) => card.deck === deck)
        return (
          <Card key={deck}>
            <CardContent className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-editorial text-base font-bold">{DECK_LABELS[deck]}</h3>
                <Button size="sm" variant="secondary" onClick={() => onNavigate('recite', undefined, { deck, autostart: '1' })}>全刷</Button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {groups.map(({ sub, label }) => (
                  <GroupButton key={sub} deck={deck} onNavigate={onNavigate} query={{ sub }} label={label} count={deckCards.filter((card) => card.subGroup === sub).length} />
                ))}
              </div>
              {deck === 'drills-partB' && (
                <div className="flex flex-wrap gap-1.5 border-t border-[var(--line)] pt-2.5">
                  {ANGLES.map((angle, index) => (
                    <GroupButton key={angle.id} deck={deck} onNavigate={onNavigate} query={{ angle: angle.id }} label={ANGLE_SHORT_LABELS[angle.id] ?? `视角${index + 1}`} count={getFlashcardsByHandbookCard(deckCards, angle.id).length} />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}

function GroupButton({ deck, query, label, count, onNavigate }: {
  deck: FlashcardDeckId
  query: Record<string, string>
  label: string
  count: number
  onNavigate: Navigate
}) {
  return (
    <Button size="sm" variant="outline" className="h-auto rounded-full py-1 text-left" onClick={() => onNavigate('recite', undefined, { deck, ...query, autostart: '1' })}>
      {label} ({count})
    </Button>
  )
}

const RATINGS = [
  { key: 'again', label: '1 · 不会', variant: 'outline' },
  { key: 'hard', label: '2 · 费力想起', variant: 'outline' },
  { key: 'good', label: '3 · 会了', variant: 'success' },
] as const

function ReciteSession({ session, shortcutsSuspended, onLobby, onHandbook, onExams, onOpenQuickCard }: {
  session: Session
  shortcutsSuspended: boolean
  onLobby: () => void
  onHandbook?: () => void
  onExams: () => void
  onOpenQuickCard: (cardId: string) => void
}) {
  const fsrsCards = useStudyStore((state) => state.fsrsCards)
  const examDate = useStudyStore((state) => state.examDate)
  const starredIds = useStudyStore((state) => state.starredIds)
  const toggleStar = useStudyStore((state) => state.toggleStar)
  const rateFlashcard = useStudyStore((state) => state.rateFlashcard)
  const restoreFlashcardState = useStudyStore((state) => state.restoreFlashcardState)
  const [queue, setQueue] = useState(session.cards)
  const [history, setHistory] = useState<UndoSnapshot[]>([])
  const [mode, setMode] = useState<InputMode>(session.mode)
  const [revealed, setRevealed] = useState<Record<number, boolean>>({})
  const [typed, setTyped] = useState<Record<number, string>>({})
  const questionHeading = useRef<HTMLHeadingElement>(null)
  const answerInputs = useRef<Array<HTMLInputElement | null>>([])
  const ratingGroup = useRef<HTMLDivElement>(null)
  const goodRating = useRef<HTMLButtonElement>(null)
  const nextFocus = useRef<number | 'ratings' | null>(null)
  const index = history.length
  const card = queue[index]
  const parts = card ? parseClozeSegments(card.template) : []
  const blanks = parts.filter((part) => part.type === 'blank')
  const allRevealed = blanks.every((blank) => revealed[blank.index])
  const allCorrect = mode === 'type' && allRevealed && blanks.length > 0 &&
    blanks.every((blank) => checkSpelling(typed[blank.index] ?? '', blank.answer).exact)
  const intervals = card ? previewIntervals(fsrsCards[card.id], examDate) : null

  useLayoutEffect(() => {
    if (nextFocus.current !== null) return
    const target = mode === 'type' && card ? answerInputs.current[0] : questionHeading.current
    target?.focus()
  }, [card, index, mode])

  useLayoutEffect(() => {
    const target = nextFocus.current
    if (target === null || shortcutsSuspended) return
    nextFocus.current = null
    if (target === 'ratings') (allCorrect ? goodRating.current : ratingGroup.current)?.focus()
    else answerInputs.current[target]?.focus()
  })

  const clearAnswer = () => {
    setRevealed({})
    setTyped({})
  }
  const revealAll = () => {
    nextFocus.current = 'ratings'
    setRevealed(Object.fromEntries(blanks.map((blank) => [blank.index, true])))
  }
  const checkBlank = (blank: number) => {
    const remaining = blanks.filter((part) => part.index !== blank && !revealed[part.index])
    nextFocus.current = (remaining.find((part) => part.index > blank) ?? remaining[0])?.index ?? 'ratings'
    setRevealed((current) => ({ ...current, [blank]: true }))
  }
  const toggleBlank = (blank: number) => setRevealed((current) => ({ ...current, [blank]: !current[blank] }))
  const rate = (rating: FsrsRating) => {
    if (!card || !allRevealed) return
    const appended = rating === 'again' && !history.some((entry) => entry.cardId === card.id)
    const reviewDay = getTodayKey()
    const previous = rateFlashcard(card.id, rating)
    if (appended) setQueue([...queue, card])
    setHistory([...history, { cardId: card.id, previous, appended, reviewDay, mode, revealed, typed }])
    clearAnswer()
  }
  const undo = () => {
    const last = history.at(-1)
    if (!last) return
    restoreFlashcardState(last.cardId, last.previous, last.reviewDay)
    if (last.appended) setQueue(queue.slice(0, -1))
    setHistory(history.slice(0, -1))
    nextFocus.current = 'ratings'
    setMode(last.mode)
    setRevealed(last.revealed)
    setTyped(last.typed)
  }

  useEffect(() => {
    if (shortcutsSuspended) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.repeat || event.isComposing || event.keyCode === 229) return
      if (mode === 'type' && card && !allRevealed && event.key === 'Enter' &&
        (event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey) {
        event.preventDefault()
        revealAll()
        return
      }
      if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return
      const target = event.target instanceof HTMLElement ? event.target : null
      if (target?.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])')) return
      if (event.key.toLowerCase() === 'u' && history.length > 0) {
        event.preventDefault()
        undo()
        return
      }
      if (!card) return
      if (mode === 'tap' && event.code === 'Space' && !allRevealed) {
        if (target?.closest('button, a, [role="button"]')) return
        event.preventDefault()
        revealAll()
      }
      const rating = RATINGS.find((_, position) => event.key === String(position + 1))
      if (allRevealed && rating) {
        event.preventDefault()
        rate(rating.key)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  const starred = Boolean(card && starredIds.includes(card.id))
  const sourceId = card?.sourceCardId

  return (
    <div className="mx-auto max-w-2xl space-y-3.5">
      <div className="flex flex-wrap items-center gap-1.5">
        {onHandbook && <Button size="sm" variant="ghost" onClick={onHandbook}><ArrowLeft /> 返回手册</Button>}
        <Button size="sm" variant="ghost" onClick={onLobby}>大厅</Button>
      </div>
      <h2 className="font-editorial text-xl font-bold">{session.title}</h2>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div role="group" aria-label="答题模式" className="flex gap-0.5 rounded-xl border bg-[var(--surface)] p-0.5">
          <Button size="sm" variant={mode === 'tap' ? 'secondary' : 'ghost'} aria-pressed={mode === 'tap'} onClick={() => {
            if (mode !== 'tap') clearAnswer()
            setMode('tap')
          }}><MousePointerClick /> 点按揭晓</Button>
          <Button size="sm" variant={mode === 'type' ? 'secondary' : 'ghost'} aria-pressed={mode === 'type'} onClick={() => {
            if (mode !== 'type') clearAnswer()
            setMode('type')
          }}><Keyboard /> 盲打校验</Button>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-xs tabular-nums text-[var(--ink2)]">{Math.min(index + 1, queue.length)} / {queue.length}</span>
          <Button size="sm" variant="ghost" disabled={history.length === 0} onClick={undo} aria-keyshortcuts="U"><RotateCcw /> 撤销</Button>
        </div>
      </div>
      <Progress value={(index / queue.length) * 100} aria-label="本轮背诵进度" />

      {card ? (
        <Card key={`${index}-${card.id}`}>
          <CardHeader className="space-y-2 border-b border-[var(--line)] bg-[var(--surface2)]/35">
            <div className="flex items-center justify-between gap-2">
              <h3 ref={questionHeading} tabIndex={-1} className="scroll-mt-16 rounded-sm text-sm font-semibold">{card.title}</h3>
              <Button size="sm" variant="ghost" aria-label="收藏闪卡" aria-pressed={starred} onClick={() => toggleStar(card.id)}>
                <Bookmark className={cn(starred && 'fill-[var(--warn)] text-[var(--warn)]')} />
              </Button>
            </div>
            <p className="whitespace-pre-line text-sm leading-relaxed text-[var(--ink2)]">{card.promptZh}</p>
          </CardHeader>
          <CardContent className="space-y-3.5">
            <div className="english-quote font-english reading-prose rounded-r-md bg-[var(--bg)]/45">
              {parts.map((part, position) => {
                if (part.type === 'text') return <span key={position}>{part.value}</span>
                return mode === 'tap' ? (
                  <InlinePhrase key={position} text={part.answer} selfTest revealed={revealed[part.index]} onToggle={() => toggleBlank(part.index)} />
                ) : (
                  <span key={position} className={cn('rounded-sm px-1', revealed[part.index]
                    ? 'bg-[var(--ok-soft)] font-semibold' : 'bg-[var(--surface2)] text-xs font-semibold text-[var(--ink2)]')}>
                    {revealed[part.index] ? part.answer : `[${part.index + 1}]`}
                  </span>
                )
              })}
            </div>
            {mode === 'type' && blanks.map(({ index: blank, answer }) => (
              <div key={blank} className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <label htmlFor={`recite-blank-${blank}`} className="text-xs font-semibold text-[var(--ink2)]">[{blank + 1}]</label>
                  <Input
                    ref={(element) => { answerInputs.current[blank] = element }}
                    id={`recite-blank-${blank}`}
                    aria-label={`第 ${blank + 1} 空`}
                    aria-describedby={revealed[blank] ? `recite-feedback-${blank}` : 'recite-keys'}
                    aria-keyshortcuts="Enter Control+Enter Meta+Enter Escape"
                    className="font-english min-w-0"
                    lang="en"
                    value={typed[blank] ?? ''}
                    spellCheck={false}
                    autoCorrect="off"
                    autoCapitalize="off"
                    autoComplete="off"
                    onChange={(event) => {
                      const value = event.target.value
                      setTyped((current) => ({ ...current, [blank]: value }))
                      if (revealed[blank]) setRevealed((current) => ({ ...current, [blank]: false }))
                    }}
                    onKeyDown={(event) => {
                      if (event.nativeEvent.isComposing || event.keyCode === 229 || event.ctrlKey || event.metaKey || event.altKey) return
                      if (event.key === 'Enter') {
                        event.preventDefault()
                        if (!event.repeat) checkBlank(blank)
                      } else if (event.key === 'Escape') {
                        event.preventDefault()
                        questionHeading.current?.focus()
                      }
                    }}
                  />
                  <Button size="sm" variant="outline" tabIndex={-1} onClick={() => checkBlank(blank)} aria-label={`核对第 ${blank + 1} 空`}>核对</Button>
                </div>
                <div id={`recite-feedback-${blank}`} role="status" className="empty:sr-only">
                  {revealed[blank] && <SpellingFeedback value={typed[blank] ?? ''} answer={answer} />}
                </div>
              </div>
            ))}
            {allRevealed && <p className="border-l-2 border-[var(--line)] pl-3 text-xs leading-relaxed text-[var(--ink2)]">{card.hint}</p>}
          </CardContent>
          <CardFooter className="flex-wrap gap-2">
            {sourceId && <Button size="sm" variant="ghost" onClick={() => onOpenQuickCard(sourceId)}><BookOpen /> 回看模具</Button>}
            {allRevealed ? (
              <div ref={ratingGroup} role="group" aria-label="用 1、2、3 选择记忆评分" tabIndex={-1}
                className="ml-auto grid grid-cols-3 gap-1.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--method)]"
                onKeyDown={(event) => {
                  if (event.repeat && event.key === 'Enter') event.preventDefault()
                }}>
                {RATINGS.map(({ key, label, variant }, position) => (
                  <Button key={key} ref={key === 'good' ? goodRating : undefined} variant={variant}
                    aria-keyshortcuts={String(position + 1)} className="h-auto flex-col gap-0 px-2 py-1.5" onClick={() => rate(key)}>
                    <span>{label}</span><span className="text-[10px] opacity-80">{intervals?.[key].label}</span>
                  </Button>
                ))}
              </div>
            ) : (
              <Button className="ml-auto" onClick={revealAll} aria-keyshortcuts={mode === 'type' ? 'Control+Enter Meta+Enter' : 'Space'}>
                <Eye /> 显示全部答案
              </Button>
            )}
          </CardFooter>
        </Card>
      ) : (
        <Card>
          <CardContent className="space-y-4 py-6">
            <h3 ref={questionHeading} tabIndex={-1} className="flex items-center gap-2 rounded-sm font-editorial text-lg font-bold"><CheckCircle2 className="h-5 w-5 text-[var(--ok)]" /> 本轮 {session.cards.length} 题已完成</h3>
            <div className="flex flex-wrap gap-2">
              {onHandbook && <Button variant="secondary" onClick={onHandbook}><ArrowLeft /> 返回手册</Button>}
              <Button variant="outline" onClick={onLobby}>返回背诵大厅</Button>
              <Button onClick={() => {
                setQueue(session.cards)
                setHistory([])
                clearAnswer()
              }}>再来一轮</Button>
              <Button variant="outline" onClick={onExams}>去真题库对照</Button>
            </div>
          </CardContent>
        </Card>
      )}
      {card && <p id="recite-keys" className="text-xs leading-relaxed text-[var(--ink2)]">
        {mode === 'type' ? <><kbd className="font-mono">Enter</kbd> 核对并前进 · <kbd className="font-mono">Ctrl/⌘ + Enter</kbd> 全显 · <kbd className="font-mono">Esc</kbd> 退出输入</>
          : <><kbd className="font-mono">Space</kbd> 全显</>}
        {' · '}<kbd className="font-mono">1 / 2 / 3</kbd> 评分 · <kbd className="font-mono">U</kbd> 撤销评分
      </p>}
    </div>
  )
}

function SpellingFeedback({ value, answer }: { value: string; answer: string }) {
  const diff = checkSpelling(value, answer)
  return (
    <div className={cn('ml-6 rounded-lg px-2.5 py-1.5 text-xs', diff.exact ? 'bg-[var(--ok-soft)]' : 'bg-[var(--surface2)]')}>
      <span>{diff.exact ? '正确' : '标准答案'} </span><span className="font-english">{answer}</span>
      {!diff.exact && diff.normalizedInput && (
        <>
          <span className="sr-only">你输入的是 {diff.normalizedInput}</span>
          <div aria-hidden="true" className="whitespace-pre-wrap break-all font-mono">
            {diff.tokens.map((token, index) => (
              <span key={index} className={cn(
                token.status === 'missing' && 'font-bold text-[var(--warn)] underline',
                token.status === 'extra' && 'font-bold text-[var(--danger)] line-through',
              )}>{token.char}</span>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
