import { useEffect, useMemo, useState } from 'react'
import { Bookmark, Check, Copy, Eye, EyeOff, Layers, Sparkles, Clock, ShieldAlert } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { ColorifiedSegments, InlineBacktickText } from '@/components/ColorifiedText'
import { FIVE_SAFE_PATTERNS, HANDBOOK_CARDS, TIME_SLICES_50MIN } from '@/data/handbook-cards'
import { STUDY_NOTES, STUDY_NOTE_CATEGORIES } from '@/data/study-notes'
import { ERRORS_DATA, EXAMS_DATA } from '@/data/content'
import { useStudyStore } from '@/store/useStudyStore'
import { cn } from '@/lib/utils'
import type { HandbookCard } from '@/types/content'
import type { TabKey } from '@/lib/useHashRoute'

interface StudyPageProps {
  routeQuery: Record<string, string>
  onNavigate: (tab: TabKey, param?: string, query?: Record<string, string>) => void
}

export function StudyPage({ routeQuery, onNavigate }: StudyPageProps) {
  const [subTab, setSubTab] = useState<string>(
    routeQuery.sub === 'notes'
      ? 'notes'
      : routeQuery.sub === 'whitelist'
        ? 'whitelist'
        : routeQuery.sub === 'emergency'
          ? 'emergency'
          : routeQuery.part === 'partA'
            ? 'partA'
            : 'partB'
  )
  const [sectionFilter, setSectionFilter] = useState<string>('全部')
  const [noteCategoryFilter, setNoteCategoryFilter] = useState<string>('全部')
  const [selfTest, setSelfTest] = useState(false)
  const [revealedMap, setRevealedMap] = useState<Record<string, Record<number, boolean>>>({})
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [showExampleMap, setShowExampleMap] = useState<Record<string, boolean>>({})

  const starredIds = useStudyStore((s) => s.starredIds)
  const toggleStar = useStudyStore((s) => s.toggleStar)
  const markHandbookViewed = useStudyStore((s) => s.markHandbookViewed)

  useEffect(() => {
    if (
      routeQuery.sub === 'notes' ||
      routeQuery.sub === 'whitelist' ||
      routeQuery.sub === 'emergency'
    ) {
      setSubTab(routeQuery.sub)
    } else if (routeQuery.part === 'partA' || routeQuery.part === 'partB') {
      setSubTab(routeQuery.part)
    }
  }, [routeQuery.sub, routeQuery.part])

  useEffect(() => {
    if (routeQuery.note) {
      setNoteCategoryFilter('全部')
      setTimeout(() => {
        const el = document.getElementById(`note-${routeQuery.note}`)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }, 60)
    }
  }, [routeQuery.note])

  useEffect(() => {
    if (routeQuery.card) {
      markHandbookViewed(routeQuery.card)
      const el = document.getElementById(`card-${routeQuery.card}`)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }
  }, [routeQuery.card, markHandbookViewed])

  const partCards = useMemo(() => {
    if (subTab !== 'partA' && subTab !== 'partB') return []
    const base = HANDBOOK_CARDS.filter((c) => c.part === subTab)
    if (sectionFilter === '全部') return base
    return base.filter((c) => c.section === sectionFilter)
  }, [subTab, sectionFilter])

  const sections = useMemo(() => {
    if (subTab !== 'partA' && subTab !== 'partB') return []
    const set = new Set(HANDBOOK_CARDS.filter((c) => c.part === subTab).map((c) => c.section))
    return ['全部', ...Array.from(set)]
  }, [subTab])

  const filteredNotes = useMemo(() => {
    if (noteCategoryFilter === '全部') return STUDY_NOTES
    return STUDY_NOTES.filter((n) => n.category === noteCategoryFilter)
  }, [noteCategoryFilter])

  const handleCopyCard = (card: HandbookCard) => {
    const plain = card.segments.map((s) => s.text).join('')
    navigator.clipboard?.writeText(plain).then(() => {
      setCopiedId(card.id)
      markHandbookViewed(card.id)
      setTimeout(() => setCopiedId(null), 1500)
    })
  }

  const toggleRevealAllInCard = (card: HandbookCard) => {
    const maskableIndices = card.segments
      .map((s, i) => (s.maskable ? i : -1))
      .filter((i) => i >= 0)
    const cur = revealedMap[card.id] || {}
    const allShown = maskableIndices.every((idx) => cur[idx])
    const next: Record<number, boolean> = {}
    if (!allShown) {
      maskableIndices.forEach((idx) => {
        next[idx] = true
      })
    }
    setRevealedMap((prev) => ({ ...prev, [card.id]: next }))
    markHandbookViewed(card.id)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--ink)]">
            锁定模具手册 & 遮罩自测
          </h2>
          <p className="text-xs sm:text-sm text-[var(--ink2)]">
            只学唯一主力模具，不堆冗余替代句；开启「自测遮罩」即可逐空检测提取准确率
          </p>
        </div>

        <label className="flex items-center gap-2.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2 shadow-xs cursor-pointer">
          <span className="text-xs font-semibold text-[var(--ink)]">自测遮罩</span>
          <Switch
            checked={selfTest}
            onCheckedChange={(v) => {
              setSelfTest(v)
              setRevealedMap({})
            }}
          />
        </label>
      </div>

      {/* Colorify Legend */}
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)]/80 px-3 py-2 text-xs">
        <span className="text-[var(--ink3)] font-medium">语义色标：</span>
        <span className="colorify-verb">核心谓语/动词</span>
        <span className="colorify-chunk">预制安全词块</span>
        <span className="colorify-data">数据/关键要素</span>
        <span className="colorify-connector">逻辑衔接词</span>
        <span className="colorify-trap">高危红线</span>
      </div>

      <Tabs
        value={subTab}
        onValueChange={(val) => {
          setSubTab(val)
          setSectionFilter('全部')
        }}
      >
        <TabsList className="w-full sm:w-auto">
          <TabsTrigger value="partB">
            Part B 大作文 ({HANDBOOK_CARDS.filter((c) => c.part === 'partB').length})
          </TabsTrigger>
          <TabsTrigger value="partA">
            Part A 小作文 ({HANDBOOK_CARDS.filter((c) => c.part === 'partA').length})
          </TabsTrigger>
          <TabsTrigger value="notes">心得手记 ({STUDY_NOTES.length})</TabsTrigger>
          <TabsTrigger value="whitelist">个人白名单 ({ERRORS_DATA.whitelistDays.length}天)</TabsTrigger>
          <TabsTrigger value="emergency">考前急救卡</TabsTrigger>
        </TabsList>

        {(subTab === 'partB' || subTab === 'partA') && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {sections.map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => setSectionFilter(sec)}
                className={cn(
                  'rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer',
                  sectionFilter === sec
                    ? subTab === 'partB'
                      ? 'bg-[var(--method)] text-[#fffdf9]'
                      : 'bg-[var(--accent)] text-[#fffdf9]'
                    : 'border border-[var(--line)] bg-[var(--surface)] text-[var(--ink2)] hover:text-[var(--ink)]'
                )}
              >
                {sec}
              </button>
            ))}
          </div>
        )}

        <TabsContent value="partB" className="space-y-4">
          {partCards.map((card) => (
            <HandbookCardItem
              key={card.id}
              card={card}
              isHighlighted={routeQuery.card === card.id}
              selfTest={selfTest}
              revealedKeys={revealedMap[card.id] || {}}
              isStarred={starredIds.includes(card.id)}
              copied={copiedId === card.id}
              showExample={Boolean(showExampleMap[card.id])}
              onToggleExample={() =>
                setShowExampleMap((m) => ({ ...m, [card.id]: !m[card.id] }))
              }
              onToggleKey={(idx) => {
                markHandbookViewed(card.id)
                setRevealedMap((m) => ({
                  ...m,
                  [card.id]: { ...(m[card.id] || {}), [idx]: !m[card.id]?.[idx] },
                }))
              }}
              onToggleAll={() => toggleRevealAllInCard(card)}
              onCopy={() => handleCopyCard(card)}
              onToggleStar={() => toggleStar(card.id)}
              onGoRecite={() => {
                markHandbookViewed(card.id)
                onNavigate('recite', undefined, { deck: card.deckRef || 'partB-body' })
              }}
              onOpenExam={(year) => onNavigate('exams', String(year))}
            />
          ))}
        </TabsContent>

        <TabsContent value="partA" className="space-y-4">
          {partCards.map((card) => (
            <HandbookCardItem
              key={card.id}
              card={card}
              isHighlighted={routeQuery.card === card.id}
              selfTest={selfTest}
              revealedKeys={revealedMap[card.id] || {}}
              isStarred={starredIds.includes(card.id)}
              copied={copiedId === card.id}
              showExample={Boolean(showExampleMap[card.id])}
              onToggleExample={() =>
                setShowExampleMap((m) => ({ ...m, [card.id]: !m[card.id] }))
              }
              onToggleKey={(idx) => {
                markHandbookViewed(card.id)
                setRevealedMap((m) => ({
                  ...m,
                  [card.id]: { ...(m[card.id] || {}), [idx]: !m[card.id]?.[idx] },
                }))
              }}
              onToggleAll={() => toggleRevealAllInCard(card)}
              onCopy={() => handleCopyCard(card)}
              onToggleStar={() => toggleStar(card.id)}
              onGoRecite={() => {
                markHandbookViewed(card.id)
                onNavigate('recite', undefined, { deck: card.deckRef || 'partA-core' })
              }}
              onOpenExam={(year) => onNavigate('exams', String(year))}
            />
          ))}
        </TabsContent>

        <TabsContent value="notes" className="space-y-4">
          <div className="rounded-xl border border-[var(--method)]/25 bg-[var(--method-soft)]/35 px-4 py-3 text-xs sm:text-sm text-[var(--ink2)]">
            汇总对话中沉淀的高频动词用法、名词作定语与形容词分界、词义边界和自检方法。开启右上角「自测遮罩」即可捂住英文词块默拼自测。
          </div>

          <div className="flex flex-wrap gap-1.5">
            {['全部', ...STUDY_NOTE_CATEGORIES].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setNoteCategoryFilter(cat)}
                className={cn(
                  'rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer',
                  noteCategoryFilter === cat
                    ? 'bg-[var(--method)] text-[#fffdf9]'
                    : 'border border-[var(--line)] bg-[var(--surface)] text-[var(--ink2)] hover:text-[var(--ink)]'
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {filteredNotes.map((note) => (
              <Card
                key={note.id}
                id={`note-${note.id}`}
                className={cn(
                  routeQuery.note === note.id && 'ring-2 ring-[var(--accent)] ring-offset-2'
                )}
              >
                <CardHeader className="border-b border-[var(--line)] bg-[var(--surface2)]/40">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="method">{note.category}</Badge>
                      <h3 className="font-editorial text-base font-bold text-[var(--ink)]">
                        {note.title}
                      </h3>
                    </div>
                    <Badge variant="default">{note.dayTag}</Badge>
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-[var(--ink2)]">{note.summary}</p>
                </CardHeader>
                <CardContent className="space-y-3">
                  <ul className="space-y-2 reading-prose text-sm">
                    {note.points.map((pt, idx) => (
                      <li
                        key={idx}
                        className="rounded-xl border border-[var(--line)] bg-[var(--bg)]/50 px-3 py-2"
                      >
                        {pt.label && (
                          <span className="mr-1.5 font-semibold text-[var(--method-ink)]">
                            {pt.label}：
                          </span>
                        )}
                        <InlineBacktickText text={pt.content} selfTest={selfTest} />
                      </li>
                    ))}
                  </ul>
                  {note.examples && note.examples.length > 0 && (
                    <div className="space-y-1.5 rounded-xl border border-[var(--ok)]/25 bg-[var(--ok-soft)]/35 px-3 py-2.5">
                      <div className="text-[11px] font-bold uppercase tracking-wide text-[var(--ok)]">
                        已验证例句
                      </div>
                      {note.examples.map((ex, i) => (
                        <p key={i} className="font-mono text-xs sm:text-sm text-[var(--ink)]">
                          {ex}
                        </p>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="whitelist" className="space-y-4">
          <div className="rounded-xl border border-[var(--ok)]/30 bg-[var(--ok-soft)]/50 px-4 py-3 text-xs sm:text-sm text-[var(--ink2)]">
            以下内容实时同步自 <code className="font-mono text-[var(--ok)]">logs/grammar-errors.md</code>{' '}
            第四节「个人已验证安全表达白名单」。点击英文胶囊可{selfTest ? '揭晓词块' : '直接复制'}。
          </div>
          {ERRORS_DATA.whitelistDays.map((day) => (
            <Card key={day.dayLabel}>
              <CardHeader className="border-b border-[var(--line)] bg-[var(--ok-soft)]/40">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-editorial text-base font-bold text-[var(--ink)]">
                    {day.title}
                  </h3>
                  <Badge variant="ok">{day.dayLabel} 已焊死</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {day.sections.map((sec) => (
                  <div key={sec.title} className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wide text-[var(--ink3)]">
                      {sec.title}
                    </h4>
                    <ul className="space-y-2 reading-prose text-sm">
                      {sec.entries.map((entry) => (
                        <li
                          key={entry.id}
                          className="rounded-xl border border-[var(--line)] bg-[var(--bg)]/50 px-3 py-2"
                        >
                          {entry.label && (
                            <span className="mr-1.5 font-semibold text-[var(--accent-ink)]">
                              {entry.label}：
                            </span>
                          )}
                          <InlineBacktickText text={entry.content} selfTest={selfTest} />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="emergency" className="space-y-4">
          {/* 50-minute exam timeline */}
          <Card>
            <CardHeader className="border-b border-[var(--line)] bg-[var(--warn-soft)]/50">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[var(--warn)]" />
                <h3 className="font-editorial text-base font-bold">考场 50 分钟黄金时间切片</h3>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex h-3 w-full overflow-hidden rounded-full border border-[var(--line)]">
                <div className="bg-[var(--ink3)]" style={{ width: '6%' }} title="审题 3 min" />
                <div className="bg-[var(--accent)]" style={{ width: '30%' }} title="Part A 15 min" />
                <div className="bg-[var(--method)]" style={{ width: '56%' }} title="Part B 28 min" />
                <div className="bg-[var(--ok)]" style={{ width: '8%' }} title="全卷排雷 4 min" />
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {TIME_SLICES_50MIN.map((t) => (
                  <div
                    key={t.step}
                    className="rounded-xl border border-[var(--line)] bg-[var(--bg)]/50 p-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-[var(--ink)]">{t.step}</span>
                      <Badge variant="warn">{t.minutes} min</Badge>
                    </div>
                    <p className="mt-1 text-xs text-[var(--ink2)]">{t.detail}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* 5 Safe Patterns */}
          <Card>
            <CardHeader className="border-b border-[var(--line)] bg-[var(--method-soft)]/45">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[var(--method)]" />
                <h3 className="font-editorial text-base font-bold">五大零失误黄金安全句式</h3>
              </div>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {FIVE_SAFE_PATTERNS.map((pat) => (
                <div
                  key={pat.name}
                  className="rounded-xl border border-[var(--line)] bg-[var(--bg)]/50 p-3"
                >
                  <div className="text-sm font-semibold text-[var(--method-ink)]">{pat.name}</div>
                  <p className="mt-0.5 text-xs text-[var(--ink2)]">{pat.rule}</p>
                  <p className="mt-1.5 font-mono text-xs sm:text-sm text-[var(--ink)] bg-[var(--surface)] rounded-lg px-2.5 py-1.5 border border-[var(--line)]">
                    {pat.example}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* 4 High-Risk Exam Traps */}
          <Card>
            <CardHeader className="border-b border-[var(--line)] bg-[var(--trap-soft)]/50">
              <div className="flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-[var(--trap)]" />
                <h3 className="font-editorial text-base font-bold">考场四大高危审题与数据陷阱</h3>
              </div>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {EXAMS_DATA.examTraps.map((trap) => (
                <div
                  key={trap.id}
                  className="rounded-xl border border-[var(--line)] bg-[var(--bg)]/50 p-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[var(--trap)]">{trap.title}</span>
                    {trap.years && <Badge variant="trap">{trap.years}</Badge>}
                  </div>
                  <p className="mt-1 whitespace-pre-line text-xs sm:text-sm text-[var(--ink2)]">
                    {trap.detail}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

interface HandbookCardItemProps {
  card: HandbookCard
  isHighlighted: boolean
  selfTest: boolean
  revealedKeys: Record<number, boolean>
  isStarred: boolean
  copied: boolean
  showExample: boolean
  onToggleExample: () => void
  onToggleKey: (idx: number) => void
  onToggleAll: () => void
  onCopy: () => void
  onToggleStar: () => void
  onGoRecite: () => void
  onOpenExam: (year: number) => void
}

function HandbookCardItem({
  card,
  isHighlighted,
  selfTest,
  revealedKeys,
  isStarred,
  copied,
  showExample,
  onToggleExample,
  onToggleKey,
  onToggleAll,
  onCopy,
  onToggleStar,
  onGoRecite,
  onOpenExam,
}: HandbookCardItemProps) {
  const isPartB = card.part === 'partB'

  return (
    <Card
      id={`card-${card.id}`}
      className={cn(isHighlighted && 'ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-[var(--bg)]')}
    >
      <CardHeader
        className={cn(
          'border-b border-[var(--line)]',
          isPartB ? 'bg-[var(--method-soft)]/55' : 'bg-[var(--accent-soft)]/55'
        )}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className={cn(
                  'rounded-md px-1.5 py-0.5 font-mono text-[11px] font-bold',
                  isPartB
                    ? 'bg-[var(--method)] text-[#fffdf9]'
                    : 'bg-[var(--accent)] text-[#fffdf9]'
                )}
              >
                {card.id}
              </span>
              <span className="text-xs text-[var(--ink3)]">{card.section}</span>
              <Badge variant={isPartB ? 'method' : 'accent'}>{card.badge}</Badge>
            </div>
            <h3 className="font-editorial text-base sm:text-lg font-bold text-[var(--ink)]">
              {card.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onToggleStar}
            className="rounded-lg p-1.5 text-[var(--ink3)] hover:bg-[var(--surface)] cursor-pointer"
            aria-label="收藏模具卡"
          >
            <Bookmark
              className={cn('h-4 w-4', isStarred && 'fill-[var(--warn)] text-[var(--warn)]')}
            />
          </button>
        </div>
      </CardHeader>

      <CardContent className="space-y-3.5">
        <p className="text-xs sm:text-sm text-[var(--ink2)]">{card.summary}</p>

        <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)]/60 p-3.5 sm:p-4">
          <ColorifiedSegments
            segments={card.segments}
            selfTest={selfTest}
            revealedKeys={revealedKeys}
            onToggleKey={onToggleKey}
          />
        </div>

        {card.benchmarkEssay && card.benchmarkEssay.length > 0 && (
          <div className="rounded-xl border border-[var(--warn)]/30 bg-[var(--warn-soft)]/45 overflow-hidden">
            <button
              type="button"
              onClick={onToggleExample}
              className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-xs font-semibold text-[var(--warn)] cursor-pointer"
            >
              <span>📝 {card.benchmarkTitle || '实战二稿标杆范例'}</span>
              <span>{showExample ? '收起' : '展开对照'}</span>
            </button>
            {showExample && (
              <div className="border-t border-[var(--warn)]/20 px-3.5 py-3 space-y-2 reading-prose text-sm text-[var(--ink)]">
                {card.benchmarkEssay.map((para, idx) => (
                  <p key={idx} className="whitespace-pre-line">
                    {para}
                  </p>
                ))}
              </div>
            )}
          </div>
        )}

        {card.pitfallNotes.length > 0 && (
          <div className="rounded-xl border border-[var(--trap)]/25 bg-[var(--trap-soft)]/45 px-3.5 py-2.5">
            <div className="text-xs font-semibold text-[var(--trap)] mb-1">排雷锚点</div>
            <ul className="space-y-1 text-xs text-[var(--ink2)] list-disc pl-4">
              {card.pitfallNotes.map((n, i) => (
                <li key={i}>{n}</li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>

      <CardFooter>
        <div className="flex flex-wrap items-center gap-1.5">
          {card.years.slice(0, 6).map((yr) => (
            <button
              key={yr}
              type="button"
              onClick={() => onOpenExam(yr)}
              className="rounded-md border border-[var(--line)] bg-[var(--surface)] px-2 py-0.5 text-[11px] font-medium text-[var(--ink2)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer tabular-nums"
            >
              {yr}真题
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          {selfTest && (
            <Button size="sm" variant="outline" onClick={onToggleAll}>
              {Object.keys(revealedKeys).length > 0 ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" /> 重遮
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" /> 显示本卡
                </>
              )}
            </Button>
          )}
          <Button size="sm" variant="outline" onClick={onCopy}>
            {copied ? <Check className="h-3.5 w-3.5 text-[var(--ok)]" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? '已复制' : '复制'}
          </Button>
          {card.deckRef && (
            <Button size="sm" variant="secondary" onClick={onGoRecite}>
              <Layers className="h-3.5 w-3.5" /> 背这组
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  )
}
