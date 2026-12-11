import { useRef, useState } from 'react'
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Circle,
  Download,
  Eye,
  EyeOff,
  Flame,
  RotateCcw,
  Upload,
} from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { ALL_FLASHCARDS, PROGRESS_DATA } from '@/data/content'
import { SPECIALTY_FLASHCARDS } from '@/data/flashcards'
import { useCloudSyncStore } from '@/lib/cloud-sync'
import { isCardDue, isCardLearned } from '@/lib/fsrs'
import { computeStreak, useStudyStore, type ThemeMode } from '@/store/useStudyStore'
import { cn, daysUntil, getTodayKey } from '@/lib/utils'
import type { TabKey } from '@/lib/useHashRoute'

interface DashboardPageProps {
  onNavigate: (tab: TabKey, param?: string, query?: Record<string, string>) => void
}

function CloudSyncSettings() {
  const sync = useCloudSyncStore()
  const [endpoint, setEndpoint] = useState(sync.endpoint)
  const [token, setToken] = useState(sync.token)
  const [showToken, setShowToken] = useState(false)
  const edited = (endpoint.trim() || '/api/sync') !== sync.endpoint || token.trim() !== sync.token
  const saveMode = !sync.enabled || edited
  const labels = {
    disabled: '未启用（仅本地）',
    idle: '待同步',
    syncing: '同步中…',
    synced: `已同步 · 版本 #${sync.lastRevision}`,
    offline: '离线待同步',
    error: '同步异常',
  }
  const status = sync.status === 'synced' && sync.pendingChanges ? 'idle' : sync.status

  return (
    <form
      id="cloud-sync-settings"
      className="scroll-mt-20 space-y-3 border-t border-[var(--line)] pt-4"
      onSubmit={(event) => {
        event.preventDefault()
        if (saveMode) void sync.configureAndSync({ endpoint, token })
        else void sync.syncNow()
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm font-semibold text-[var(--ink)]">
          云端跨设备同步 <span className="font-normal text-[var(--ink3)]">（1Panel /api/sync）</span>
        </h4>
        <div className="flex flex-wrap items-center gap-2" role="status">
          <Badge variant={status === 'synced' ? 'ok' : status === 'offline' || status === 'error' ? 'warn' : 'default'}>
            {labels[status]}
          </Badge>
          {sync.lastSyncedAt && (
            <span className="text-xs text-[var(--ink3)]">
              上次同步 {new Date(sync.lastSyncedAt).toLocaleString('zh-CN')}
            </span>
          )}
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="sync-endpoint" className="text-xs font-medium text-[var(--ink2)]">同步地址</label>
          <Input
            id="sync-endpoint"
            value={endpoint}
            onChange={(event) => setEndpoint(event.target.value)}
            placeholder="/api/sync"
            autoCapitalize="none"
            spellCheck={false}
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="sync-token" className="text-xs font-medium text-[var(--ink2)]">同步口令</label>
          <div className="flex gap-1.5">
            <Input
              id="sync-token"
              type={showToken ? 'text' : 'password'}
              value={token}
              onChange={(event) => setToken(event.target.value)}
              placeholder="SYNC_TOKEN"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
            />
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => setShowToken(!showToken)}
              aria-label={showToken ? '隐藏同步口令' : '显示同步口令'}
            >
              {showToken ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="submit" size="sm" disabled={sync.status === 'syncing' || (saveMode && !token.trim())}>
          {saveMode ? '保存并立即同步' : '立即同步'}
        </Button>
        {sync.enabled && (
          <Button type="button" size="sm" variant="outline" onClick={() => {
            sync.disableCloudSync()
            setEndpoint(useCloudSyncStore.getState().endpoint)
            setToken('')
            setShowToken(false)
          }}>
            停用云端同步
          </Button>
        )}
      </div>
      {sync.errorMessage && <p role="alert" className="text-xs text-[var(--danger)]">{sync.errorMessage}</p>}
    </form>
  )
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
  const fsrsCards = useStudyStore((s) => s.fsrsCards)
  const dailyActivity = useStudyStore((s) => s.dailyActivity)
  const lastRoute = useStudyStore((s) => s.lastRoute)
  const exportBackupJson = useStudyStore((s) => s.exportBackupJson)
  const importBackupJson = useStudyStore((s) => s.importBackupJson)
  const resetAllProgress = useStudyStore((s) => s.resetAllProgress)
  const cloudSyncEnabled = useCloudSyncStore((s) => s.enabled)

  const fileInputRef = useRef<HTMLInputElement>(null)
  const [backupMsg, setBackupMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const [confirmReset, setConfirmReset] = useState(false)

  const daysLeft = daysUntil(examDate)
  const streak = computeStreak(dailyActivity)
  const todayReviews = dailyActivity[getTodayKey()]?.reviews ?? 0
  const dueCount = ALL_FLASHCARDS.filter((c) => isCardDue(fsrsCards[c.id])).length
  const specialtyLearned = SPECIALTY_FLASHCARDS.filter((c) => isCardLearned(fsrsCards[c.id])).length

  const resumable = /^#\/(?:study|match|recite|exams)(?:[/?]|$)/.test(lastRoute)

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
          ? { ok: true, text: '学习记录与草稿已恢复。' }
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
                已完成 {PROGRESS_DATA.completedDays} 天训练
              </p>
            </div>

            {resumable && (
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
              <div className="text-[11px] text-[var(--ink3)]">今日已背诵</div>
              <div className="mt-0.5 font-editorial text-xl font-bold text-[var(--ink)] tabular-nums">
                {todayReviews}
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
                {dueCount}
              </div>
            </div>
            <button type="button" onClick={() => onNavigate('recite')} className="cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--surface)]/90 p-3 text-left hover:border-[var(--accent)]">
              <div className="text-[11px] text-[var(--ink2)]">40+30 语料进度</div>
              <div className="mt-0.5 flex items-center justify-between font-editorial text-xl font-bold text-[var(--ok)] tabular-nums">
                {specialtyLearned}/{SPECIALTY_FLASHCARDS.length} <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </button>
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
            偏好设置 & 数据同步备份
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

          <CloudSyncSettings />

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
                <RotateCcw className="h-3.5 w-3.5" /> {cloudSyncEnabled ? '清空进度' : '清空本地进度'}
              </Button>
            ) : (
              <div className="flex flex-wrap items-center gap-1.5">
                {cloudSyncEnabled && <span className="text-xs text-[var(--ink2)]">清空后会同步到云端</span>}
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => {
                    resetAllProgress()
                    setConfirmReset(false)
                    setBackupMsg({ ok: true, text: cloudSyncEnabled ? '进度已清空，等待同步到云端。' : '本地进度已清空。' })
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
