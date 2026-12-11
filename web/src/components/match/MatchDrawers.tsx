import { Check, ChevronDown, Eye } from 'lucide-react'
import { SLOT_COLORS } from '@/components/AngleMemoryTable'
import {
  BODY_SPINE_CUES, DRAWER_GROUPS, DRAWER_PHRASE_MAP,
  type DrawerPhraseEntry, type DrawerPhraseId, type MatchPluginChoice, type MaterialMatchQuestion,
} from '@/data/material-match'
import type { AngleSlotKey, FlashcardAngleId } from '@/types/content'
import { cn } from '@/lib/utils'
import { matchButton, matchPill, matchSegment } from './MatchControls'

interface MatchDrawersProps {
  question: MaterialMatchQuestion
  activeDrawer: FlashcardAngleId
  onDrawerChange: (id: FlashcardAngleId) => void
  selected: ReadonlySet<DrawerPhraseId>
  selectedPlugin: MatchPluginChoice | null
  seen: ReadonlySet<DrawerPhraseId>
  chineseOnly: boolean
  inspecting: boolean
  showSpine: boolean
  onToggleSpine: () => void
  onTogglePhrase: (id: DrawerPhraseId) => void
}

interface DrawerBand {
  id: string
  badge: string
  badgeClass: string
  frame: string
  pluginTag?: MatchPluginChoice
  phrases: DrawerPhraseEntry[]
  perCardCue?: boolean
}

const CARD_FRAME_CUES: Partial<Record<AngleSlotKey, { label: string; frame: string }>> = {
  '插件B·动力': { label: '句4 动力', frame: '___ prompt(s) ...' },
  '插件B·定位': { label: '句5 定位', frame: 'treat ... as ___' },
}

function buildDrawerBands(phrases: DrawerPhraseEntry[]): DrawerBand[] {
  const bySlot = (slot: AngleSlotKey) => phrases.filter((phrase) => phrase.slot === slot)
  const conclusionPhrase = phrases.find((phrase) => phrase.slot === '尾段②·举措' || phrase.slot === '尾段③·平衡')
  const isBalance = conclusionPhrase?.slot === '尾段③·平衡'

  return [
    {
      id: 's2',
      badge: '句2 特质',
      badgeClass: SLOT_COLORS['句2 特质'],
      frame: 'stand(s) out for its/their ___',
      phrases: bySlot('句2 特质'),
    },
    {
      id: 's3',
      badge: '句3 赋能',
      badgeClass: SLOT_COLORS['句3 赋能'],
      frame: 'This enables ... to ___',
      phrases: bySlot('句3 赋能'),
    },
    {
      id: 'pluginA',
      badge: '插件A · 对比受限',
      badgeClass: SLOT_COLORS['插件A·受限'],
      frame: 'rely heavily on ___',
      pluginTag: 'A',
      phrases: bySlot('插件A·受限'),
    },
    {
      id: 'pluginB',
      badge: '插件B · 双正向驱动',
      badgeClass: SLOT_COLORS['插件B·动力'],
      frame: '句4 动力 → 句5 定位',
      pluginTag: 'B',
      phrases: [...bySlot('插件B·动力'), ...bySlot('插件B·定位')],
      perCardCue: true,
    },
    ...(conclusionPhrase
      ? [{
          id: 'conclusion',
          badge: isBalance ? '尾段③ · 个人平衡' : '尾段② · 机构举措',
          badgeClass: SLOT_COLORS[conclusionPhrase.slot],
          frame: isBalance ? 'strike a balance between ___' : 'could provide ___ that cater to',
          phrases: [conclusionPhrase],
        }]
      : []),
  ]
}

