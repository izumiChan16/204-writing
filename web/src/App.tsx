import { useEffect, useMemo, useState } from 'react'
import { TooltipProvider } from '@/components/ui/tooltip'
import { AppShell } from '@/components/AppShell'
import { QuickSearchDialog } from '@/components/QuickSearchDialog'
import { HandbookQuickSheet } from '@/components/HandbookQuickSheet'
import { StudyPage } from '@/pages/StudyPage'
import { RecitePage } from '@/pages/RecitePage'
import { DrillPage } from '@/pages/DrillPage'
import { ExamsPage } from '@/pages/ExamsPage'
import { DashboardPage } from '@/pages/DashboardPage'
import { ALL_FLASHCARDS, ERRORS_DATA } from '@/data/content'
import { isCardDue } from '@/lib/fsrs'
import { startCloudSyncLifecycle } from '@/lib/cloud-sync'
import { buildHashUrl, useHashRoute } from '@/lib/useHashRoute'
import { useStudyStore } from '@/store/useStudyStore'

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
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const dueCount = useMemo(
    () => ALL_FLASHCARDS.filter((c) => isCardDue(fsrsCards[c.id])).length,
    [fsrsCards]
  )
  const unclearedCount = useMemo(
    () => ERRORS_DATA.items.filter((e) => !e.clearedInDraft2).length,
    []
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
        unclearedCount={unclearedCount}
      >
        {route.tab === 'study' && <StudyPage routeQuery={route.query} onNavigate={navigate} />}
        {route.tab === 'recite' && (
          <RecitePage routeQuery={route.query} onOpenQuickCard={handleOpenQuickCard} />
        )}
        {route.tab === 'drill' && (
          <DrillPage routeQuery={route.query} onOpenQuickCard={handleOpenQuickCard} />
        )}
        {route.tab === 'exams' && (
          <ExamsPage
            routeParam={route.param}
            onNavigateYear={(yr) => navigate('exams', yr ? String(yr) : undefined)}
          />
        )}
        {route.tab === 'dashboard' && <DashboardPage onNavigate={navigate} />}
      </AppShell>

      <QuickSearchDialog
        open={searchOpen}
        onOpenChange={setSearchOpen}
        onNavigate={navigate}
        onOpenQuickCard={handleOpenQuickCard}
      />

      <HandbookQuickSheet
        cardId={quickCardId}
        onClose={() => setQuickCardId(null)}
        onNavigate={navigate}
      />
    </TooltipProvider>
  )
}
