import { useEffect, useMemo, useRef, useState } from 'react'
import { Search, BookOpen, FileText, Layers, ArrowRight, Puzzle } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogCloseButton } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { HANDBOOK_CARDS } from '@/data/handbook-cards'
import type { MaterialMatchQuestion } from '@/data/material-match'
import { EXAM_SELF_CHECK, STUDY_NOTES } from '@/data/study-notes'
import { EXAMS_DATA } from '@/data/content'
import { SPECIALTY_FLASHCARDS } from '@/data/flashcards'
import { cn } from '@/lib/utils'
import type { Navigate } from '@/lib/useHashRoute'

type SearchScope = 'all' | 'handbook' | 'drills' | 'notes' | 'exams'

interface QuickSearchDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onNavigate: Navigate
  onOpenQuickCard: (cardId: string) => void
}

interface SearchHit {
  id: string
  scope: Exclude<SearchScope, 'all'> | 'match'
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
  const [matchQuestions, setMatchQuestions] = useState<MaterialMatchQuestion[]>([])
  const input = useRef<HTMLInputElement>(null)
  const results = useRef<HTMLDivElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  const selected = useRef(false)

  useEffect(() => {
    if (!open || matchQuestions.length > 0) return
    let active = true
    void import('@/data/material-match').then(
      ({ MATERIAL_MATCH_QUESTIONS }) => { if (active) setMatchQuestions(MATERIAL_MATCH_QUESTIONS) },
      () => { /* Other search results are still available if the match chunk fails to load. */ },
    )
    return () => { active = false }
  }, [open, matchQuestions.length])

  const hits = useMemo<SearchHit[]>(() => {
    const q = query.trim().toLowerCase()
    const results: SearchHit[] = []

    if (scope === 'all' || scope === 'handbook') {
      for (const card of HANDBOOK_CARDS) {
        const hay = [card.id, card.title, card.summary, ...card.segments.map((s) => s.text), ...card.pitfallNotes,
          ...(card.topics ?? []), ...(card.angleRows ?? []).map((row) => row.zhCue),
        ].join(' ').replace(/`/g, '').toLowerCase()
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
      for (const note of [EXAM_SELF_CHECK, ...STUDY_NOTES]) {
        const hay = `${note.title} ${note.category} ${note.summary} ${note.points
          .map((p) => `${p.label || ''} ${p.content}`)
          .join(' ')} ${(note.examples || []).join(' ')}`.replace(/`/g, '').toLowerCase()
        if (!q || hay.includes(q)) {
          results.push({
            id: `nt-${note.id}`,
            scope: 'notes',
            badge: note.category,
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

    if (scope === 'all' && q) {
      for (const item of matchQuestions) {
        if (`${item.code} ${item.title} ${item.promptBrief}`.toLowerCase().includes(q)) {
          results.push({
            id: `match-${item.id}`,
            scope: 'match',
            badge: '素材搭配',
            title: `${item.code} · ${item.title}`,
            snippet: item.promptBrief,
            onSelect: () => {
              onOpenChange(false)
              onNavigate('match', item.id)
            },
          })
        }
      }
    }

    if (scope === 'drills' || (scope === 'all' && q)) {
      for (const card of SPECIALTY_FLASHCARDS) {
        const answer = card.template.replace(/[{}]/g, '')
        const hay = `${card.id} ${card.title} ${card.subGroupLabel} ${card.promptZh} ${answer} ${card.hint}`.toLowerCase()
        if (!q || hay.includes(q)) {
          results.push({
            id: card.id,
            scope: 'drills',
            badge: card.deck === 'drills-partB' ? '大作文专项' : '小作文专项',
            title: card.title,
            snippet: card.promptZh,
            onSelect: () => {
              onOpenChange(false)
              onNavigate('recite', undefined, { flashcard: card.id, autostart: '1' })
            },
          })
        }
      }
    }

    return scope === 'all' && !q ? results.slice(0, 30) : results
  }, [query, scope, matchQuestions, onNavigate, onOpenChange, onOpenQuickCard])

  const scopes: Array<{ key: SearchScope; label: string }> = [
    { key: 'all', label: '全部' },
    { key: 'handbook', label: '模具与视角' },
    { key: 'drills', label: '40+30语料' },
    { key: 'notes', label: '实用手记' },
    { key: 'exams', label: '17年真题' },
  ]

  const selectHit = (hit: SearchHit) => {
    selected.current = true
    hit.onSelect()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="p-0" aria-describedby="search-keys"
        onOpenAutoFocus={(event) => {
          event.preventDefault()
          opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
          selected.current = false
          input.current?.focus()
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault()
          if (!selected.current) opener.current?.focus({ preventScroll: true })
        }}>
        <DialogHeader className="py-2.5">
          <div className="flex items-center gap-2 flex-1">
            <Search className="h-4 w-4 text-[var(--ink3)] shrink-0" />
            <Input
              ref={input}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="搜索关键词"
              placeholder="搜模具、搭配、语料、手记或真题"
              onKeyDown={(event) => {
                if (event.nativeEvent.isComposing || event.keyCode === 229 || event.ctrlKey || event.metaKey || event.altKey) return
                if (event.key === 'Enter' && hits[0]) {
                  event.preventDefault()
                  if (!event.repeat) selectHit(hits[0])
                } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                  const selector = event.key === 'ArrowDown' ? 'button:first-child' : 'button:last-child'
                  const target = results.current?.querySelector<HTMLButtonElement>(selector)
                  if (!target) return
                  event.preventDefault()
                  target.focus()
                }
              }}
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
              aria-pressed={scope === s.key}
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

        <p id="search-keys" className="px-4 pt-2 text-xs text-[var(--ink2)]">↑ ↓ 选择 · Enter 打开</p>
        <div ref={results} className="max-h-[58dvh] overflow-y-auto divide-y divide-[var(--line)]"
          onKeyDown={(event) => {
            if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
            if (!(event.target instanceof HTMLButtonElement)) return
            event.preventDefault()
            const next = event.key === 'ArrowDown' ? event.target.nextElementSibling : event.target.previousElementSibling
            if (next instanceof HTMLButtonElement) next.focus()
            else if (event.key === 'ArrowUp') input.current?.focus()
          }}>
          {hits.length === 0 ? (
            <div className="py-12 text-center text-sm text-[var(--ink3)]">
              没有找到匹配「{query}」的素材，换个关键词试试
            </div>
          ) : (
            hits.map((hit) => (
              <button
                key={hit.id}
                type="button"
                onClick={() => selectHit(hit)}
                className="flex w-full items-start justify-between gap-3 px-4 py-3 text-left hover:bg-[var(--surface2)]/55 focus-visible:bg-[var(--method-soft)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--method)] transition-colors cursor-pointer"
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex min-w-0 items-center gap-2">
                    <Badge
                      variant={hit.scope === 'handbook' || hit.scope === 'notes' ? 'method' : 'accent'}
                    >
                      {(hit.scope === 'handbook' || hit.scope === 'notes') && (
                        <BookOpen className="h-3 w-3" />
                      )}
                      {hit.scope === 'drills' && <Layers className="h-3 w-3" />}
                      {hit.scope === 'exams' && <FileText className="h-3 w-3" />}
                      {hit.scope === 'match' && <Puzzle className="h-3 w-3" />}
                      {hit.badge}
                    </Badge>
                    <span className="min-w-0 truncate text-sm font-semibold text-[var(--ink)]">{hit.title}</span>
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
