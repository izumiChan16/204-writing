import { useEffect, useMemo, useState } from 'react'
import {
  Bookmark,
  RotateCcw,
  Eye,
  Keyboard,
  MousePointerClick,
  BookOpen,
  Sparkles,
  Play,
  CheckCircle2,
} from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { ALL_FLASHCARDS } from '@/data/content'
import { DECK_LABELS } from '@/data/flashcards'
import { isCardDue, isCardLearned, previewIntervals, type FsrsCardState, type FsrsRating } from '@/lib/fsrs'
import { checkSpelling, parseClozeSegments } from '@/lib/spelling-diff'
import { useStudyStore } from '@/store/useStudyStore'
import { cn, getTodayKey } from '@/lib/utils'
import type { FlashcardDeckId, FlashcardItem } from '@/types/content'

type SessionMode = 'today' | 'deck' | 'viewed' | 'spelling' | 'starred'

interface RecitePageProps {
  routeQuery: Record<string, string>
  onOpenQuickCard: (cardId: string) => void
}

interface UndoSnapshot {
  cardId: string
  prevState: FsrsCardState | undefined
  prevIndex: number
}

export function RecitePage({ routeQuery, onOpenQuickCard }: RecitePageProps) {
  const fsrsCards = useStudyStore((s) => s.fsrsCards)
  const examDate = useStudyStore((s) => s.examDate)
  const dailyNewLimit = useStudyStore((s) => s.dailyNewLimit)
  const viewedHandbookIds = useStudyStore((s) => s.viewedHandbookIds)
  const starredIds = useStudyStore((s) => s.starredIds)
  const toggleStar = useStudyStore((s) => s.toggleStar)
  const rateFlashcard = useStudyStore((s) => s.rateFlashcard)
  const restoreFlashcardState = useStudyStore((s) => s.restoreFlashcardState)
  const dailyActivity = useStudyStore((s) => s.dailyActivity)

  const [sessionQueue, setSessionQueue] = useState<FlashcardItem[] | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [batchSize, setBatchSize] = useState<number>(10)
  const [selectedDeck, setSelectedDeck] = useState<FlashcardDeckId>(
    (routeQuery.deck as FlashcardDeckId) || 'partB-body'
  )
  const [inputMode, setInputMode] = useState<'tap' | 'type'>('tap')
  const [revealedBlanks, setRevealedBlanks] = useState<Record<number, boolean>>({})
  const [typedInputs, setTypedInputs] = useState<Record<number, string>>({})
  const [showAll, setShowAll] = useState(false)
  const [undoStack, setUndoStack] = useState<UndoSnapshot[]>([])

  const now = Date.now()
  const todayReviews = dailyActivity[getTodayKey()]?.reviews ?? 0

  const dueCards = useMemo(
    () => ALL_FLASHCARDS.filter((c) => isCardDue(fsrsCards[c.id], now)),
    [fsrsCards, now]
  )
  const unlearnedCards = useMemo(
    () => ALL_FLASHCARDS.filter((c) => !isCardLearned(fsrsCards[c.id])),
    [fsrsCards]
  )
  const viewedCards = useMemo(
    () => ALL_FLASHCARDS.filter((c) => c.sourceCardId && viewedHandbookIds.includes(c.sourceCardId)),
    [viewedHandbookIds]
  )
  const starredFlashcards = useMemo(
    () => ALL_FLASHCARDS.filter((c) => starredIds.includes(c.id)),
    [starredIds]
  )
  const spellingCards = useMemo(
    () => ALL_FLASHCARDS.filter((c) => c.deck === 'spelling'),
    []
  )

  const startSession = (mode: SessionMode, customDeck?: FlashcardDeckId) => {
    let pool: FlashcardItem[] = []
    if (mode === 'today') {
      const freshQuota = Math.max(0, dailyNewLimit - todayReviews)
      const due = dueCards
      const fresh = unlearnedCards.slice(0, Math.max(5, freshQuota))
      const seenIds = new Set<string>()
      pool = [...due, ...fresh].filter((c) => {
        if (seenIds.has(c.id)) return false
        seenIds.add(c.id)
        return true
      })
      if (pool.length === 0) {
        pool = [...ALL_FLASHCARDS].sort(() => Math.random() - 0.5)
      }
      setInputMode('tap')
    } else if (mode === 'deck') {
      const targetDeck = customDeck || selectedDeck
      pool = ALL_FLASHCARDS.filter((c) => c.deck === targetDeck)
      setInputMode(targetDeck === 'spelling' ? 'type' : 'tap')
    } else if (mode === 'viewed') {
      pool = viewedCards.length > 0 ? viewedCards : ALL_FLASHCARDS.slice(0, 10)
      setInputMode('tap')
    } else if (mode === 'spelling') {
      pool = [...spellingCards].sort(() => Math.random() - 0.5)
      setInputMode('type')
    } else if (mode === 'starred') {
      pool = starredFlashcards
      setInputMode('tap')
    }

    const sliced = batchSize > 0 ? pool.slice(0, batchSize) : pool
    setSessionQueue(sliced)
    setCurrentIndex(0)
    setRevealedBlanks({})
    setTypedInputs({})
    setShowAll(false)
    setUndoStack([])
  }

  useEffect(() => {
    if (routeQuery.deck && DECK_LABELS[routeQuery.deck as FlashcardDeckId]) {
      setSelectedDeck(routeQuery.deck as FlashcardDeckId)
    }
  }, [routeQuery.deck])

  const currentCard = sessionQueue && currentIndex < sessionQueue.length ? sessionQueue[currentIndex] : null
  const clozeParts = useMemo(
    () => (currentCard ? parseClozeSegments(currentCard.template) : []),
    [currentCard]
  )
  const blankParts = useMemo(
    () => clozeParts.filter((p): p is { type: 'blank'; index: number; answer: string } => p.type === 'blank'),
    [clozeParts]
  )

  const allRevealed =
    showAll ||
    (blankParts.length > 0 && blankParts.every((b) => Boolean(revealedBlanks[b.index])))

  const intervalMap = useMemo(
    () => (currentCard ? previewIntervals(fsrsCards[currentCard.id], examDate) : null),
    [currentCard, fsrsCards, examDate]
  )

  const handleRevealAll = () => {
    const next: Record<number, boolean> = {}
    blankParts.forEach((b) => {
      next[b.index] = true
    })
    setRevealedBlanks(next)
    setShowAll(true)
  }

  const handleRate = (rating: FsrsRating) => {
    if (!currentCard || !sessionQueue) return
    const prevState = rateFlashcard(currentCard.id, rating)
    setUndoStack((s) => [...s, { cardId: currentCard.id, prevState, prevIndex: currentIndex }])

    // If 'again' and queue isn't huge, re-queue once at the end for same-session reinforcement
    if (rating === 'again' && !sessionQueue.slice(currentIndex + 1).some((c) => c.id === currentCard.id)) {
      setSessionQueue((q) => (q ? [...q, currentCard] : q))
    }

    setCurrentIndex((i) => i + 1)
    setRevealedBlanks({})
    setTypedInputs({})
    setShowAll(false)
  }

  const handleUndo = () => {
    const last = undoStack[undoStack.length - 1]
    if (!last) return
    restoreFlashcardState(last.cardId, last.prevState)
    setUndoStack((s) => s.slice(0, -1))
    setCurrentIndex(last.prevIndex)
    setRevealedBlanks({})
    setTypedInputs({})
    setShowAll(false)
  }

  useEffect(() => {
    if (!currentCard) return
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return
      if (e.code === 'Space' && !allRevealed) {
        e.preventDefault()
        handleRevealAll()
      } else if (allRevealed) {
        if (e.key === '1') handleRate('again')
        if (e.key === '2') handleRate('hard')
        if (e.key === '3') handleRate('good')
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  // Lobby view when no active session
  if (!sessionQueue) {
    const learnedCount = ALL_FLASHCARDS.filter((c) => isCardLearned(fsrsCards[c.id])).length
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--ink)]">
              FSRS 挖空背诵 & 拼写盲打
            </h2>
            <p className="text-xs sm:text-sm text-[var(--ink2)]">
              根据考试日期动态排期；先回忆再点击或盲打校验，消除提笔忘词与手滑拼错
            </p>
          </div>
          <div className="flex items-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1">
            {[5, 10, 20, 0].map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setBatchSize(sz)}
                className={cn(
                  'rounded-lg px-2.5 py-1 text-xs font-medium cursor-pointer tabular-nums',
                  batchSize === sz
                    ? 'bg-[var(--accent)] text-[#fffdf9]'
                    : 'text-[var(--ink2)] hover:text-[var(--ink)]'
                )}
              >
                {sz === 0 ? '全部' : `${sz} 张`}
              </button>
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="paper-card p-3.5">
            <div className="text-xs text-[var(--ink3)]">当前待复习</div>
            <div className="mt-1 font-editorial text-2xl font-extrabold text-[var(--accent)] tabular-nums">
              {dueCards.length}
            </div>
          </div>
          <div className="paper-card p-3.5">
            <div className="text-xs text-[var(--ink3)]">今日已背诵</div>
            <div className="mt-1 font-editorial text-2xl font-extrabold text-[var(--ok)] tabular-nums">
              {todayReviews}
            </div>
          </div>
          <div className="paper-card p-3.5">
            <div className="text-xs text-[var(--ink3)]">总覆盖进度</div>
            <div className="mt-1 font-editorial text-2xl font-extrabold text-[var(--ink)] tabular-nums">
              {learnedCount}/{ALL_FLASHCARDS.length}
            </div>
          </div>
        </div>

        {/* Primary Launch Cards */}
        <div className="grid gap-3 sm:grid-cols-2">
          <Card className="border-[var(--accent)]/35 bg-[var(--accent-soft)]/35">
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <Badge variant="accent">推荐入口</Badge>
                <span className="text-xs text-[var(--ink3)] tabular-nums">
                  到期 {dueCards.length} · 未学 {unlearnedCards.length}
                </span>
              </div>
              <div>
                <h3 className="font-editorial text-lg font-bold text-[var(--ink)]">今日智能复习计划</h3>
                <p className="mt-1 text-xs text-[var(--ink2)]">
                  优先消化到期记忆卡，再补充未学新卡，间隔自动压缩在考前完成。
                </p>
              </div>
              <Button className="w-full" onClick={() => startSession('today')}>
                <Play className="h-4 w-4" /> 开始今日计划
              </Button>
            </CardContent>
          </Card>

          <Card className="border-[var(--method)]/35 bg-[var(--method-soft)]/35">
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <Badge variant="method">红榜痛点专治</Badge>
                <span className="text-xs text-[var(--ink3)] tabular-nums">{spellingCards.length} 词</span>
              </div>
              <div>
                <h3 className="font-editorial text-lg font-bold text-[var(--ink)]">高危手滑词盲打校验</h3>
                <p className="mt-1 text-xs text-[var(--ink2)]">
                  关闭浏览器拼写纠错，专门盲打 purposes、restaurant、foremost、necessities 等高频错词。
                </p>
              </div>
              <Button variant="method" className="w-full" onClick={() => startSession('spelling')}>
                <Keyboard className="h-4 w-4" /> 进入盲打模式
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Deck Picker */}
        <Card>
          <CardHeader className="border-b border-[var(--line)]">
            <h3 className="font-editorial text-base font-bold">按专题卡组精准背诵</h3>
          </CardHeader>
          <CardContent className="grid gap-2.5 sm:grid-cols-2">
            {(Object.keys(DECK_LABELS) as FlashcardDeckId[]).map((deckKey) => {
              const info = DECK_LABELS[deckKey]
              const cards = ALL_FLASHCARDS.filter((c) => c.deck === deckKey)
              const learned = cards.filter((c) => isCardLearned(fsrsCards[c.id])).length
              return (
                <button
                  key={deckKey}
                  type="button"
                  onClick={() => startSession('deck', deckKey)}
                  className="flex items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--bg)]/50 p-3 text-left transition-colors hover:border-[var(--accent)] cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[var(--ink)]">{info.title}</div>
                    <div className="text-xs text-[var(--ink3)]">{info.subtitle}</div>
                  </div>
                  <Badge className="shrink-0 tabular-nums">
                    {learned}/{cards.length}
                  </Badge>
                </button>
              )
            })}
          </CardContent>
          <CardFooter>
            <Button
              size="sm"
              variant="outline"
              disabled={viewedCards.length === 0}
              onClick={() => startSession('viewed')}
            >
              背刚看过的模具 ({viewedCards.length})
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={starredFlashcards.length === 0}
              onClick={() => startSession('starred')}
            >
              只背已收藏闪卡 ({starredFlashcards.length})
            </Button>
          </CardFooter>
        </Card>
      </div>
    )
  }

  // Session Completed View
  if (!currentCard) {
    return (
      <Card className="mx-auto max-w-xl text-center py-8">
        <CardContent className="space-y-4">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--ok-soft)] text-[var(--ok)]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h3 className="font-editorial text-xl font-bold text-[var(--ink)]">
            本轮 {sessionQueue.length} 张闪卡已完成
          </h3>
          <p className="text-sm text-[var(--ink2)]">
            记忆间隔已根据 FSRS 算法自动更新。趁热去「踩坑排雷」刷几道真题错句，或直接换回卡组再巩固一轮！
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            <Button onClick={() => setSessionQueue(null)}>返回卡组大厅</Button>
            <Button variant="outline" onClick={() => startSession('today')}>
              <Sparkles className="h-4 w-4" /> 再来一轮
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  const pct = Math.round(((currentIndex + 1) / sessionQueue.length) * 100)

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      {/* Session Top Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Button size="sm" variant="ghost" onClick={() => setSessionQueue(null)}>
            ← 退出
          </Button>
          <span className="text-xs font-medium text-[var(--ink2)] tabular-nums">
            {currentIndex + 1} / {sessionQueue.length}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="inline-flex rounded-xl border border-[var(--line)] bg-[var(--surface)] p-0.5">
            <button
              type="button"
              onClick={() => setInputMode('tap')}
              className={cn(
                'inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium cursor-pointer',
                inputMode === 'tap'
                  ? 'bg-[var(--accent)] text-[#fffdf9]'
                  : 'text-[var(--ink2)]'
              )}
            >
              <MousePointerClick className="h-3.5 w-3.5" /> 点按揭晓
            </button>
            <button
              type="button"
              onClick={() => setInputMode('type')}
              className={cn(
                'inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium cursor-pointer',
                inputMode === 'type'
                  ? 'bg-[var(--method)] text-[#fffdf9]'
                  : 'text-[var(--ink2)]'
              )}
            >
              <Keyboard className="h-3.5 w-3.5" /> 盲打校验
            </button>
          </div>

          <Button
            size="sm"
            variant="ghost"
            disabled={undoStack.length === 0}
            onClick={handleUndo}
            title="撤销上一张评分"
          >
            <RotateCcw className="h-3.5 w-3.5" /> 撤销
          </Button>
        </div>
      </div>

      <Progress value={pct} />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentCard.id + '-' + currentIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.16 }}
        >
          <Card>
            <CardHeader className="border-b border-[var(--line)] bg-[var(--surface2)]/40">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Badge variant={currentCard.isSpelling ? 'method' : 'accent'}>
                    {DECK_LABELS[currentCard.deck].title}
                  </Badge>
                  <span className="text-xs font-semibold text-[var(--ink)]">{currentCard.title}</span>
                </div>
                <button
                  type="button"
                  onClick={() => toggleStar(currentCard.id)}
                  className="p-1 text-[var(--ink3)] hover:text-[var(--warn)] cursor-pointer"
                  aria-label="收藏闪卡"
                >
                  <Bookmark
                    className={cn(
                      'h-4 w-4',
                      starredIds.includes(currentCard.id) && 'fill-[var(--warn)] text-[var(--warn)]'
                    )}
                  />
                </button>
              </div>
              <p className="mt-2 text-sm text-[var(--ink2)] leading-relaxed">
                💡 {currentCard.promptZh}
              </p>
            </CardHeader>

            <CardContent className="space-y-4">
              {inputMode === 'tap' ? (
                <div className="reading-prose rounded-xl border border-[var(--line)] bg-[var(--bg)]/55 p-4 text-[var(--ink)]">
                  {clozeParts.map((part, i) => {
                    if (part.type === 'text') return <span key={i}>{part.value}</span>
                    const shown = showAll || revealedBlanks[part.index]
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() =>
                          setRevealedBlanks((r) => ({ ...r, [part.index]: !r[part.index] }))
                        }
                        className={cn(
                          'mx-1 inline-flex items-center rounded-lg px-2 py-0.5 font-medium transition-all cursor-pointer',
                          shown
                            ? 'bg-[var(--ok-soft)] text-[var(--ok)] border border-[var(--ok)]/30'
                            : 'border border-dashed border-[var(--ink3)]/65 bg-[var(--surface2)] text-transparent select-none hover:border-[var(--accent)]'
                        )}
                      >
                        {part.answer}
                      </button>
                    )
                  })}
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="reading-prose rounded-xl border border-[var(--line)] bg-[var(--bg)]/55 p-4 text-[var(--ink)]">
                    {clozeParts.map((part, i) =>
                      part.type === 'text' ? (
                        <span key={i}>{part.value}</span>
                      ) : (
                        <span
                          key={i}
                          className="mx-1 inline-block rounded-md bg-[var(--method-soft)] px-2 py-0.5 text-xs font-semibold text-[var(--method-ink)]"
                        >
                          [{part.index + 1}]
                        </span>
                      )
                    )}
                  </div>

                  <div className="space-y-2.5">
                    {blankParts.map((blank) => {
                      const val = typedInputs[blank.index] || ''
                      const checked = showAll || revealedBlanks[blank.index]
                      const diff = checked ? checkSpelling(val, blank.answer) : null
                      return (
                        <div key={blank.index} className="space-y-1.5">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono font-semibold text-[var(--ink3)] w-6">
                              #{blank.index + 1}
                            </span>
                            <Input
                              value={val}
                              spellCheck={false}
                              autoCapitalize="off"
                              autoCorrect="off"
                              autoComplete="off"
                              placeholder="关闭拼写提示盲打填入..."
                              onChange={(e) =>
                                setTypedInputs((t) => ({ ...t, [blank.index]: e.target.value }))
                              }
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  setRevealedBlanks((r) => ({ ...r, [blank.index]: true }))
                                }
                              }}
                              className="font-mono text-sm"
                            />
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() =>
                                setRevealedBlanks((r) => ({ ...r, [blank.index]: !r[blank.index] }))
                              }
                            >
                              核对
                            </Button>
                          </div>

                          {diff && (
                            <div
                              className={cn(
                                'ml-8 rounded-lg px-3 py-1.5 text-xs font-mono flex flex-wrap items-center justify-between gap-2',
                                diff.exact
                                  ? 'bg-[var(--ok-soft)] text-[var(--ok)]'
                                  : 'bg-[var(--danger-soft)]/70 text-[var(--ink)]'
                              )}
                            >
                              <div>
                                {diff.exact ? (
                                  <span>✓ 完全正确：{diff.normalizedTarget}</span>
                                ) : (
                                  <span>
                                    标准：{diff.normalizedTarget} ｜ 对照：
                                    {diff.tokens.map((tk, idx) => (
                                      <span
                                        key={idx}
                                        className={cn(
                                          tk.status === 'match' && 'text-[var(--ok)]',
                                          tk.status === 'missing' &&
                                            'bg-[var(--warn-soft)] text-[var(--warn)] underline font-bold',
                                          tk.status === 'extra' &&
                                            'bg-[var(--danger-soft)] text-[var(--danger)] line-through font-bold'
                                        )}
                                      >
                                        {tk.char}
                                      </span>
                                    ))}
                                  </span>
                                )}
                              </div>
                              {!diff.exact && (
                                <span className="text-[11px] text-[var(--ink3)]">
                                  匹配度 {diff.accuracy}%
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {allRevealed && (
                <div className="rounded-xl border border-[var(--trap)]/25 bg-[var(--trap-soft)]/50 px-3.5 py-2.5 text-xs text-[var(--ink2)]">
                  <span className="font-semibold text-[var(--trap)]">排雷提示：</span>
                  {currentCard.hint}
                </div>
              )}
            </CardContent>

            <CardFooter className="flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
              {currentCard.sourceCardId ? (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onOpenQuickCard(currentCard.sourceCardId!)}
                >
                  <BookOpen className="h-3.5 w-3.5" /> 回看模具 {currentCard.sourceCardId}
                </Button>
              ) : (
                <span className="text-xs text-[var(--ink3)]">快捷键：Space 显示答案 · 1/2/3 评分</span>
              )}

              {!allRevealed ? (
                <Button onClick={handleRevealAll} className="sm:min-w-36">
                  <Eye className="h-4 w-4" /> 显示全部答案
                </Button>
              ) : (
                <div className="grid grid-cols-3 gap-2 w-full sm:w-auto">
                  <Button
                    variant="outline"
                    className="border-[var(--danger)]/40 text-[var(--danger)] hover:bg-[var(--danger-soft)] flex-col h-auto py-1.5 gap-0"
                    onClick={() => handleRate('again')}
                  >
                    <span className="text-xs font-bold">1 · 不会</span>
                    <span className="text-[10px] opacity-80">{intervalMap?.again.label}</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="border-[var(--warn)]/40 text-[var(--warn)] hover:bg-[var(--warn-soft)] flex-col h-auto py-1.5 gap-0"
                    onClick={() => handleRate('hard')}
                  >
                    <span className="text-xs font-bold">2 · 费力想起</span>
                    <span className="text-[10px] opacity-80">{intervalMap?.hard.label}</span>
                  </Button>
                  <Button
                    variant="success"
                    className="flex-col h-auto py-1.5 gap-0"
                    onClick={() => handleRate('good')}
                  >
                    <span className="text-xs font-bold">3 · 会了</span>
                    <span className="text-[10px] opacity-90">{intervalMap?.good.label}</span>
                  </Button>
                </div>
              )}
            </CardFooter>
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
