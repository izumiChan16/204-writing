import type { ReactNode } from 'react'
import {
  BookOpen,
  Cloud,
  Layers,
  Puzzle,
  FileBarChart2,
  LayoutDashboard,
  Search,
  Sun,
  Moon,
  Monitor,
  Minus,
  Plus,
} from 'lucide-react'
import { motion } from 'motion/react'
import { cn, daysUntil } from '@/lib/utils'
import { useCloudSyncStore } from '@/lib/cloud-sync'
import { useStudyStore, type ThemeMode } from '@/store/useStudyStore'
import type { TabKey } from '@/lib/useHashRoute'

interface NavItem {
  key: TabKey
  label: string
  shortLabel: string
  icon: typeof BookOpen
  badge?: number
}

interface AppShellProps {
  activeTab: TabKey
  onNavigate: (tab: TabKey) => void
  onOpenSearch: () => void
  dueCount: number
  children: ReactNode
}

function CloudSyncIndicator({ onClick }: { onClick: () => void }) {
  const enabled = useCloudSyncStore((s) => s.enabled)
  const status = useCloudSyncStore((s) => s.status)
  const pending = useCloudSyncStore((s) => s.pendingChanges)
  if (!enabled) return null

  const labels = { disabled: '待同步', idle: '待同步', syncing: '同步中', synced: '已同步', offline: '待同步', error: '同步异常' }
  const state = status === 'synced' && pending ? 'idle' : status
  return (
    <button
      type="button"
      onClick={onClick}
      title={`云端同步 · ${labels[state]}`}
      aria-label={`云端同步设置，当前${labels[state]}`}
      className={cn(
        'flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2 text-[11px] hover:bg-[var(--surface2)]',
        state === 'error' ? 'text-[var(--danger)]' : state === 'synced' ? 'text-[var(--ok)]' : 'text-[var(--ink2)]',
      )}
    >
      <Cloud className="h-4 w-4" />
      <span>{labels[state]}</span>
    </button>
  )
}

