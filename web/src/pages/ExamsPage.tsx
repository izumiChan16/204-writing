import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  Bookmark,
  Eye,
  EyeOff,
  FileBarChart2,
  Highlighter,
  ShieldAlert,
  Star,
} from 'lucide-react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
} from 'recharts'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ColorifiedSegments } from '@/components/ColorifiedText'
import { EXAMS_DATA } from '@/data/content'
import { EXAM_CHARTS } from '@/data/exam-charts'
import { highlightModelParagraph } from '@/lib/mold-highlighter'
import { useStudyStore } from '@/store/useStudyStore'
import { cn } from '@/lib/utils'
import type { ExamChartData, ExamYearEntry, PartBChartType } from '@/types/content'

interface ExamsPageProps {
  routeParam?: string
  onNavigateYear: (year?: number) => void
}

const CHART_LABEL: Record<PartBChartType | 'all', string> = {
  all: '全部图型',
  'multi-bar': '静态多选柱图',
  pie: '静态单选饼图',
  trend: '动态趋势柱/折线',
  table: '二维交叉表格',
}

const PART_B_PARA_LABELS = ['首段 · 图表概括', '中段 · 原因论证', '尾段 · 客观收尾']

export function ExamsPage({ routeParam, onNavigateYear }: ExamsPageProps) {
  const [search, setSearch] = useState('')
  const [onlyKey, setOnlyKey] = useState(false)
  const [chartFilter, setChartFilter] = useState<PartBChartType | 'all'>('all')

  const starredIds = useStudyStore((s) => s.starredIds)
  const toggleStar = useStudyStore((s) => s.toggleStar)

  const selectedYear = routeParam ? Number(routeParam) : null
  const activeExam = selectedYear
    ? EXAMS_DATA.exams.find((e) => e.year === selectedYear)
    : undefined

  const filteredExams = useMemo(() => {
    const q = search.trim().toLowerCase()
    return EXAMS_DATA.exams.filter((ex) => {
      if (onlyKey && !ex.isKeyExam) return false
      if (chartFilter !== 'all' && ex.partB.chartCategory !== chartFilter) return false
      if (!q) return true
      return `${ex.year} ${ex.partA.genreAndRecipient} ${ex.partA.keyPoints} ${ex.partB.topicTitle} ${ex.partB.recommendedAngles}`
        .toLowerCase()
        .includes(q)
    })
  }, [search, onlyKey, chartFilter])

  if (activeExam) {
    return (
      <ExamDetailWorkspace
        exam={activeExam}
        onBack={() => onNavigateYear(undefined)}
        isStarred={starredIds.includes(`exam-${activeExam.year}`)}
        onToggleStar={() => toggleStar(`exam-${activeExam.year}`)}
      />
    )
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--ink)]">
          2010–2026 真题图表库 & 标杆范文
        </h2>
        <p className="text-xs sm:text-sm text-[var(--ink2)]">
          全 17 年 34 篇统一风格 18–20 分标杆；真实 Recharts 图表呈现，自动高亮标杆范文中的锁定模具与复用词块
        </p>
      </div>

      <Card>
        <CardContent className="space-y-3 py-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="搜年份（2025）、话题（手机阅读 / 快递 / 博物馆）..."
              className="flex-1 min-w-[200px]"
            />
            <Button
              size="sm"
              variant={onlyKey ? 'default' : 'outline'}
              onClick={() => setOnlyKey((v) => !v)}
            >
              <Star className="h-3.5 w-3.5" /> 仅看重点精写 ★ (10)
            </Button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(CHART_LABEL) as Array<PartBChartType | 'all'>).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setChartFilter(k)}
                className={cn(
                  'rounded-full px-3 py-1 text-xs font-medium cursor-pointer',
                  chartFilter === k
                    ? 'bg-[var(--method)] text-[#fffdf9]'
                    : 'border border-[var(--line)] bg-[var(--surface)] text-[var(--ink2)]'
                )}
              >
                {CHART_LABEL[k]}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2">
        {filteredExams.map((ex) => {
          const isStarred = starredIds.includes(`exam-${ex.year}`)
          return (
            <Card
              key={ex.year}
              className="flex flex-col justify-between transition-shadow hover:shadow-md"
            >
              <CardHeader className="border-b border-[var(--line)] bg-[var(--surface2)]/35 py-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-editorial text-xl font-extrabold text-[var(--ink)] tabular-nums">
                      {ex.year}
                    </span>
                    {ex.isKeyExam && <Badge variant="accent">★ 重点精写</Badge>}
                    <Badge variant="method">{ex.partB.chartTypeLabel}</Badge>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleStar(`exam-${ex.year}`)}
                    className="p-1 text-[var(--ink3)] hover:text-[var(--warn)] cursor-pointer"
                    aria-label="收藏真题"
                  >
                    <Bookmark
                      className={cn('h-4 w-4', isStarred && 'fill-[var(--warn)] text-[var(--warn)]')}
                    />
                  </button>
                </div>
              </CardHeader>

              <CardContent className="space-y-2 py-3.5 text-xs sm:text-sm">
                <div>
                  <span className="font-semibold text-[var(--method-ink)]">Part B：</span>
                  <span className="text-[var(--ink)]">{ex.partB.topicTitle}</span>
                </div>
                <div>
                  <span className="font-semibold text-[var(--accent-ink)]">Part A：</span>
                  <span className="text-[var(--ink2)]">{ex.partA.genreAndRecipient}</span>
                </div>
                <div className="text-xs text-[var(--ink3)]">
                  推荐视角：{ex.partB.recommendedAngles}
                </div>
              </CardContent>

              <CardFooter>
                <span className="text-[11px] text-[var(--ink3)] truncate max-w-[60%]">
                  {ex.partA.toneAndSignature}
                </span>
                <Button size="sm" onClick={() => onNavigateYear(ex.year)}>
                  <FileBarChart2 className="h-3.5 w-3.5" /> 看图 & 范文
                </Button>
              </CardFooter>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

function ExamDetailWorkspace({
  exam,
  onBack,
  isStarred,
  onToggleStar,
}: {
  exam: ExamYearEntry
  onBack: () => void
  isStarred: boolean
  onToggleStar: () => void
}) {
  const [partTab, setPartTab] = useState<'partB' | 'partA'>('partB')
  const chartData = EXAM_CHARTS[exam.year]

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [exam.year])

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" onClick={onBack}>
            <ArrowLeft className="h-3.5 w-3.5" /> 全部年份
          </Button>
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--ink)] tabular-nums">
            {exam.year} 年考研英语（二）真题
          </h2>
          {exam.isKeyExam && <Badge variant="accent">★ 重点精写</Badge>}
        </div>

        <Button size="sm" variant="ghost" onClick={onToggleStar}>
          <Bookmark className={cn('h-4 w-4', isStarred && 'fill-[var(--warn)] text-[var(--warn)]')} />
          {isStarred ? '已收藏' : '收藏'}
        </Button>
      </div>

      <Tabs value={partTab} onValueChange={(v) => setPartTab(v as 'partB' | 'partA')}>
        <TabsList>
          <TabsTrigger value="partB">Part B 大作文 (15 分)</TabsTrigger>
          <TabsTrigger value="partA">Part A 小作文 (10 分)</TabsTrigger>
        </TabsList>

        <TabsContent value="partB" className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-12">
            {/* Left: Chart & Prompt */}
            <div className="lg:col-span-5 space-y-4">
              {chartData && <ExamChartCard chart={chartData} />}

              <Card>
                <CardContent className="space-y-2.5 py-3.5 text-xs sm:text-sm">
                  <div>
                    <span className="font-semibold text-[var(--method-ink)]">题干要点：</span>
                    <span className="text-[var(--ink)]">{exam.partB.topicTitle}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-[var(--ok)]">推荐中段视角：</span>
                    <span className="text-[var(--ink2)]">{exam.partB.recommendedAngles}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-[var(--warn)]">审题与排期提示：</span>
                    <span className="text-[var(--ink2)]">{exam.partB.pitfallAndSchedule}</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right: Highlighted Model Essay */}
            <div className="lg:col-span-7">
              <ModelEssayCard
                key={`${exam.year}-partB`}
                part="partB"
                title={`18–20 分标杆范文（${exam.partB.model.metaTitle}）`}
                paragraphs={exam.partB.model.paragraphs}
                tags={exam.partB.model.reuseTags}
              />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="partA" className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              <Card>
                <CardHeader className="border-b border-[var(--line)] bg-[var(--accent-soft)]/50">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="accent">{exam.partA.functionType}</Badge>
                    <span className="text-xs font-english text-[var(--accent-ink)]">
                      署名：{exam.partA.model.signature}
                    </span>
                  </div>
                  <h3 className="mt-1 font-editorial text-base font-bold text-[var(--ink)]">
                    {exam.partA.genreAndRecipient}
                  </h3>
                </CardHeader>
                <CardContent className="space-y-3 text-xs sm:text-sm">
                  <div>
                    <div className="font-semibold text-[var(--ink)] mb-1">必须覆盖的 2 个要点：</div>
                    <p className="text-[var(--ink2)]">{exam.partA.keyPoints}</p>
                  </div>
                  <div>
                    <div className="font-semibold text-[var(--ink)] mb-1">语气与落款要求：</div>
                    <p className="text-[var(--ink2)]">{exam.partA.toneAndSignature}</p>
                  </div>
                  <div className="rounded-xl border border-[var(--trap)]/25 bg-[var(--trap-soft)]/50 p-3">
                    <div className="font-semibold text-[var(--trap)] mb-0.5">审题避坑</div>
                    <p className="text-xs text-[var(--ink2)]">{exam.partA.pitfallAndSchedule}</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-7">
              <ModelEssayCard
                key={`${exam.year}-partA`}
                part="partA"
                title={`18–20 分标杆范文（${exam.partA.model.metaTitle}）`}
                paragraphs={exam.partA.model.paragraphs}
                tags={[exam.partA.functionType, exam.partA.model.toneLabel]}
              />
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function ExamChartCard({ chart }: { chart: ExamChartData }) {
  return (
    <Card>
      <CardHeader className="border-b border-[var(--line)] bg-[var(--method-soft)]/45 py-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-editorial text-sm sm:text-base font-bold text-[var(--ink)]">
            {chart.titleZh}
          </h3>
          <Badge variant="method">单位：{chart.unit}</Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-3 py-4">
        {chart.warningBanner && (
          <div className="flex items-start gap-2 rounded-xl border border-[var(--warn)]/35 bg-[var(--warn-soft)]/60 px-3 py-2 text-xs text-[var(--ink)]">
            <ShieldAlert className="h-4 w-4 shrink-0 text-[var(--warn)] mt-0.5" />
            <span>{chart.warningBanner}</span>
          </div>
        )}

        {chart.type === 'table' && chart.tableHeaders && chart.tableRows ? (
          <div className="overflow-x-auto rounded-xl border border-[var(--line)]">
            <table className="w-full text-xs sm:text-sm text-center">
              <thead className="bg-[var(--surface2)] text-[var(--ink)]">
                <tr>
                  {chart.tableHeaders.map((h) => (
                    <th key={h} className="px-3 py-2 font-semibold border-b border-[var(--line)]">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)]">
                {chart.tableRows.map((row) => (
                  <tr key={row.group} className="bg-[var(--surface)]">
                    <td className="px-3 py-2.5 font-semibold text-[var(--ink)]">{row.group}</td>
                    {row.values.map((v, i) => (
                      <td
                        key={i}
                        className={cn(
                          'px-3 py-2.5 tabular-nums',
                          v === '0.0%' || v === '64.0%'
                            ? 'font-bold text-[var(--danger)] bg-[var(--danger-soft)]/35'
                            : v === '40.0%'
                              ? 'font-bold text-[var(--ok)] bg-[var(--ok-soft)]/35'
                              : 'text-[var(--ink2)]'
                        )}
                      >
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="h-[270px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              {chart.type === 'pie' ? (
                <PieChart>
                  <Pie
                    data={chart.data}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={88}
                    paddingAngle={2}
                    label={({ name, value }) => `${name} ${value}%`}
                  >
                    {chart.data.map((entry, idx) => (
                      <Cell key={idx} fill={String(entry.color || '#2b54b8')} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                </PieChart>
              ) : chart.type === 'trend-line' || chart.type === 'dual-line' ? (
                <LineChart data={chart.data} margin={{ top: 10, right: 16, left: -12, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--ink2)' }} />
                  <YAxis yAxisId="left" tick={{ fontSize: 11, fill: 'var(--ink2)' }} />
                  {chart.type === 'dual-line' && (
                    <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: 'var(--ink2)' }} />
                  )}
                  <RechartsTooltip />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  {chart.series.map((s) => (
                    <Line
                      key={s.key}
                      type="monotone"
                      yAxisId={s.yAxisId || 'left'}
                      dataKey={s.key}
                      name={s.name}
                      stroke={s.color}
                      strokeWidth={2.5}
                      dot={{ r: 3.5 }}
                    />
                  ))}
                </LineChart>
              ) : (
                <BarChart data={chart.data} margin={{ top: 10, right: 12, left: -12, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--ink2)' }} />
                  <YAxis tick={{ fontSize: 11, fill: 'var(--ink2)' }} />
                  <RechartsTooltip />
                  {chart.series.length > 1 && <Legend wrapperStyle={{ fontSize: 12 }} />}
                  {chart.series.map((s) => (
                    <Bar
                      key={s.key}
                      dataKey={s.key}
                      name={s.name}
                      fill={s.color}
                      radius={[6, 6, 0, 0]}
                    />
                  ))}
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function ModelEssayCard({
  part,
  title,
  paragraphs,
  tags,
}: {
  part: 'partA' | 'partB'
  title: string
  paragraphs: string[]
  tags: string[]
}) {
  const [highlightMold, setHighlightMold] = useState(true)
  const [selfTestMold, setSelfTestMold] = useState(false)
  const [revealedMap, setRevealedMap] = useState<Record<string, boolean>>({})

  const highlightedParagraphs = useMemo(
    () => paragraphs.map((p) => highlightModelParagraph(p, part)),
    [paragraphs, part]
  )

  const hasAnyRevealed = Object.values(revealedMap).some(Boolean)

  const handleToggleAllSelfTest = () => {
    if (hasAnyRevealed) {
      setRevealedMap({})
      return
    }
    const all: Record<string, boolean> = {}
    highlightedParagraphs.forEach((segs, pIdx) => {
      segs.forEach((seg, sIdx) => {
        if (seg.maskable) {
          all[`${pIdx}-${sIdx}`] = true
        }
      })
    })
    setRevealedMap(all)
  }

  return (
    <Card>
      <CardHeader className="border-b border-[var(--line)] bg-[var(--surface2)]/40 py-3 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-editorial text-sm sm:text-base font-bold text-[var(--ink)]">{title}</h3>
          <div className="flex flex-wrap items-center gap-1.5">
            <Button
              size="sm"
              variant={highlightMold ? 'method' : 'outline'}
              onClick={() => {
                const next = !highlightMold
                setHighlightMold(next)
                if (!next) {
                  setSelfTestMold(false)
                  setRevealedMap({})
                }
              }}
            >
              <Highlighter className="h-3.5 w-3.5" /> 模具高亮
            </Button>
            <Button
              size="sm"
              variant={selfTestMold ? 'default' : 'outline'}
              onClick={() => {
                const next = !selfTestMold
                if (next && !highlightMold) {
                  setHighlightMold(true)
                }
                setSelfTestMold(next)
                setRevealedMap({})
              }}
            >
              {selfTestMold ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              遮模具自测
            </Button>
            {selfTestMold && (
              <Button size="sm" variant="ghost" onClick={handleToggleAllSelfTest}>
                {hasAnyRevealed ? '重遮' : '全显'}
              </Button>
            )}
          </div>
        </div>

        {highlightMold && (
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--ink2)]">
            <span className="colorify-verb">蓝=骨架动词</span>
            <span className="colorify-chunk">{part === 'partB' ? '绿=固定收尾/状语' : '绿=固定词块'}</span>
            <span className="colorify-connector">红=逻辑衔接</span>
            <span className="colorify-data">橙=数据/格式</span>
            {selfTestMold && (
              <span className="text-[var(--accent-ink)] font-medium ml-1">
                点击填空可逐个揭晓
              </span>
            )}
          </div>
        )}
      </CardHeader>

      <CardContent className="space-y-4 py-4">
        <div className="space-y-3.5">
          {paragraphs.map((rawParagraph, pIdx) => {
            const segments = highlightedParagraphs[pIdx]
            const paraLabel =
              part === 'partB' && paragraphs.length === 3 ? PART_B_PARA_LABELS[pIdx] : undefined

            const paraRevealed: Record<number, boolean> = {}
            segments.forEach((_, sIdx) => {
              if (revealedMap[`${pIdx}-${sIdx}`]) {
                paraRevealed[sIdx] = true
              }
            })

            return (
              <div
                key={pIdx}
                className={cn(
                  part === 'partB' &&
                    paragraphs.length === 3 &&
                    'rounded-xl border border-[var(--line)] bg-[var(--bg)]/45 p-3.5'
                )}
              >
                {paraLabel && (
                  <div className="mb-1.5">
                    <Badge variant={pIdx === 0 ? 'method' : pIdx === 1 ? 'ok' : 'default'}>
                      {paraLabel}
                    </Badge>
                  </div>
                )}

                {highlightMold || selfTestMold ? (
                  <ColorifiedSegments
                    segments={segments}
                    selfTest={selfTestMold}
                    revealedKeys={paraRevealed}
                    onToggleKey={(sIdx) => {
                      const k = `${pIdx}-${sIdx}`
                      setRevealedMap((prev) => ({ ...prev, [k]: !prev[k] }))
                    }}
                  />
                ) : (
                  <p className="font-english reading-prose whitespace-pre-line text-[var(--ink)]">
                    {rawParagraph}
                  </p>
                )}
              </div>
            )
          })}
        </div>

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--line)]">
            {tags.map((t, i) => (
              <Badge key={i}>{t}</Badge>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
