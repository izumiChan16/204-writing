import { ArrowRight, RotateCcw, X } from 'lucide-react'
import {
  CONCLUSION_OPTIONS, DRAWER_PHRASE_MAP, PLUGIN_OPTIONS,
  type DrawerPhraseId, type MatchConclusionChoice, type MatchPluginChoice,
} from '@/data/material-match'
import type { AngleSlotKey } from '@/types/content'
import { cn } from '@/lib/utils'
import { matchButton, matchOutline, matchPrimary } from './MatchControls'

const SLOT_ORDER: Record<AngleSlotKey, number> = {
  '句2 特质': 1,
  '句3 赋能': 2,
  '插件A·受限': 3,
  '插件B·动力': 4,
  '插件B·定位': 5,
  '尾段·平衡': 6,
  '尾段②·目标': 7,
  '尾段②·举措': 8,
}

const SLOT_SHORT: Record<AngleSlotKey, string> = {
  '句2 特质': '句2',
  '句3 赋能': '句3',
  '插件A·受限': '插件A',
  '插件B·动力': 'B·动力',
  '插件B·定位': 'B·定位',
  '尾段·平衡': '尾段·平衡',
  '尾段②·目标': '尾段②·目标',
  '尾段②·举措': '尾段②·举措',
}

interface MatchSelectionProps {
  selected: ReadonlySet<DrawerPhraseId>
  plugin: MatchPluginChoice | null
  conclusion: MatchConclusionChoice | null
  revealed: boolean
  canAdvance: boolean
  onRemove: (id: DrawerPhraseId) => void
  onClear: () => void
  onPlugin: (id: MatchPluginChoice) => void
  onConclusion: (id: MatchConclusionChoice) => void
  onReveal: () => void
  onRetry: () => void
  onNext: () => void
}

interface StructureChoicesProps<T extends string> {
  label: string
  options: Array<{ id: T; label: string; cue: string }>
  value: T | null
  onChoose: (id: T) => void
}

function StructureChoices<T extends string>({ label, options, value, onChoose }: StructureChoicesProps<T>) {
  return (
    <fieldset className="flex min-w-0 flex-wrap gap-1">
      <legend className="mb-1 text-xs font-semibold text-[var(--ink2)]">{label} <span className="ml-0.5 font-normal">· 选填</span></legend>
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          title={option.cue}
          aria-pressed={value === option.id}
          onClick={() => onChoose(option.id)}
          className={cn(matchOutline, 'min-h-8 px-1.5 aria-pressed:border-[var(--method)]/55 aria-pressed:bg-[var(--method-soft)] aria-pressed:text-[var(--method-ink)]')}
        >
          {option.label}
        </button>
      ))}
    </fieldset>
  )
}

