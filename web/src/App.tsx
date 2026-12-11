import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import { TooltipProvider } from '@/components/ui/tooltip'
import { AppShell } from '@/components/AppShell'
import { QuickSearchDialog } from '@/components/QuickSearchDialog'
import { HandbookQuickSheet } from '@/components/HandbookQuickSheet'
import { StudyPage } from '@/pages/StudyPage'
import { RecitePage } from '@/pages/RecitePage'
import { ALL_FLASHCARDS } from '@/data/content'
import { isCardDue } from '@/lib/fsrs'
import { startCloudSyncLifecycle } from '@/lib/cloud-sync'
import { buildHashUrl, useHashRoute } from '@/lib/useHashRoute'
import { useStudyStore } from '@/store/useStudyStore'

const ExamsPage = lazy(() => import('@/pages/ExamsPage').then((module) => ({ default: module.ExamsPage })))
const MatchPage = lazy(() => import('@/pages/MatchPage').then((module) => ({ default: module.MatchPage })))
const DashboardPage = lazy(() => import('@/pages/DashboardPage').then((module) => ({ default: module.DashboardPage })))

export default function App() {
  const { route, navigate } = useHashRoute()
  const [searchOpen, setSearchOpen] = useState(false)
  const [quickCardId, setQuickCardId] = useState<string | null>(null)

  const theme = useStudyStore((s) => s.theme)
  const fontScale = useStudyStore((s) => s.fontScale)
  const fsrsCards = useStudyStore((s) => s.fsrsCards)
  const markHandbookViewed = useStudyStore((s) => s.markHandbookViewed)
  const setLastRoute = useStudyStore((s) => s.setLastRoute)

  useEffect(() => startCloudSyncLifecycle(), [])

  // Apply theme class & font scale attribute
  useEffect(() => {
    const root = document.documentElement
    const apply = () => {
      const prefersDark =
        window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      const isDark = theme === 'dark' || (theme === 'system' && prefersDark)
      root.classList.toggle('dark', isDark)
    }
    apply()
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    mq.addEventListener?.('change', apply)
    return () => mq.removeEventListener?.('change', apply)
  }, [theme])

  useEffect(() => {
    document.documentElement.setAttribute('data-fs', String(fontScale))
  }, [fontScale])

  // Record last visited study route
  useEffect(() => {
    if (route.tab !== 'dashboard') {
      setLastRoute(buildHashUrl(route.tab, route.param, route.query))
    }
  }, [route, setLastRoute])

  // Ctrl+K / Cmd+K global shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.isComposing || e.keyCode === 229 || e.altKey || e.shiftKey) return
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 'k') return
      e.preventDefault()
      if (!e.repeat) setSearchOpen((v) => !v)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const dueCount = useMemo(
    () => ALL_FLASHCARDS.filter((c) => isCardDue(fsrsCards[c.id])).length,
    [fsrsCards]
  )
  const handleOpenQuickCard = (cardId: string) => {
    markHandbookViewed(cardId)
    setQuickCardId(cardId)
  }

  return (
    <TooltipProvider>
      <AppShell
        activeTab={route.tab}
        onNavigate={(tab) => navigate(tab)}
        onOpenSearch={() => setSearchOpen(true)}
        dueCount={dueCount}
      >
        <Suspense fallback={<p role="status" className="text-sm text-[var(--ink2)]">载入中…</p>}>
          {route.tab === 'study' && <StudyPage routeQuery={route.query} onNavigate={navigate} />}
          {route.tab === 'match' && (
            <MatchPage
              routeParam={route.param}
              onNavigate={navigate}
              onOpenQuickCard={handleOpenQuickCard}
              shortcutsSuspended={searchOpen || Boolean(quickCardId)}
            />
          )}
          {route.tab === 'recite' && (
            <RecitePage
              routeQuery={route.query}
              onOpenQuickCard={handleOpenQuickCard}
              onNavigate={navigate}
              shortcutsSuspended={searchOpen || Boolean(quickCardId)}
            />
          )}
          {route.tab === 'exams' && (
            <ExamsPage routeParam={route.param} onNavigateYear={(year) => navigate('exams', year ? String(year) : undefined)} />
          )}
          {route.tab === 'dashboard' && <DashboardPage onNavigate={navigate} />}
        </Suspense>
      </AppShell>

      <QuickSearchDialog
        open={searchOpen}
        onOpenChange={setSearchOpen}
        onNavigate={navigate}
        onOpenQuickCard={handleOpenQuickCard}
      />

      <HandbookQuickSheet
        key={quickCardId}
        cardId={quickCardId}
        onClose={() => setQuickCardId(null)}
        onNavigate={navigate}
      />
    </TooltipProvider>
  )
}
