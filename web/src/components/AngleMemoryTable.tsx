import { InlinePhrase } from '@/components/ColorifiedText'
import type { AngleMemoryRow, AngleSlotKey } from '@/types/content'

export const SLOT_COLORS: Record<AngleSlotKey, string> = {
  '句2 特质': 'bg-[var(--method-soft)]/70 text-[var(--method-ink)]',
  '句3 赋能': 'bg-[var(--ok-soft)]/75 text-[var(--ink)]',
  '插件A·受限': 'bg-[var(--warn-soft)] text-[var(--warn)]',
  '插件B·动力': 'bg-[var(--accent-soft)]/70 text-[var(--accent-ink)]',
  '插件B·定位': 'bg-[var(--accent-soft)]/70 text-[var(--accent-ink)]',
  '尾段·平衡': 'bg-[var(--trap-soft)] text-[var(--trap)]',
  '尾段②·目标': 'bg-[var(--method-soft)]/55 text-[var(--method-ink)]',
  '尾段②·举措': 'bg-[var(--trap-soft)] text-[var(--trap)]',
}

interface AngleMemoryTableProps {
  topics?: string[]
  rows: AngleMemoryRow[]
  selfTest: boolean
  revealed: Record<number, boolean>
  onToggle: (index: number) => void
}

export function AngleMemoryTable({ topics, rows, selfTest, revealed, onToggle }: AngleMemoryTableProps) {
  return (
    <div className="space-y-3">
      {topics?.length && (
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="mr-1 font-medium text-[var(--ink2)]">适用</span>
          {topics.map((topic) => <span key={topic} className="rounded-full bg-[var(--surface2)]/65 px-2.5 py-0.5">{topic}</span>)}
        </div>
      )}
      <dl className="divide-y divide-[var(--line)] rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3.5">
        {rows.map((row, index) => (
          <div key={row.enPhrase} className="grid min-w-0 gap-1.5 py-2.5 @min-[32rem]:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] @min-[32rem]:items-baseline @min-[32rem]:gap-4">
            <dt className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <span className={`rounded-sm px-1.5 py-0.5 text-[11px] font-semibold ${SLOT_COLORS[row.slot]}`}>{row.slot}</span>
              <span className="text-sm font-semibold text-[var(--ink)]">{row.zhCue}</span>
            </dt>
            <dd className="min-w-0 reading-prose">
              <InlinePhrase text={row.enPhrase} selfTest={selfTest} revealed={revealed[index]} onToggle={() => onToggle(index)} />
              {row.tip && (!selfTest || revealed[index]) && <span className="ml-2 text-xs text-[var(--ink2)]">{row.tip}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