export function AppShell({
  activeTab,
  onNavigate,
  onOpenSearch,
  dueCount,
  children,
}: AppShellProps) {
  const theme = useStudyStore((s) => s.theme)
  const setTheme = useStudyStore((s) => s.setTheme)
  const fontScale = useStudyStore((s) => s.fontScale)
  const stepFontScale = useStudyStore((s) => s.stepFontScale)
  const examDate = useStudyStore((s) => s.examDate)

  const daysLeft = daysUntil(examDate)

  const navItems: NavItem[] = [
    { key: 'study', label: '模具手册', shortLabel: '手册', icon: BookOpen },
    { key: 'match', label: '素材搭配', shortLabel: '搭配', icon: Puzzle },
    { key: 'recite', label: '挖空背诵', shortLabel: '背诵', icon: Layers, badge: dueCount > 0 ? dueCount : undefined },
    { key: 'exams', label: '17年真题', shortLabel: '真题', icon: FileBarChart2 },
    { key: 'dashboard', label: '冲刺看板', shortLabel: '看板', icon: LayoutDashboard },
  ]

  const cycleTheme = () => {
    const order: ThemeMode[] = ['system', 'light', 'dark']
    const next = order[(order.indexOf(theme) + 1) % order.length]
    setTheme(next)
  }

  const ThemeIcon = theme === 'dark' ? Moon : theme === 'light' ? Sun : Monitor
  const themeLabel = theme === 'dark' ? '深色' : theme === 'light' ? '浅色' : '跟随系统'
  const activeMeta = navItems.find((n) => n.key === activeTab) || navItems[0]
  const openSyncSettings = () => {
    if (activeTab === 'dashboard') document.getElementById('cloud-sync-settings')?.scrollIntoView()
    else onNavigate('dashboard')
  }

  return (
    <div className="min-h-dvh flex flex-col lg:flex-row">
      <button
        type="button"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-[var(--surface)] focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:ring-2 focus:ring-[var(--method)]"
        onClick={() => document.getElementById('main-content')?.focus()}
      >
        跳到正文
      </button>
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:border-r lg:border-[var(--line)] lg:bg-[var(--surface)]/85 lg:sticky lg:top-0 lg:h-dvh">
        <div className="p-5 border-b border-[var(--line)]">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent)] text-[#fffdf9] font-editorial font-bold text-lg shadow-xs">
              写
            </div>
            <div>
              <h1 className="font-editorial text-base font-bold leading-tight text-[var(--ink)]">
                一页写作
              </h1>
              <p className="text-xs text-[var(--ink3)]">考研英语（二）18–20分冲刺</p>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--accent-soft)]/55 px-3 py-2.5 flex items-center justify-between">
            <span className="text-xs font-medium text-[var(--accent-ink)]">距目标考试</span>
            <span className="font-editorial text-lg font-extrabold text-[var(--accent)] tabular-nums">
              {daysLeft} 天
            </span>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = item.key === activeTab
            return (
              <button
                key={item.key}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onNavigate(item.key)}
                className={cn(
                  'relative flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer',
                  isActive
                    ? 'text-[var(--accent-ink)]'
                    : 'text-[var(--ink2)] hover:bg-[var(--surface2)]/70 hover:text-[var(--ink)]'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="desktop-nav-pill"
                    className="absolute inset-0 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent)]/20"
                    transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2.5">
                  <Icon className="h-4 w-4" />
                  {item.label}
                </span>
                {item.badge !== undefined && (
                  <span className="relative z-10 rounded-full bg-[var(--accent)] px-1.5 py-0.5 text-[11px] font-semibold text-[#fffdf9] tabular-nums">
                    {item.badge}
                  </span>
                )}
              </button>
            )
          })}
        </nav>

        <div className="p-3 border-t border-[var(--line)] space-y-2">
          <CloudSyncIndicator onClick={openSyncSettings} />
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex w-full items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--surface2)]/60 px-3 py-2 text-xs text-[var(--ink2)] hover:text-[var(--ink)] cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Search className="h-3.5 w-3.5" /> 全局速查
            </span>
            <kbd className="rounded bg-[var(--surface)] px-1.5 py-0.5 text-[10px] border border-[var(--line)]">
              Ctrl K
            </kbd>
          </button>

          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] p-0.5">
              <button
                type="button"
                onClick={() => stepFontScale(-1)}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-[var(--ink2)] hover:bg-[var(--surface2)] cursor-pointer"
                title="缩小正文字号"
                aria-label="缩小字号"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="px-1.5 text-[11px] font-medium text-[var(--ink2)] tabular-nums">
                {fontScale}%
              </span>
              <button
                type="button"
                onClick={() => stepFontScale(1)}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-[var(--ink2)] hover:bg-[var(--surface2)] cursor-pointer"
                title="放大正文字号"
                aria-label="放大字号"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={cycleTheme}
              className="flex h-8 items-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-2.5 text-xs text-[var(--ink2)] hover:text-[var(--ink)] cursor-pointer"
              title="切换主题"
            >
              <ThemeIcon className="h-3.5 w-3.5" />
              <span>{themeLabel}</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Sticky Frosted Top Bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[var(--line)] bg-[var(--bg)]/85 px-4 py-2.5 backdrop-blur-md lg:hidden">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)] text-[#fffdf9] font-editorial font-bold text-sm">
            写
          </div>
          <div className="min-w-0">
            <div className="font-editorial text-sm font-bold text-[var(--ink)] truncate">
              {activeMeta.label}
            </div>
            <div className="text-[11px] text-[var(--ink3)] tabular-nums">距考试 {daysLeft} 天</div>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <CloudSyncIndicator onClick={openSyncSettings} />
          <div className="flex items-center rounded-lg border border-[var(--line)] bg-[var(--surface)] px-0.5 py-0.5">
            <button
              type="button"
              onClick={() => stepFontScale(-1)}
              className="px-1.5 py-1 text-xs font-semibold text-[var(--ink2)] cursor-pointer"
              aria-label="缩小字号"
            >
              A−
            </button>
            <button
              type="button"
              onClick={() => stepFontScale(1)}
              className="px-1.5 py-1 text-xs font-semibold text-[var(--ink2)] cursor-pointer"
              aria-label="放大字号"
            >
              A+
            </button>
          </div>
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--ink2)] cursor-pointer"
            aria-label="全局速查"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={cycleTheme}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--ink2)] cursor-pointer"
            aria-label={`切换主题，当前为${themeLabel}`}
          >
            <ThemeIcon className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main id="main-content" tabIndex={-1} className="flex-1 min-w-0 scroll-mt-14 pb-24 lg:scroll-mt-0 lg:pb-10">
        <div className="mx-auto max-w-5xl px-3.5 py-4 sm:px-6 sm:py-6">{children}</div>
      </main>

      <nav
        aria-label="底部主导航"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--line)] bg-[var(--surface)]/92 backdrop-blur-md lg:hidden pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-5 h-[58px]">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = item.key === activeTab
            return (
              <button
                key={item.key}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onNavigate(item.key)}
                className={cn(
                  'relative flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors cursor-pointer',
                  isActive ? 'text-[var(--accent)]' : 'text-[var(--ink3)]'
                )}
              >
                <div className="relative">
                  <Icon className="h-[18px] w-[18px]" />
                  {item.badge !== undefined && (
                    <span className="absolute -right-2.5 -top-1 rounded-full bg-[var(--accent)] px-1 text-[9px] font-bold leading-tight text-[#fffdf9] tabular-nums">
                      {item.badge > 99 ? '99+' : item.badge}
                    </span>
                  )}
                </div>
                <span>{item.shortLabel}</span>
              </button>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