export function MatchDrawers({
  question, activeDrawer, onDrawerChange, selected, selectedPlugin, seen, chineseOnly,
  inspecting, showSpine, onToggleSpine, onTogglePhrase,
}: MatchDrawersProps) {
  const drawer = DRAWER_GROUPS.find(({ id }) => id === activeDrawer) ?? DRAWER_GROUPS[0]
  const bands = buildDrawerBands(drawer.phrases)

  return (
    <div className="space-y-2.5">
      <div aria-label="五套素材抽屉" role="group" className="sticky top-14 z-10 grid grid-cols-5 gap-1 rounded-xl border border-[var(--line)] bg-[var(--surface2)] p-1 lg:static">
        {DRAWER_GROUPS.map((group) => {
          const count = [...selected].filter((id) => DRAWER_PHRASE_MAP[id].angleId === group.id).length
          return (
            <button
              key={group.id}
              type="button"
              aria-pressed={group.id === activeDrawer}
              aria-label={`视角${group.index} ${group.shortLabel}${count ? `，已选 ${count} 条` : ''}`}
              title={group.title}
              onClick={() => onDrawerChange(group.id)}
              className={cn(matchSegment, 'relative flex min-h-9 items-center justify-center gap-1 whitespace-nowrap aria-pressed:ring-1 aria-pressed:ring-[var(--line)]')}
            >
              <span className="tabular-nums">{group.index}</span>
              <span className="hidden sm:inline lg:hidden xl:inline">{group.shortLabel}</span>
              <span className="sm:hidden lg:inline xl:hidden">{group.mobileLabel}</span>
              {count > 0 && <span className="min-w-3.5 rounded-full bg-[var(--accent)] px-0.5 text-[10px] leading-[14px] text-[var(--surface)] tabular-nums">{count}</span>}
            </button>
          )
        })}
      </div>

      <section aria-labelledby="match-drawer-title" className="paper-card px-3 py-2.5 sm:px-4">
        <div className="flex items-center justify-between gap-1">
          <h2 id="match-drawer-title" className="font-editorial text-[calc(15px*var(--font-scale))] font-bold leading-snug text-[var(--ink)]">{drawer.title}</h2>
          <button
            type="button"
            aria-expanded={showSpine}
            aria-controls="match-spine"
            onClick={onToggleSpine}
            className={cn(matchButton, 'shrink-0 px-1.5 text-[var(--method-ink)] hover:bg-[var(--method-soft)]/65')}
          >
            6 词脊椎口诀 <ChevronDown className={cn('size-3.5', showSpine && 'rotate-180')} aria-hidden="true" />
          </button>
        </div>
        <div className="flex flex-wrap gap-1">
          {drawer.topics.map((topic) => <span key={topic} className={cn(matchPill, 'bg-[var(--surface2)]/70 font-medium text-[var(--ink2)]')}>{topic}</span>)}
        </div>
        <ul id="match-spine" hidden={!showSpine} className={cn('mt-2 grid gap-1.5 border-t border-[var(--line)] pt-2 sm:grid-cols-2 xl:grid-cols-3', !showSpine && 'hidden')}>
          {BODY_SPINE_CUES.map(({ step, verb, note }) => (
            <li key={step} className="rounded-md bg-[var(--method-soft)]/55 px-2 py-1 text-xs text-[var(--ink2)]">
              <span className="mr-1.5 font-semibold text-[var(--method-ink)]">{step} · {note}</span>
              <span lang="en" className="font-english block text-[calc(12px*var(--font-scale))] font-semibold text-[var(--ink)]">{verb}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="space-y-2.5">
        {bands.map((band) => {
          const isMatchedPlugin = Boolean(!inspecting && selectedPlugin && band.pluginTag === selectedPlugin)
          const isOtherPlugin = Boolean(!inspecting && selectedPlugin && band.pluginTag && band.pluginTag !== selectedPlugin)
          const singleRow = band.phrases.length === 1
          return (
            <section
              key={band.id}
              aria-label={band.badge}
              className={cn(
                'space-y-1.5 rounded-xl transition-opacity',
                isMatchedPlugin && 'border-l-[3px] border-[var(--method)] pl-2',
                isOtherPlugin && 'opacity-70 hover:opacity-100',
              )}
            >
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <h3 className={cn(matchPill, band.badgeClass)}>{band.badge}</h3>
                <span lang="en" className="font-english text-[11px] leading-snug text-[var(--ink3)]">{band.frame}</span>
              </div>
              <div className={cn('grid gap-1.5 sm:gap-2.5', !singleRow && 'sm:grid-cols-2')}>
                {band.phrases.map((phrase) => {
                  const chosen = selected.has(phrase.id)
                  const showEnglish = inspecting || !chineseOnly || seen.has(phrase.id)
                  const core = inspecting && question.corePhrases.includes(phrase.id)
                  const borrow = inspecting && question.acceptablePhrases.includes(phrase.id)
                  const cardCue = band.perCardCue ? CARD_FRAME_CUES[phrase.slot] : undefined
                  const className = cn(
                    'min-h-14 min-w-0 rounded-xl border px-2.5 py-2 text-left sm:px-3',
                    chosen ? 'border-[var(--accent)] bg-[var(--accent-soft)]/35 shadow-xs' : 'border-[var(--line)] bg-[var(--surface)]',
                  )
                  const content = (
                    <>
                      {cardCue && (
                        <span className="mb-1 flex flex-wrap items-center gap-1.5 text-[11px] leading-none">
                          <span className="rounded bg-[var(--surface2)] px-1.5 py-0.5 font-semibold text-[var(--ink2)]">{cardCue.label}</span>
                          <span lang="en" className="font-english text-[var(--ink3)]">{cardCue.frame}</span>
                        </span>
                      )}
                      <span className="flex items-start justify-between gap-2">
                        <span className="text-[calc(14px*var(--font-scale))] font-semibold leading-snug text-[var(--ink)]">{phrase.zhCue}</span>
                        <span aria-hidden="true" className={cn('mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border', chosen ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--surface)]' : 'border-[var(--ink3)]/55')}>
                          {chosen && <Check className="size-3" strokeWidth={2.7} />}
                        </span>
                      </span>
                      {showEnglish ? (
                        <>
                          <span lang="en" className="font-english mt-0.5 block break-words text-[calc(13px*var(--font-scale))] leading-snug text-[var(--ink2)]">{phrase.enPhrase}</span>
                          {phrase.tip && <span className="mt-0.5 block text-[calc(11px*var(--font-scale))] leading-snug text-[var(--ink2)]">{phrase.tip}</span>}
                        </>
                      ) : (
                        <span className="mt-0.5 inline-flex items-center gap-1 rounded bg-[var(--surface2)]/75 px-1.5 py-0.5 text-[11px] leading-snug text-[var(--ink2)]">
                          <Eye className="size-3" aria-hidden="true" /> 点选后显示英文
                        </span>
                      )}
                      {(core || borrow || (inspecting && chosen)) && (
                        <span className="mt-1 flex flex-wrap gap-1">
                          {core && <span className={cn(matchPill, 'bg-[var(--method-soft)] text-[var(--method-ink)]')}>主力推荐</span>}
                          {borrow && <span className={cn(matchPill, 'bg-[var(--ok-soft)] text-[var(--ink)]')}>可借用</span>}
                          {chosen && <span className={cn(matchPill, 'bg-[var(--accent-soft)] text-[var(--accent-ink)]')}>已选</span>}
                        </span>
                      )}
                    </>
                  )
                  return inspecting ? (
                    <div key={phrase.id} className={className}>{content}</div>
                  ) : (
                    <button
                      key={phrase.id}
                      type="button"
                      aria-pressed={chosen}
                      onClick={() => onTogglePhrase(phrase.id)}
                      className={cn(className, 'cursor-pointer transition-colors hover:border-[var(--accent)]/70 hover:bg-[var(--accent-soft)]/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--method)]')}
                    >
                      {content}
                    </button>
                  )
                })}
              </div>
            </section>
          )
        })}
      </div>
      <p className="hidden px-0.5 text-[11px] leading-snug text-[var(--ink2)] lg:block">快捷键 · 1–5 切抽屉 · Enter 揭晓/下一题 · ← / → 切题</p>
    </div>
  )
}
