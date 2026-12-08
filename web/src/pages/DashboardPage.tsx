import { useMemo, useRef, useState } from 'react'
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Circle,
  Download,
  Flame,
  RotateCcw,
  Upload,
} from 'lucide-react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
} from 'recharts'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { Progress } from '@/components/ui/progress'
import { ALL_FLASHCARDS, ERRORS_DATA, PROGRESS_DATA } from '@/data/content'
import { isCardDue, isCardLearned } from '@/lib/fsrs'
import { computeStreak, useStudyStore, type ThemeMode } from '@/store/useStudyStore'
import { cn, daysUntil, getTodayKey } from '@/lib/utils'
import type { TabKey } from '@/lib/useHashRoute'

interface DashboardPageProps {
  onNavigate: (tab: TabKey, param?: string, query?: Record<string, string>) => void
}

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  const theme = useStudyStore((s) => s.theme)
  const setTheme = useStudyStore((s) => s.setTheme)
  const fontScale = useStudyStore((s) => s.fontScale)
  const setFontScale = useStudyStore((s) => s.setFontScale)
  const examDate = useStudyStore((s) => s.examDate)
  const setExamDate = useStudyStore((s) => s.setExamDate)
  const dailyNewLimit = useStudyStore((s) => s.dailyNewLimit)
  const setDailyNewLimit = useStudyStore((s) => s.setDailyNewLimit)
  const autoAdvance = useStudyStore((s) => s.autoAdvance)
  const setAutoAdvance = useStudyStore((s) => s.setAutoAdvance)
  const fsrsCards = useStudyStore((s) => s.fsrsCards)
  const masteredErrorIds = useStudyStore((s) => s.masteredErrorIds)
  const dailyActivity = useStudyStore((s) => s.dailyActivity)
  const lastRoute = useStudyStore((s) => s.lastRoute)
  const exportBackupJson = useStudyStore((s) => s.exportBackupJson)
  const importBackupJson = useStudyStore((s) => s.importBackupJson)
  const resetAllProgress = useStudyStore((s) => s.resetAllProgress)

  const fileInputRef = useRef<HTMLInputElement>(null)
  const [backupMsg, setBackupMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const [confirmReset, setConfirmReset] = useState(false)

  const daysLeft = daysUntil(examDate)
  const streak = computeStreak(dailyActivity)
  const todayStats = dailyActivity[getTodayKey()] || { reviews: 0, drills: 0 }
  const dueCount = ALL_FLASHCARDS.filter((c) => isCardDue(fsrsCards[c.id])).length
  const learnedCount = ALL_FLASHCARDS.filter((c) => isCardLearned(fsrsCards[c.id])).length

  const errorChartData = useMemo(() => {
    return ERRORS_DATA.categoryStats.map((st) => {
      const catItems = ERRORS_DATA.items.filter((i) => i.tag === st.tag)
      const mastered = catItems.filter((i) => masteredErrorIds.includes(i.id)).length
      return {
        tag: st.tag,
        name: st.label,
        未免疫: Math.max(0, st.total - mastered),
        已免疫: mastered,
      }
    })
  }, [masteredErrorIds])

  const sprintPct = Math.round((PROGRESS_DATA.completedDays / PROGRESS_DATA.totalDays) * 100)

  const handleExport = () => {
    const json = exportBackupJson()
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `kaoyan-writing-backup-${getTodayKey()}.json`
    a.click()
    URL.revokeObjectURL(url)
    setBackupMsg({ ok: true, text: '学习记录 JSON 已导出下载。' })
  }

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const res = importBackupJson(String(reader.result || ''))
      setBackupMsg(
        res.ok
          ? { ok: true, text: '恢复成功！所有闪卡、免疫记录与草稿已同步还原。' }
          : { ok: false, text: res.error || '导入失败' }
      )
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  return (
    <div className="space-y-5">
      {/* Hero Summary Card */}
      <Card className="border-[var(--accent)]/30 bg-gradient-to-br from-[var(--accent-soft)]/60 via-[var(--surface)] to-[var(--surface)]">
        <CardContent className="space-y-4 py-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <Badge variant="accent">Day {PROGRESS_DATA.currentDay} / {PROGRESS_DATA.totalDays} 冲刺中</Badge>
              <h2 className="mt-2 font-editorial text-2xl font-extrabold text-[var(--ink)]">
                距目标考试仅剩 <span className="text-[var(--accent)] tabular-nums">{daysLeft}</span> 天
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[var(--ink2)]">
                已完成 {PROGRESS_DATA.completedDays} 天二稿清零 · 稳拿 18–20 分清晰自然档
              </p>
            </div>

            {lastRoute && lastRoute !== '#/dashboard' && (
              <Button
                size="sm"
                onClick={() => {
                  window.location.hash = lastRoute
                }}
              >
                继续上次学习 <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)]/90 p-3">
              <div className="text-[11px] text-[var(--ink3)]">今日复习 / 排雷</div>
              <div className="mt-0.5 font-editorial text-xl font-bold text-[var(--ink)] tabular-nums">
                {todayStats.reviews} / {todayStats.drills}
              </div>
            </div>
            <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)]/90 p-3">
              <div className="text-[11px] text-[var(--ink3)]">连续打卡</div>
              <div className="mt-0.5 flex items-center gap-1 font-editorial text-xl font-bold text-[var(--warn)] tabular-nums">
                <Flame className="h-4 w-4" /> {streak} 天
              </div>
            </div>
            <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)]/90 p-3">
              <div className="text-[11px] text-[var(--ink3)]">闪卡待复习</div>
              <div className="mt-0.5 font-editorial text-xl font-bold text-[var(--accent)] tabular-nums">
                {dueCount} <span className="text-xs font-normal text-[var(--ink3)]">（已学 {learnedCount}/{ALL_FLASHCARDS.length}）</span>
              </div>
            </div>
            <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)]/90 p-3">
              <div className="text-[11px] text-[var(--ink3)]">踩坑已免疫</div>
              <div className="mt-0.5 font-editorial text-xl font-bold text-[var(--ok)] tabular-nums">
                {masteredErrorIds.length}/{ERRORS_DATA.items.length}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recharts 8-Category Error Breakdown */}
      <Card>
        <CardHeader className="border-b border-[var(--line)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-editorial text-base font-bold text-[var(--ink)]">
                8 类高频错因排雷分布图（点击标签直达专项训练）
              </h3>
              <p className="text-xs text-[var(--ink3)]">
                实时统计来自 logs/grammar-errors.md 的 {ERRORS_DATA.items.length} 条真实一稿错句
              </p>
            </div>
            <Button size="sm" variant="outline" onClick={() => onNavigate('drill')}>
              去排雷
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="h-[260px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={errorChartData} margin={{ top: 10, right: 12, left: -16, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--ink2)' }} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--ink2)' }} />
                <RechartsTooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="已免疫" stackId="a" fill="#1a8a4a" radius={[0, 0, 0, 0]} />
                <Bar dataKey="未免疫" stackId="a" fill="#b83b2d" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {errorChartData.map((d) => (
              <button
                key={d.tag}
                type="button"
                onClick={() => onNavigate('drill', undefined, { tab: 'errors', tag: d.tag })}
                className="rounded-lg border border-[var(--line)] bg-[var(--surface2)]/60 px-2.5 py-1 text-xs text-[var(--ink2)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer tabular-nums"
              >
                {d.name}：待免疫 {d.未免疫}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 14-Day Sprint Progress Timeline */}
      <Card>
        <CardHeader className="border-b border-[var(--line)]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-[var(--method)]" />
              <h3 className="font-editorial text-base font-bold text-[var(--ink)]">
                14 天冲刺 + 收口日进度时间轴
              </h3>
            </div>
            <span className="text-xs font-semibold text-[var(--ok)] tabular-nums">
              {PROGRESS_DATA.completedDays}/{PROGRESS_DATA.totalDays} ({sprintPct}%)
            </span>
          </div>
          <Progress value={sprintPct} className="mt-2" indicatorClassName="bg-[var(--ok)]" />
        </CardHeader>
        <CardContent className="divide-y divide-[var(--line)] py-0">
          {PROGRESS_DATA.days.map((d) => (
            <div key={d.day} className="py-3 flex items-start gap-3">
              {d.completed ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--ok)] mt-0.5" />
              ) : (
                <Circle className="h-4 w-4 shrink-0 text-[var(--ink3)] mt-0.5" />
              )}
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-editorial text-sm font-bold text-[var(--ink)]">
                      {d.dayLabel}
                    </span>
                    <span className="text-xs text-[var(--ink3)]">{d.date}</span>
                    <Badge variant={d.completed ? 'ok' : 'default'}>{d.stage}</Badge>
                    {d.estimatedScore !== '—' && <Badge variant="warn">{d.estimatedScore}</Badge>}
                  </div>
                  {d.draft1Errors !== '—' && (
                    <span className="text-[11px] text-[var(--ink3)]">{d.draft1Errors}</span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-[var(--ink)]">{d.tasks}</p>
                {d.reviewNotes && (
                  <p className="text-xs text-[var(--ink2)] leading-relaxed">{d.reviewNotes}</p>
                )}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Settings & Local-First Backup */}
      <Card>
        <CardHeader className="border-b border-[var(--line)]">
          <h3 className="font-editorial text-base font-bold text-[var(--ink)]">
            偏好设置 & 纯本地数据备份
          </h3>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-[var(--ink2)]">外观主题</label>
              <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--surface2)] p-1">
                {(
                  [
                    ['system', '跟随系统'],
                    ['light', '浅色纸感'],
                    ['dark', '深色暖炭'],
                  ] as Array<[ThemeMode, string]>
                ).map(([k, lbl]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setTheme(k)}
                    className={cn(
                      'rounded-lg py-1.5 text-xs font-medium cursor-pointer',
                      theme === k
                        ? 'bg-[var(--surface)] text-[var(--ink)] shadow-xs'
                        : 'text-[var(--ink2)]'
                    )}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-[var(--ink2)]">正文字号（{fontScale}%）</label>
              <div className="grid grid-cols-5 gap-1 rounded-xl border border-[var(--line)] bg-[var(--surface2)] p-1">
                {([85, 95, 100, 115, 130] as const).map((fs) => (
                  <button
                    key={fs}
                    type="button"
                    onClick={() => setFontScale(fs)}
                    className={cn(
                      'rounded-lg py-1.5 text-xs font-medium cursor-pointer tabular-nums',
                      fontScale === fs
                        ? 'bg-[var(--surface)] text-[var(--ink)] shadow-xs'
                        : 'text-[var(--ink2)]'
                    )}
                  >
                    {fs}%
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="exam-date-input" className="text-xs font-medium text-[var(--ink2)]">
                目标初试日期（用于 FSRS 间隔封顶与倒计时）
              </label>
              <Input
                id="exam-date-input"
                type="date"
                value={examDate}
                onChange={(e) => setExamDate(e.target.value || '2026-12-19')}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="daily-limit-input" className="text-xs font-medium text-[var(--ink2)]">
                每日新背闪卡上限
              </label>
              <Input
                id="daily-limit-input"
                type="number"
                min={5}
                max={60}
                value={dailyNewLimit}
                onChange={(e) => setDailyNewLimit(Math.max(5, Math.min(60, Number(e.target.value) || 15)))}
              />
            </div>
          </div>

          <label className="flex items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--bg)]/50 px-3.5 py-2.5 cursor-pointer">
            <div>
              <div className="text-sm font-medium text-[var(--ink)]">判断句答对自动进入下一题</div>
              <div className="text-xs text-[var(--ink3)]">答对 0.65 秒后自动翻页，答错则停留展示解析</div>
            </div>
            <Switch checked={autoAdvance} onCheckedChange={setAutoAdvance} />
          </label>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--line)]">
            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant="outline" onClick={handleExport}>
                <Download className="h-3.5 w-3.5" /> 导出学习记录 JSON
              </Button>
              <Button size="sm" variant="outline" onClick={() => fileInputRef.current?.click()}>
                <Upload className="h-3.5 w-3.5" /> 导入 JSON 恢复
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                onChange={handleImportFile}
                className="hidden"
              />
            </div>

            {!confirmReset ? (
              <Button size="sm" variant="ghost" onClick={() => setConfirmReset(true)}>
                <RotateCcw className="h-3.5 w-3.5" /> 清空本地进度
              </Button>
            ) : (
              <div className="flex items-center gap-1.5">
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => {
                    resetAllProgress()
                    setConfirmReset(false)
                    setBackupMsg({ ok: true, text: '本地闪卡与统计进度已重置。' })
                  }}
                >
                  确认清空
                </Button>
                <Button size="sm" variant="outline" onClick={() => setConfirmReset(false)}>
                  取消
                </Button>
              </div>
            )}
          </div>

          {backupMsg && (
            <p
              className={cn(
                'text-xs font-medium',
                backupMsg.ok ? 'text-[var(--ok)]' : 'text-[var(--danger)]'
              )}
            >
              {backupMsg.text}
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