export function MatchSelection({
  selected, plugin, conclusion, revealed, canAdvance, onRemove, onClear, onPlugin,
  onConclusion, onReveal, onRetry, onNext,
}: MatchSelectionProps) {
  return (
    <section aria-labelledby="match-selection-title" className="paper-card order-3 space-y-2.5 px-3 py-2.5 sm:px-4">
      <div className="flex min-h-7 flex-wrap items-center gap-x-1.5 gap-y-0.5">
        <h2 id="match-selection-title" className="font-editorial text-sm font-bold text-[var(--ink)]">已选词条</h2>
        <span aria-live="polite" className="text-xs font-semibold text-[var(--accent-ink)] tabular-nums">已选 {selected.size} 条</span>
        {!revealed && (
          <>
            <span className="text-[11px] text-[var(--ink2)]">中段 3–4 条 + 尾段 1–3 条</span>
            {selected.size > 0 && <button type="button" onClick={onClear} className={cn(matchButton, 'ml-auto min-h-7 px-1 text-[var(--ink2)] hover:text-[var(--accent-ink)]')}>清空</button>}
          </>
        )}
      </div>
      {selected.size ? (
        <ul className="flex max-h-32 flex-wrap gap-1 overflow-y-auto p-0.5">
          {[...selected]
            .sort((a, b) => SLOT_ORDER[DRAWER_PHRASE_MAP[a].slot] - SLOT_ORDER[DRAWER_PHRASE_MAP[b].slot])
            .map((id) => {
              const phrase = DRAWER_PHRASE_MAP[id]
              const label = phrase.drawerId === 'B-C-01'
                ? `${SLOT_SHORT[phrase.slot]} · ${phrase.zhCue}`
                : `${SLOT_SHORT[phrase.slot]} · ${phrase.badgeLabel} ${phrase.zhCue}`
              const classes = 'inline-flex min-h-8 items-center gap-1 rounded-lg bg-[var(--accent-soft)] px-1.5 text-left text-[calc(11px*var(--font-scale))] font-semibold leading-snug text-[var(--accent-ink)]'
              return (
                <li key={id}>
                  {revealed ? <span className={classes}>{label}</span> : (
                    <button type="button" aria-label={`移除${label}`} onClick={() => onRemove(id)} className={cn(classes, 'cursor-pointer hover:bg-[var(--surface2)] focus-visible:outline-2 focus-visible:outline-[var(--method)]')}>
                      {label}<X className="size-3 shrink-0" aria-hidden="true" />
                    </button>
                  )}
                </li>
              )
            })}
        </ul>
      ) : (
        <p className="text-xs leading-snug text-[var(--ink2)]">{revealed ? '本次直接查看了参考搭配' : '在 1–5 中段抽屉与 6 尾段词库中按骨架顺序点选'}</p>
      )}
      {!revealed && (
        <div className="space-y-2 border-t border-[var(--line)] pt-2">
          <StructureChoices label="中段插件" options={PLUGIN_OPTIONS} value={plugin} onChoose={onPlugin} />
          <StructureChoices label="尾段收尾" options={CONCLUSION_OPTIONS} value={conclusion} onChoose={onConclusion} />
        </div>
      )}
      <div className="hidden gap-2 border-t border-[var(--line)] pt-2.5 lg:flex">
        <button type="button" onClick={revealed ? onRetry : onReveal} className={cn(revealed ? matchOutline : matchPrimary, 'min-h-10 flex-1')}>
          {revealed ? '再选一次' : '揭晓参考搭法'}
        </button>
        <button type="button" onClick={onNext} disabled={!canAdvance} className={cn(revealed ? matchPrimary : matchOutline, 'min-h-10')}>
          下一题 {revealed && <ArrowRight aria-hidden="true" className="size-3.5" />}
        </button>
      </div>
    </section>
  )
}

type MatchMobileActionsProps = Pick<MatchSelectionProps, 'plugin' | 'conclusion' | 'revealed' | 'canAdvance' | 'onReveal' | 'onRetry' | 'onNext'> & {
  selectedCount: number
}

export function MatchMobileActions({ selectedCount, plugin, conclusion, revealed, canAdvance, onReveal, onRetry, onNext }: MatchMobileActionsProps) {
  const summary = [
    PLUGIN_OPTIONS.find(({ id }) => id === plugin)?.shortLabel,
    CONCLUSION_OPTIONS.find(({ id }) => id === conclusion)?.shortLabel,
  ].filter(Boolean).join(' · ')

  return (
    <div aria-label="搭配操作" role="group" className="sticky bottom-[calc(66px+env(safe-area-inset-bottom))] z-20 flex items-center justify-between gap-2 rounded-2xl border border-[var(--line)] bg-[var(--surface)]/95 px-3 py-2 shadow-md backdrop-blur-md lg:hidden">
      {revealed ? (
        <button type="button" onClick={onRetry} className={cn(matchButton, 'min-h-10 text-[var(--ink2)] hover:bg-[var(--surface2)]')}>
          <RotateCcw className="size-3.5" aria-hidden="true" /> 重选本题
        </button>
      ) : (
        <div className="min-w-0">
          <p className="text-sm font-bold leading-tight text-[var(--ink)] tabular-nums">已选 {selectedCount} 条</p>
          {summary && <p className="mt-0.5 text-[11px] leading-snug text-[var(--ink2)]">{summary}</p>}
        </div>
      )}
      <button type="button" onClick={revealed ? onNext : onReveal} disabled={revealed && !canAdvance} className={cn(matchPrimary, 'min-h-10 shrink-0 px-3.5 text-sm')}>
        {revealed ? <>下一题 <ArrowRight aria-hidden="true" className="size-4" /></> : '揭晓参考搭法'}
      </button>
    </div>
  )
}
