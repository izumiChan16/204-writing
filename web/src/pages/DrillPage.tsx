import { useEffect, useMemo, useState } from 'react'
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  Eye,
  Lightbulb,
  Shuffle,
  XCircle,
  BookOpen,
  RotateCcw,
} from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { Progress } from '@/components/ui/progress'
import { ERRORS_DATA } from '@/data/content'
import { JUDGE_DRILLS } from '@/data/judge-drills'
import { useStudyStore } from '@/store/useStudyStore'
import { cn } from '@/lib/utils'
import type { GrammarErrorItem, JudgeDrillItem } from '@/types/content'

interface DrillPageProps {
  routeQuery: Record<string, string>
  onOpenQuickCard: (cardId: string) => void
}

type ErrorStatusFilter = 'all' | 'uncleared' | 'needPractice' | 'mastered'

export function DrillPage({ routeQuery, onOpenQuickCard }: DrillPageProps) {
  const masteredErrorIds = useStudyStore((s) => s.masteredErrorIds)
  const setErrorMastered = useStudyStore((s) => s.setErrorMastered)
  const starredIds = useStudyStore((s) => s.starredIds)
  const toggleStar = useStudyStore((s) => s.toggleStar)
  const judgeResults = useStudyStore((s) => s.judgeResults)
  const recordJudgeAnswer = useStudyStore((s) => s.recordJudgeAnswer)
  const autoAdvance = useStudyStore((s) => s.autoAdvance)
  const setAutoAdvance = useStudyStore((s) => s.setAutoAdvance)

  const [subTab, setSubTab] = useState<string>(routeQuery.tab || 'errors')
  const [selectedTag, setSelectedTag] = useState<string>(routeQuery.tag || '全部')
  const [statusFilter, setStatusFilter] = useState<ErrorStatusFilter>('all')
  const [searchText, setSearchText] = useState<string>(routeQuery.q || '')
  const [randomBatchIds, setRandomBatchIds] = useState<string[] | null>(null)
  const [hintShown, setHintShown] = useState<Record<string, boolean>>({})
  const [diagShown, setDiagShown] = useState<Record<string, boolean>>({})

  // Judge drills state
  const [judgeCategory, setJudgeCategory] = useState<string>('全部')
  const [judgeIndex, setJudgeIndex] = useState<number>(0)
  const [judgeAnswerPicked, setJudgeAnswerPicked] = useState<boolean | null>(null)

  useEffect(() => {
    if (routeQuery.tab) setSubTab(routeQuery.tab)
    if (routeQuery.tag) setSelectedTag(routeQuery.tag)
    if (routeQuery.q !== undefined) setSearchText(routeQuery.q)
  }, [routeQuery.tab, routeQuery.tag, routeQuery.q])

  const filteredErrors = useMemo(() => {
    let list = ERRORS_DATA.items
    if (randomBatchIds) {
      const set = new Set(randomBatchIds)
      list = list.filter((it) => set.has(it.id))
    }
    if (selectedTag !== '全部') {
      list = list.filter((it) => it.tag === selectedTag)
    }
    if (statusFilter === 'uncleared') {
      list = list.filter((it) => !it.clearedInDraft2)
    } else if (statusFilter === 'mastered') {
      list = list.filter((it) => masteredErrorIds.includes(it.id))
    } else if (statusFilter === 'needPractice') {
      list = list.filter((it) => !masteredErrorIds.includes(it.id))
    }
    const q = searchText.trim().toLowerCase()
    if (q) {
      list = list.filter((it) =>
        `${it.sourceTitle} ${it.wrongSentence} ${it.hint} ${it.correctSentence} ${it.rule}`
          .toLowerCase()
          .includes(q)
      )
    }
    return list
  }, [randomBatchIds, selectedTag, statusFilter, searchText, masteredErrorIds])

  const triggerRandom10 = () => {
    const pool = ERRORS_DATA.items.filter((it) => !masteredErrorIds.includes(it.id))
    const source = pool.length >= 10 ? pool : ERRORS_DATA.items
    const picked = [...source]
      .sort(() => Math.random() - 0.5)
      .slice(0, 10)
      .map((i) => i.id)
    setRandomBatchIds(picked)
    setDiagShown({})
    setHintShown({})
  }

  const filteredDrills = useMemo(() => {
    if (judgeCategory === '全部') return JUDGE_DRILLS
    if (judgeCategory === '错题') {
      return JUDGE_DRILLS.filter((d) => judgeResults[d.id] && !judgeResults[d.id].correct)
    }
    return JUDGE_DRILLS.filter((d) => d.category === judgeCategory)
  }, [judgeCategory, judgeResults])

  const activeDrill: JudgeDrillItem | undefined =
    filteredDrills[Math.min(judgeIndex, Math.max(0, filteredDrills.length - 1))]

  const handleJudgePick = (pickedCorrect: boolean) => {
    if (!activeDrill || judgeAnswerPicked !== null) return
    setJudgeAnswerPicked(pickedCorrect)
    const isRight = pickedCorrect === activeDrill.isCorrect
    recordJudgeAnswer(activeDrill.id, isRight)

    if (isRight && autoAdvance) {
      setTimeout(() => {
        setJudgeAnswerPicked(null)
        setJudgeIndex((idx) => (idx + 1 < filteredDrills.length ? idx + 1 : 0))
      }, 650)
    }
  }

  const wrongErrorsAndDrills = useMemo(() => {
    const unclearedFromLogs = ERRORS_DATA.items.filter(
      (it) => !it.clearedInDraft2 || !masteredErrorIds.includes(it.id)
    )
    const wrongDrills = JUDGE_DRILLS.filter(
      (d) => judgeResults[d.id] && !judgeResults[d.id].correct
    )
    const starredErrors = ERRORS_DATA.items.filter((it) => starredIds.includes(it.id))
    return {
      unclearedLogs: unclearedFromLogs.filter((it) => !it.clearedInDraft2),
      wrongDrills,
      starredErrors,
    }
  }, [masteredErrorIds, judgeResults, starredIds])

  return (
    <div className="space-y-4">
      <div>
        <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--ink)]">
          个人踩坑排雷 & 考场陷阱判断
        </h2>
        <p className="text-xs sm:text-sm text-[var(--ink2)]">
          基于你真实写出的 {ERRORS_DATA.items.length} 条历史错句自查诊断；先找茬，再核对最小改法与避坑口诀
        </p>
      </div>

      <Tabs value={subTab} onValueChange={setSubTab}>
        <TabsList className="w-full sm:w-auto">
          <TabsTrigger value="errors">我的踩坑诊断 ({ERRORS_DATA.items.length})</TabsTrigger>
          <TabsTrigger value="judge">陷阱判断句 ({JUDGE_DRILLS.length})</TabsTrigger>
          <TabsTrigger value="collection">
            错题与收藏 ({wrongErrorsAndDrills.unclearedLogs.length + wrongErrorsAndDrills.wrongDrills.length})
          </TabsTrigger>
        </TabsList>

        {/* Tab 1: Personal Grammar Errors */}
        <TabsContent value="errors" className="space-y-4">
          <Card>
            <CardContent className="space-y-3 py-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <Input
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="搜索错句、正确改法或来源真题（如 2025 / followed by）..."
                  className="flex-1 min-w-[200px]"
                />
                <Button size="sm" variant="secondary" onClick={triggerRandom10}>
                  <Shuffle className="h-3.5 w-3.5" /> 随机 10 题闪刷
                </Button>
                {randomBatchIds && (
                  <Button size="sm" variant="ghost" onClick={() => setRandomBatchIds(null)}>
                    恢复全部
                  </Button>
                )}
              </div>

              {/* 8 Tag Filters */}
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedTag('全部')}
                  className={cn(
                    'rounded-full px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors',
                    selectedTag === '全部'
                      ? 'bg-[var(--accent)] text-[#fffdf9]'
                      : 'border border-[var(--line)] bg-[var(--surface2)] text-[var(--ink2)]'
                  )}
                >
                  全部 ({ERRORS_DATA.items.length})
                </button>
                {ERRORS_DATA.categoryStats.map((st) => (
                  <button
                    key={st.tag}
                    type="button"
                    onClick={() => setSelectedTag(st.tag)}
                    className={cn(
                      'rounded-full px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors tabular-nums',
                      selectedTag === st.tag
                        ? 'bg-[var(--accent)] text-[#fffdf9]'
                        : 'border border-[var(--line)] bg-[var(--surface)] text-[var(--ink2)] hover:text-[var(--ink)]'
                    )}
                  >
                    {st.label} ({st.total})
                  </button>
                ))}
              </div>

              {/* Status Filter */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      ['all', '全部'],
                      ['uncleared', '二稿未清零 ⬜'],
                      ['needPractice', '待我免疫'],
                      ['mastered', '已免疫 ✓'],
                    ] as Array<[ErrorStatusFilter, string]>
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setStatusFilter(key)}
                      className={cn(
                        'rounded-lg px-2.5 py-1 font-medium cursor-pointer',
                        statusFilter === key
                          ? 'bg-[var(--ink)] text-[var(--surface)]'
                          : 'bg-[var(--surface2)] text-[var(--ink2)]'
                      )}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <span className="text-[var(--ink3)] tabular-nums">
                  显示 {filteredErrors.length} 条 · 已免疫 {masteredErrorIds.length} 条
                </span>
              </div>
            </CardContent>
          </Card>

          {filteredErrors.length === 0 ? (
            <Card className="py-10 text-center text-sm text-[var(--ink3)]">
              当前筛选条件下暂无踩坑记录
            </Card>
          ) : (
            <div className="space-y-3">
              {filteredErrors.map((err) => (
                <ErrorDiagnosisCard
                  key={err.id}
                  item={err}
                  hintOpen={Boolean(hintShown[err.id])}
                  diagOpen={Boolean(diagShown[err.id])}
                  isMastered={masteredErrorIds.includes(err.id)}
                  isStarred={starredIds.includes(err.id)}
                  onToggleHint={() => setHintShown((h) => ({ ...h, [err.id]: !h[err.id] }))}
                  onToggleDiag={() => setDiagShown((d) => ({ ...d, [err.id]: !d[err.id] }))}
                  onSetMastered={(val) => setErrorMastered(err.id, val)}
                  onToggleStar={() => toggleStar(err.id)}
                />
              ))}
            </div>
          )}
        </TabsContent>

        {/* Tab 2: Judge T/F Drills */}
        <TabsContent value="judge" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {['全部', '审题/数据', '语法骨架', '搭配/词性', '格式/文风', '错题'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setJudgeCategory(cat)
                    setJudgeIndex(0)
                    setJudgeAnswerPicked(null)
                  }}
                  className={cn(
                    'rounded-full px-3 py-1 text-xs font-medium cursor-pointer',
                    judgeCategory === cat
                      ? 'bg-[var(--method)] text-[#fffdf9]'
                      : 'border border-[var(--line)] bg-[var(--surface)] text-[var(--ink2)]'
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            <label className="flex items-center gap-2 text-xs text-[var(--ink2)] cursor-pointer">
              <span>答对自动下一题</span>
              <Switch checked={autoAdvance} onCheckedChange={setAutoAdvance} />
            </label>
          </div>

          {!activeDrill ? (
            <Card className="py-10 text-center text-sm text-[var(--ink3)]">
              该分类暂无题目（太棒了，判断错题为空）
            </Card>
          ) : (
            <Card className="mx-auto max-w-2xl">
              <CardHeader className="border-b border-[var(--line)] bg-[var(--surface2)]/40 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <Badge variant="method">{activeDrill.category}</Badge>
                  <span className="font-mono text-[var(--ink3)] tabular-nums">
                    {Math.min(judgeIndex + 1, filteredDrills.length)} / {filteredDrills.length}
                  </span>
                </div>
                <Progress
                  value={((Math.min(judgeIndex + 1, filteredDrills.length)) / filteredDrills.length) * 100}
                />
              </CardHeader>

              <CardContent className="space-y-4 py-5">
                <p className="reading-prose font-medium text-[var(--ink)]">
                  {activeDrill.statement}
                </p>

                {judgeAnswerPicked === null ? (
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-[var(--ok)]/40 hover:bg-[var(--ok-soft)] hover:text-[var(--ok)]"
                      onClick={() => handleJudgePick(true)}
                    >
                      <CheckCircle2 className="h-4 w-4 text-[var(--ok)]" /> 写法完全正确
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-[var(--danger)]/40 hover:bg-[var(--danger-soft)] hover:text-[var(--danger)]"
                      onClick={() => handleJudgePick(false)}
                    >
                      <XCircle className="h-4 w-4 text-[var(--danger)]" /> 有坑 / 不可用
                    </Button>
                  </div>
                ) : (
                  <div
                    className={cn(
                      'rounded-xl border p-4 space-y-2',
                      judgeAnswerPicked === activeDrill.isCorrect
                        ? 'border-[var(--ok)]/35 bg-[var(--ok-soft)]/60'
                        : 'border-[var(--danger)]/35 bg-[var(--danger-soft)]/60'
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={cn(
                          'text-sm font-bold',
                          judgeAnswerPicked === activeDrill.isCorrect
                            ? 'text-[var(--ok)]'
                            : 'text-[var(--danger)]'
                        )}
                      >
                        {judgeAnswerPicked === activeDrill.isCorrect
                          ? '✓ 判断准确！'
                          : `✗ 判断有误 · 本句其实${activeDrill.isCorrect ? '正确可用' : '有坑'}`}
                      </span>
                      <Badge variant="trap">关键点：{activeDrill.highlightPhrase}</Badge>
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--ink)] leading-relaxed">
                      {activeDrill.explanation}
                    </p>
                  </div>
                )}
              </CardContent>

              <CardFooter>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onOpenQuickCard(activeDrill.relatedCardId)}
                >
                  <BookOpen className="h-3.5 w-3.5" /> 快速回看 {activeDrill.relatedCardId}
                </Button>

                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setJudgeAnswerPicked(null)
                      setJudgeIndex((i) => (i > 0 ? i - 1 : filteredDrills.length - 1))
                    }}
                  >
                    上一题
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => {
                      setJudgeAnswerPicked(null)
                      setJudgeIndex((i) => (i + 1 < filteredDrills.length ? i + 1 : 0))
                    }}
                  >
                    下一题
                  </Button>
                </div>
              </CardFooter>
            </Card>
          )}
        </TabsContent>

        {/* Tab 3: Auto-collected Uncleared + Wrong + Starred */}
        <TabsContent value="collection" className="space-y-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-editorial text-base font-bold text-[var(--ink)]">
                二稿尚未清零项（来自 logs/grammar-errors.md ⬜）
              </h3>
              <Badge variant="danger">{wrongErrorsAndDrills.unclearedLogs.length} 条</Badge>
            </div>
            {wrongErrorsAndDrills.unclearedLogs.length === 0 ? (
              <div className="paper-card p-4 text-xs text-[var(--ok)]">
                全部踩坑二稿均已清零！
              </div>
            ) : (
              wrongErrorsAndDrills.unclearedLogs.map((err) => (
                <ErrorDiagnosisCard
                  key={err.id}
                  item={err}
                  hintOpen={Boolean(hintShown[err.id])}
                  diagOpen={diagShown[err.id] ?? true}
                  isMastered={masteredErrorIds.includes(err.id)}
                  isStarred={starredIds.includes(err.id)}
                  onToggleHint={() => setHintShown((h) => ({ ...h, [err.id]: !h[err.id] }))}
                  onToggleDiag={() => setDiagShown((d) => ({ ...d, [err.id]: !(d[err.id] ?? true) }))}
                  onSetMastered={(val) => setErrorMastered(err.id, val)}
                  onToggleStar={() => toggleStar(err.id)}
                />
              ))
            )}
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-editorial text-base font-bold text-[var(--ink)]">判断句答错复盘</h3>
              <Badge variant="warn">{wrongErrorsAndDrills.wrongDrills.length} 题</Badge>
            </div>
            {wrongErrorsAndDrills.wrongDrills.length === 0 ? (
              <div className="paper-card p-4 text-xs text-[var(--ink3)]">
                暂无答错的判断句，去「陷阱判断句」测一轮看看吧。
              </div>
            ) : (
              wrongErrorsAndDrills.wrongDrills.map((d) => (
                <Card key={d.id}>
                  <CardContent className="space-y-2 py-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="danger">{d.category}</Badge>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => onOpenQuickCard(d.relatedCardId)}
                      >
                        回看 {d.relatedCardId}
                      </Button>
                    </div>
                    <p className="text-sm font-medium text-[var(--ink)]">{d.statement}</p>
                    <p className="text-xs text-[var(--ink2)]">{d.explanation}</p>
                  </CardContent>
                </Card>
              ))
            )}
          </div>

          {wrongErrorsAndDrills.starredErrors.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-editorial text-base font-bold text-[var(--ink)]">
                我收藏的错题 ({wrongErrorsAndDrills.starredErrors.length})
              </h3>
              {wrongErrorsAndDrills.starredErrors.map((err) => (
                <ErrorDiagnosisCard
                  key={err.id}
                  item={err}
                  hintOpen={Boolean(hintShown[err.id])}
                  diagOpen={Boolean(diagShown[err.id])}
                  isMastered={masteredErrorIds.includes(err.id)}
                  isStarred
                  onToggleHint={() => setHintShown((h) => ({ ...h, [err.id]: !h[err.id] }))}
                  onToggleDiag={() => setDiagShown((d) => ({ ...d, [err.id]: !d[err.id] }))}
                  onSetMastered={(val) => setErrorMastered(err.id, val)}
                  onToggleStar={() => toggleStar(err.id)}
                />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

function InlineCodeText({ text }: { text: string }) {
  return text.split(/`([^`]+)`/g).map((part, index) => {
    if (index % 2 === 0) return part
    return (
      <code key={index} className="mx-0.5 rounded bg-[var(--surface2)] px-1 py-0.5 font-mono text-[0.9em]">
        {part}
      </code>
    )
  })
}

interface ErrorDiagnosisCardProps {
  item: GrammarErrorItem
  hintOpen: boolean
  diagOpen: boolean
  isMastered: boolean
  isStarred: boolean
  onToggleHint: () => void
  onToggleDiag: () => void
  onSetMastered: (val: boolean) => void
  onToggleStar: () => void
}

function ErrorDiagnosisCard({
  item,
  hintOpen,
  diagOpen,
  isMastered,
  isStarred,
  onToggleHint,
  onToggleDiag,
  onSetMastered,
  onToggleStar,
}: ErrorDiagnosisCardProps) {
  const hint = item.hint?.trim() || ERRORS_DATA.categories.find((category) => category.tag === item.tag)?.mnemonic

  return (
    <Card className={cn(isMastered && 'opacity-80')}>
      <CardHeader className="border-b border-[var(--line)] bg-[var(--surface2)]/35 py-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-mono text-[var(--ink3)]">
              {item.dateLabel} · {item.sourceTitle}
            </span>
            {!item.clearedInDraft2 && <Badge variant="danger">二稿未清零</Badge>}
            {isMastered && <Badge variant="ok">已免疫</Badge>}
          </div>

          <div className="flex items-center gap-1">
            {(hintOpen || diagOpen) && <Badge variant="warn">{item.tag}</Badge>}
            <button
              type="button"
              onClick={onToggleStar}
              className="p-1 text-[var(--ink3)] hover:text-[var(--warn)] cursor-pointer"
              aria-label="收藏错题"
            >
              <Bookmark className={cn('h-4 w-4', isStarred && 'fill-[var(--warn)] text-[var(--warn)]')} />
            </button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3 py-3.5">
        <div className="rounded-xl border border-[var(--danger)]/25 bg-[var(--danger-soft)]/45 p-3">
          <div className="text-[11px] font-semibold text-[var(--danger)] mb-1 flex items-center gap-1">
            <AlertTriangle className="h-3 w-3" /> 我的一稿原错句（请先自己找出毛病）
          </div>
          <p className="font-mono text-xs sm:text-sm text-[var(--ink)] leading-relaxed">
            {item.wrongSentence}
          </p>
        </div>

        {hintOpen && !diagOpen && hint && (
          <div className="rounded-xl border border-[var(--warn)]/30 bg-[var(--warn-soft)]/50 px-3 py-2 text-xs text-[var(--ink2)]">
            <span className="font-semibold text-[var(--warn)]">排查方向（{item.tag}）：</span>
            <InlineCodeText text={hint} />
          </div>
        )}

        {diagOpen && (
          <div className="space-y-2">
            <div className="rounded-xl border border-[var(--ok)]/30 bg-[var(--ok-soft)]/50 p-3">
              <div className="text-[11px] font-semibold text-[var(--ok)] mb-1">最小改动正确句</div>
              <p className="font-mono text-xs sm:text-sm text-[var(--ink)] leading-relaxed">
                {item.correctSentence}
              </p>
            </div>
            <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)]/60 px-3 py-2 text-xs sm:text-sm text-[var(--ink2)]">
              <span className="font-semibold text-[var(--ink)]">避坑规律：</span>
              <InlineCodeText text={item.rule} />
            </div>
          </div>
        )}
      </CardContent>

      <CardFooter>
        <div className="flex items-center gap-1.5">
          {!diagOpen && (
            <Button size="sm" variant="ghost" onClick={onToggleHint}>
              <Lightbulb className="h-3.5 w-3.5" /> {hintOpen ? '隐藏提示' : '提示错因'}
            </Button>
          )}
          <Button size="sm" variant={diagOpen ? 'outline' : 'default'} onClick={onToggleDiag}>
            <Eye className="h-3.5 w-3.5" /> {diagOpen ? '收起诊断' : '查看诊断'}
          </Button>
        </div>

        {isMastered ? (
          <Button size="sm" variant="ghost" onClick={() => onSetMastered(false)}>
            <RotateCcw className="h-3.5 w-3.5" /> 移回待巩固
          </Button>
        ) : (
          <Button size="sm" variant="success" onClick={() => onSetMastered(true)}>
            <CheckCircle2 className="h-3.5 w-3.5" /> 标记已免疫
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}
