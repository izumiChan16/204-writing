import { useMemo, useState } from 'react'
import { Search, BookOpen, AlertTriangle, FileText, ShieldCheck, ArrowRight } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogCloseButton } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { HANDBOOK_CARDS } from '@/data/handbook-cards'
import { STUDY_NOTES } from '@/data/study-notes'
import { ERRORS_DATA, EXAMS_DATA } from '@/data/content'
import { cn } from '@/lib/utils'
import type { TabKey } from '@/lib/useHashRoute'

type SearchScope = 'all' | 'handbook' | 'notes' | 'errors' | 'exams' | 'whitelist'

interface QuickSearchDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onNavigate: (tab: TabKey, param?: string, query?: Record<string, string>) => void
  onOpenQuickCard: (cardId: string) => void
}

interface SearchHit {
  id: string
  scope: Exclude<SearchScope, 'all'>
  badge: string
  title: string
  snippet: string
  onSelect: () => void
}

export function QuickSearchDialog({
  open,
  onOpenChange,
  onNavigate,
  onOpenQuickCard,
}: QuickSearchDialogProps) {
  const [query, setQuery] = useState('')
  const [scope, setScope] = useState<SearchScope>('all')

  const hits = useMemo<SearchHit[]>(() => {
    const q = query.trim().toLowerCase()
    const results: SearchHit[] = []

    if (scope === 'all' || scope === 'handbook') {
      for (const card of HANDBOOK_CARDS) {
        const hay = `${card.id} ${card.title} ${card.summary} ${card.segments.map((s) => s.text).join(' ')} ${card.pitfallNotes.join(' ')}`.toLowerCase()
        if (!q || hay.includes(q)) {
          results.push({
            id: `hb-${card.id}`,
            scope: 'handbook',
            badge: `${card.id} · 模具`,
            title: card.title,
            snippet: card.summary,
            onSelect: () => {
              onOpenChange(false)
              onOpenQuickCard(card.id)
            },
          })
        }
      }
    }

    if (scope === 'all' || scope === 'notes') {
      for (const note of STUDY_NOTES) {
        const hay = `${note.title} ${note.category} ${note.summary} ${note.points
          .map((p) => `${p.label || ''} ${p.content}`)
          .join(' ')} ${(note.examples || []).join(' ')}`.toLowerCase()
        if (!q || hay.includes(q)) {
          results.push({
            id: `nt-${note.id}`,
            scope: 'notes',
            badge: `心得 · ${note.category}`,
            title: note.title,
            snippet: note.summary,
            onSelect: () => {
              onOpenChange(false)
              onNavigate('study', undefined, { sub: 'notes', note: note.id })
            },
          })
        }
      }
    }

    if (scope === 'all' || scope === 'exams') {
      for (const ex of EXAMS_DATA.exams) {
        const hay = `${ex.year} ${ex.partA.genreAndRecipient} ${ex.partA.keyPoints} ${ex.partB.topicTitle} ${ex.partB.chartTypeLabel} ${ex.partB.recommendedAngles}`.toLowerCase()
        if (!q || hay.includes(q)) {
          results.push({
            id: `ex-${ex.year}`,
            scope: 'exams',
            badge: `${ex.year}${ex.isKeyExam ? '★' : ''} · 真题`,
            title: `${ex.year} 年：${ex.partB.topicTitle}`,
            snippet: `Part A：${ex.partA.genreAndRecipient} ｜ ${ex.partB.chartTypeLabel}`,
            onSelect: () => {
              onOpenChange(false)
              onNavigate('exams', String(ex.year))
            },
          })
        }
      }
    }

    if ((scope === 'all' && q.length >= 1) || scope === 'errors') {
      for (const err of ERRORS_DATA.items) {
        const hay = `${err.sourceTitle} ${err.tag} ${err.wrongSentence} ${err.hint} ${err.correctSentence} ${err.rule}`.toLowerCase()
        if (!q || hay.includes(q)) {
          results.push({
            id: err.id,
            scope: 'errors',
            badge: `${err.tag}`,
            title: err.correctSentence,
            snippet: `原错句：${err.wrongSentence} ｜ ${err.rule}`,
            onSelect: () => {
              onOpenChange(false)
              onNavigate('drill', undefined, { tab: 'errors', tag: err.tag, q: q || err.sourceTitle })
            },
          })
        }
      }
    }

    if ((scope === 'all' && q.length >= 1) || scope === 'whitelist') {
      for (const day of ERRORS_DATA.whitelistDays) {
        for (const sec of day.sections) {
          for (const ent of sec.entries) {
            const hay = `${day.title} ${sec.title} ${ent.label} ${ent.content}`.toLowerCase()
            if (!q || hay.includes(q)) {
              results.push({
                id: ent.id,
                scope: 'whitelist',
                badge: `${day.dayLabel} · 白名单`,
                title: ent.label || sec.title,
                snippet: ent.content.replace(/`/g, ''),
                onSelect: () => {
                  onOpenChange(false)
                  onNavigate('study', undefined, { sub: 'whitelist' })
                },
              })
            }
          }
        }
      }
    }

    return results.slice(0, 30)
  }, [query, scope, onNavigate, onOpenChange, onOpenQuickCard])

  const scopes: Array<{ key: SearchScope; label: string }> = [
    { key: 'all', label: '全部' },
    { key: 'handbook', label: '模具与抽屉' },
    { key: 'notes', label: '心得手记' },
    { key: 'exams', label: '17年真题' },
    { key: 'errors', label: '个人踩坑' },
    { key: 'whitelist', label: '白名单' },
  ]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="p-0">
        <DialogHeader className="py-2.5">
          <div className="flex items-center gap-2 flex-1">
            <Search className="h-4 w-4 text-[var(--ink3)] shrink-0" />
            <Input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜模具卡（如 B-M-00）、年份（2025）、错词（prompt / account for）..."
              className="border-0 bg-transparent px-0 focus-visible:ring-0 shadow-none"
            />
          </div>
          <DialogTitle className="sr-only">全局速查</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>

        <div className="flex flex-wrap gap-1.5 border-b border-[var(--line)] bg-[var(--surface2)]/40 px-4 py-2">
          {scopes.map((s) => (
            <button
              key={s.key}
              type="button"
              onClick={() => setScope(s.key)}
              className={cn(
                'rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors cursor-pointer',
                scope === s.key
                  ? 'bg-[var(--accent)] text-[#fffdf9]'
                  : 'bg-[var(--surface)] text-[var(--ink2)] border border-[var(--line)] hover:text-[var(--ink)]'
              )}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="max-h-[58dvh] overflow-y-auto divide-y divide-[var(--line)]">
          {hits.length === 0 ? (
            <div className="py-12 text-center text-sm text-[var(--ink3)]">
              没有找到匹配「{query}」的素材，换个关键词试试
            </div>
          ) : (
            hits.map((hit) => (
              <button
                key={hit.id}
                type="button"
                onClick={hit.onSelect}
                className="flex w-full items-start justify-between gap-3 px-4 py-3 text-left hover:bg-[var(--surface2)]/55 transition-colors cursor-pointer"
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={
                        hit.scope === 'handbook' || hit.scope === 'notes'
                          ? 'method'
                          : hit.scope === 'errors'
                            ? 'danger'
                            : hit.scope === 'whitelist'
                              ? 'ok'
                              : 'accent'
                      }
                    >
                      {(hit.scope === 'handbook' || hit.scope === 'notes') && (
                        <BookOpen className="h-3 w-3" />
                      )}
                      {hit.scope === 'errors' && <AlertTriangle className="h-3 w-3" />}
                      {hit.scope === 'exams' && <FileText className="h-3 w-3" />}
                      {hit.scope === 'whitelist' && <ShieldCheck className="h-3 w-3" />}
                      {hit.badge}
                    </Badge>
                    <span className="truncate text-sm font-semibold text-[var(--ink)]">{hit.title}</span>
                  </div>
                  <p className="line-clamp-2 text-xs text-[var(--ink2)]">{hit.snippet}</p>
                </div>
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[var(--ink3)]" />
              </button>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
