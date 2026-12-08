import { useState } from 'react'
import { Bookmark, Copy, Check, Eye, EyeOff, ArrowUpRight, Layers } from 'lucide-react'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ColorifiedSegments } from '@/components/ColorifiedText'
import { HANDBOOK_CARDS } from '@/data/handbook-cards'
import { useStudyStore } from '@/store/useStudyStore'
import type { HandbookCard } from '@/types/content'
import type { TabKey } from '@/lib/useHashRoute'

interface HandbookQuickSheetProps {
  cardId: string | null
  onClose: () => void
  onNavigate: (tab: TabKey, param?: string, query?: Record<string, string>) => void
}

export function HandbookQuickSheet({ cardId, onClose, onNavigate }: HandbookQuickSheetProps) {
  const card: HandbookCard | undefined = HANDBOOK_CARDS.find((c) => c.id === cardId)
  const starredIds = useStudyStore((s) => s.starredIds)
  const toggleStar = useStudyStore((s) => s.toggleStar)

  const [selfTest, setSelfTest] = useState(false)
  const [revealed, setRevealed] = useState<Record<number, boolean>>({})
  const [copied, setCopied] = useState(false)

  const siblings = card
    ? HANDBOOK_CARDS.filter((c) => c.section === card.section && c.id !== card.id).slice(0, 4)
    : []

  const handleCopy = () => {
    if (!card) return
    const plain = card.segments.map((s) => s.text).join('')
    navigator.clipboard?.writeText(plain).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    })
  }

  return (
    <Sheet open={Boolean(cardId)} onOpenChange={(open) => !open && onClose()}>
      <SheetContent>
        {card ? (
          <>
            <SheetHeader>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={card.part === 'partB' ? 'method' : 'accent'}>
                  {card.id} · {card.part === 'partB' ? 'Part B 大作文' : 'Part A 小作文'}
                </Badge>
                <span className="text-xs text-[var(--ink3)]">{card.section}</span>
              </div>
              <SheetTitle className="mt-1">{card.title}</SheetTitle>
            </SheetHeader>

            <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs sm:text-sm text-[var(--ink2)]">{card.summary}</p>
                <div className="flex items-center gap-1.5">
                  <Button
                    size="sm"
                    variant={selfTest ? 'default' : 'outline'}
                    onClick={() => {
                      setSelfTest((v) => !v)
                      setRevealed({})
                    }}
                  >
                    {selfTest ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                    {selfTest ? '显示全部' : '遮罩自测'}
                  </Button>
                  <Button size="sm" variant="outline" onClick={handleCopy}>
                    {copied ? <Check className="h-3.5 w-3.5 text-[var(--ok)]" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? '已复制' : '复制骨架'}
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => toggleStar(card.id)}
                    aria-label="收藏模具卡"
                  >
                    <Bookmark
                      className={
                        starredIds.includes(card.id)
                          ? 'h-4 w-4 fill-[var(--warn)] text-[var(--warn)]'
                          : 'h-4 w-4'
                      }
                    />
                  </Button>
                </div>
              </div>

              <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)]/60 p-4">
                <ColorifiedSegments
                  segments={card.segments}
                  selfTest={selfTest}
                  revealedKeys={revealed}
                  onToggleKey={(idx) => setRevealed((r) => ({ ...r, [idx]: !r[idx] }))}
                />
              </div>

              {card.benchmarkEssay && card.benchmarkEssay.length > 0 && (
                <div className="rounded-xl border border-[var(--warn)]/30 bg-[var(--warn-soft)]/50 p-3.5">
                  <div className="text-xs font-semibold text-[var(--warn)] mb-1.5">
                    {card.benchmarkTitle || '实战标杆范例'}
                  </div>
                  <div className="space-y-2 reading-prose text-sm text-[var(--ink)]">
                    {card.benchmarkEssay.map((p, i) => (
                      <p key={i} className="whitespace-pre-line">
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {card.pitfallNotes.length > 0 && (
                <div className="rounded-xl border border-[var(--trap)]/25 bg-[var(--trap-soft)]/55 p-3.5">
                  <div className="text-xs font-semibold text-[var(--trap)] mb-1.5">考场排雷锚点</div>
                  <ul className="space-y-1 text-xs sm:text-sm text-[var(--ink2)] list-disc pl-4">
                    {card.pitfallNotes.map((note, i) => (
                      <li key={i}>{note}</li>
                    ))}
                  </ul>
                </div>
              )}

              {siblings.length > 0 && (
                <div>
                  <div className="text-xs font-medium text-[var(--ink3)] mb-2 flex items-center gap-1">
                    <Layers className="h-3.5 w-3.5" /> 同节关联模具
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {siblings.map((sib) => (
                      <button
                        key={sib.id}
                        type="button"
                        onClick={() => {
                          onClose()
                          setTimeout(
                            () =>
                              onNavigate('study', undefined, {
                                part: sib.part,
                                card: sib.id,
                              }),
                            50
                          )
                        }}
                        className="rounded-lg border border-[var(--line)] bg-[var(--surface2)] px-2.5 py-1 text-xs text-[var(--ink2)] hover:text-[var(--ink)] cursor-pointer"
                      >
                        {sib.id} · {sib.title}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--line)] px-4 py-3 sm:px-5 bg-[var(--surface2)]/40">
              {card.deckRef ? (
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => {
                    onClose()
                    onNavigate('recite', undefined, { deck: card.deckRef! })
                  }}
                >
                  去背这组闪卡
                </Button>
              ) : (
                <span />
              )}
              <Button
                size="sm"
                onClick={() => {
                  onClose()
                  onNavigate('study', undefined, { part: card.part, card: card.id })
                }}
              >
                在手册中打开 <ArrowUpRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </>
        ) : null}
      </SheetContent>
    </Sheet>
  )
}
