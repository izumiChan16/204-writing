import { useRef, useState } from 'react'
import { Bookmark, ArrowUpRight } from 'lucide-react'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { HandbookCardContent } from '@/components/HandbookCardContent'
import { HANDBOOK_CARDS } from '@/data/handbook-cards'
import { useStudyStore } from '@/store/useStudyStore'
import { cn } from '@/lib/utils'
import type { Navigate } from '@/lib/useHashRoute'

interface HandbookQuickSheetProps {
  cardId: string | null
  onClose: () => void
  onNavigate: Navigate
}

export function HandbookQuickSheet({ cardId, onClose, onNavigate }: HandbookQuickSheetProps) {
  const card = HANDBOOK_CARDS.find((item) => item.id === cardId)
  const starred = useStudyStore((state) => cardId !== null && state.starredIds.includes(cardId))
  const toggleStar = useStudyStore((state) => state.toggleStar)
  const [selfTest, setSelfTest] = useState(false)
  const opener = useRef<HTMLElement | null>(null)
  const navigating = useRef(false)
  if (!card) return null

  const siblings = HANDBOOK_CARDS.filter((item) => item.section === card.section && item.id !== card.id).slice(0, 4)
  const openInHandbook = (id: string, part: string) => {
    navigating.current = true
    onClose()
    onNavigate('study', undefined, { part, card: id })
  }

  return (
    <Sheet open onOpenChange={(open) => !open && onClose()}>
      <SheetContent aria-describedby={undefined}
        onOpenAutoFocus={() => {
          opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault()
          if (!navigating.current) opener.current?.focus({ preventScroll: true })
        }}>
        <SheetHeader>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink2)]">
            <span className="font-mono font-semibold">{card.id}</span><span>{card.section}</span>
          </div>
          <SheetTitle className="mt-1">{card.title}</SheetTitle>
        </SheetHeader>

        <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4 sm:px-5">
          <div className="flex items-center justify-between gap-2">
            <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold">
              自测遮罩 <Switch checked={selfTest} onCheckedChange={setSelfTest} />
            </label>
            <Button size="sm" variant="ghost" onClick={() => toggleStar(card.id)} aria-label="收藏模具卡" aria-pressed={starred}>
              <Bookmark className={cn('h-4 w-4', starred && 'fill-[var(--warn)] text-[var(--warn)]')} />
            </Button>
          </div>

          <HandbookCardContent card={card} selfTest={selfTest} onRecite={() => {
            navigating.current = true
            onClose()
            onNavigate('recite', undefined, { card: card.id, autostart: '1', from: 'study' })
          }} />

          {siblings.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {siblings.map((item) => (
                <Button key={item.id} size="sm" variant="outline" onClick={() => openInHandbook(item.id, item.part)} className="h-auto whitespace-normal text-left">
                  {item.title}
                </Button>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-end border-t border-[var(--line)] bg-[var(--surface2)]/35 px-4 py-3 sm:px-5">
          <Button size="sm" onClick={() => openInHandbook(card.id, card.part)}>
            在手册中打开 <ArrowUpRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
