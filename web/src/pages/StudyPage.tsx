import { useEffect, useState } from 'react'
import { Bookmark, ChevronDown } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { InlineBacktickText } from '@/components/ColorifiedText'
import { HandbookCardContent } from '@/components/HandbookCardContent'
import { HANDBOOK_CARDS, TIME_SLICES_50MIN } from '@/data/handbook-cards'
import { EXAM_SELF_CHECK, STUDY_NOTES, STUDY_NOTE_CATEGORIES, type StudyNoteItem } from '@/data/study-notes'
import { useStudyStore } from '@/store/useStudyStore'
import { cn } from '@/lib/utils'
import type { HandbookCard } from '@/types/content'
import type { Navigate } from '@/lib/useHashRoute'

interface StudyPageProps {
  routeQuery: Record<string, string>
  onNavigate: Navigate
}

const TABS = [
  { id: 'partB', label: 'Part B 大作文' },
  { id: 'partA', label: 'Part A 小作文' },
  { id: 'notes', label: '实用手记' },
] as const

export function StudyPage({ routeQuery, onNavigate }: StudyPageProps) {
  const [section, setSection] = useState('全部')
  const [noteCategory, setNoteCategory] = useState('全部')
  const [selfTest, setSelfTest] = useState(false)
  const subTab = routeQuery.sub === 'notes' ? 'notes' : routeQuery.part === 'partA' ? 'partA' : 'partB'
  const markViewed = useStudyStore((state) => state.markHandbookViewed)

  useEffect(() => {
    if (routeQuery.card) {
      setSection('全部')
      markViewed(routeQuery.card)
    }
    if (routeQuery.note) setNoteCategory('全部')
    const target = routeQuery.note ? `note-${routeQuery.note}` : routeQuery.card ? `card-${routeQuery.card}` : null
    if (!target) return
    const frame = requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView({ block: 'start' }))
    return () => cancelAnimationFrame(frame)
  }, [routeQuery, markViewed])

  const cards = HANDBOOK_CARDS.filter((card) => card.part === subTab)
  const sections = ['全部', ...new Set(cards.map((card) => card.section))]
  const notes = STUDY_NOTES.filter((note) => noteCategory === '全部' || note.category === noteCategory)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-editorial text-xl font-bold sm:text-2xl">写作手册</h2>
        <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold">
          自测遮罩 <Switch checked={selfTest} onCheckedChange={setSelfTest} />
        </label>
      </div>

      <Tabs value={subTab} onValueChange={(value) => {
        setSection('全部')
        setNoteCategory('全部')
        onNavigate('study', undefined, value === 'notes' ? { sub: 'notes' } : { part: value })
      }}>
        <TabsList className="w-full sm:w-auto">
          {TABS.map((tab) => <TabsTrigger key={tab.id} value={tab.id}>{tab.label}</TabsTrigger>)}
        </TabsList>

        {subTab !== 'notes' && (
          <TabsContent value={subTab} className="space-y-4">
            <FilterPills options={sections} selected={section} onSelect={setSection} />
            {cards.filter((card) => section === '全部' || card.section === section).map((card) => (
              <HandbookCardItem key={card.id} card={card} selfTest={selfTest} highlighted={routeQuery.card === card.id} onNavigate={onNavigate} />
            ))}
          </TabsContent>
        )}

        <TabsContent value="notes" className="space-y-4">
          <ExamQuickReference selfTest={selfTest} openOnArrival={routeQuery.note === EXAM_SELF_CHECK.id} />
          <FilterPills options={['全部', ...STUDY_NOTE_CATEGORIES]} selected={noteCategory} onSelect={setNoteCategory} />
          {notes.map((note) => <StudyNote key={note.id} note={note} highlighted={routeQuery.note === note.id} selfTest={selfTest} />)}
        </TabsContent>
      </Tabs>
    </div>
  )
}

function FilterPills({ options, selected, onSelect }: { options: string[]; selected: string; onSelect: (value: string) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((option) => (
        <button key={option} type="button" aria-pressed={selected === option} onClick={() => onSelect(option)} className={cn(
          'cursor-pointer rounded-full border border-[var(--line)] px-3 py-1 text-xs font-medium transition-colors',
          selected === option ? 'bg-[var(--method)] text-[#fffdf9]' : 'bg-[var(--surface)] text-[var(--ink2)] hover:text-[var(--ink)]',
        )}>
          {option}
        </button>
      ))}
    </div>
  )
}

function ExamQuickReference({ selfTest, openOnArrival }: { selfTest: boolean; openOnArrival: boolean }) {
  const colors = ['bg-[var(--ink3)]', 'bg-[var(--accent)]', 'bg-[var(--method)]', 'bg-[var(--ok)]']
  return (
    <Card id={`note-${EXAM_SELF_CHECK.id}`} className="scroll-mt-20">
      <CardContent className="space-y-2">
        <h3 className="font-editorial text-base font-bold">考场 50 分钟</h3>
        <div className="flex h-1.5 overflow-hidden rounded-full" aria-hidden="true">
          {TIME_SLICES_50MIN.map((slice, index) => <span key={slice.step} className={colors[index]} style={{ flexGrow: slice.minutes, flexBasis: 0 }} />)}
        </div>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--ink2)]">
          {TIME_SLICES_50MIN.map((slice, index) => (
            <li key={slice.step} className="flex items-center gap-1.5">
              <span className={cn('h-1.5 w-1.5 rounded-full', colors[index])} aria-hidden="true" />
              <span>{slice.step} {slice.minutes} 分钟</span>
            </li>
          ))}
        </ul>
        <details key={String(openOnArrival)} open={openOnArrival} className="group border-t border-[var(--line)] pt-2">
          <summary className="flex w-fit cursor-pointer list-none items-center gap-1.5 text-xs font-semibold text-[var(--method-ink)] [&::-webkit-details-marker]:hidden">
            <ChevronDown className="h-3.5 w-3.5 transition-transform group-open:rotate-180" />
            <span className="group-open:hidden">展开 4 步自检</span><span className="hidden group-open:inline">收起 4 步自检</span>
          </summary>
          <div className="mt-3 space-y-3">
            <ul className="grid gap-x-4 gap-y-1 text-xs text-[var(--ink2)] sm:grid-cols-2">
              {TIME_SLICES_50MIN.map((slice) => <li key={slice.step}><strong>{slice.step}</strong> {slice.detail}</li>)}
            </ul>
            <h4 className="text-sm font-semibold">交卷前 2 分钟</h4>
            <NotePoints points={EXAM_SELF_CHECK.points} selfTest={selfTest} />
          </div>
        </details>
      </CardContent>
    </Card>
  )
}

function NotePoints({ points, selfTest }: { points: StudyNoteItem['points']; selfTest: boolean }) {
  return (
    <ul className="divide-y divide-[var(--line)] text-sm leading-relaxed">
      {points.map((point, index) => (
        <li key={index} className="py-2 first:pt-0 last:pb-0">
          {point.label && <span className="mr-2 font-semibold text-[var(--ink2)]">{point.label}</span>}
          <InlineBacktickText text={point.content} selfTest={selfTest} />
        </li>
      ))}
    </ul>
  )
}

function StudyNote({ note, highlighted, selfTest }: { note: StudyNoteItem; highlighted: boolean; selfTest: boolean }) {
  return (
    <Card id={`note-${note.id}`} className={cn('scroll-mt-20', highlighted && 'ring-2 ring-[var(--accent)]')}>
      <CardHeader className="space-y-1.5 border-b border-[var(--line)]">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-editorial text-base font-bold">{note.title}</h3>
          <Badge>{note.category}</Badge>
        </div>
        <p className="text-sm text-[var(--ink2)]"><InlineBacktickText text={note.summary} selfTest={selfTest} /></p>
      </CardHeader>
      <CardContent className="space-y-3">
        <NotePoints points={note.points} selfTest={selfTest} />
        {note.examples?.map((example) => (
          <blockquote key={example} className="english-quote font-english reading-prose rounded-r-md">
            <InlineBacktickText text={example} selfTest={selfTest} />
          </blockquote>
        ))}
      </CardContent>
    </Card>
  )
}

function HandbookCardItem({ card, selfTest, highlighted, onNavigate }: {
  card: HandbookCard
  selfTest: boolean
  highlighted: boolean
  onNavigate: Navigate
}) {
  const starred = useStudyStore((state) => state.starredIds.includes(card.id))
  const toggleStar = useStudyStore((state) => state.toggleStar)

  return (
    <Card id={`card-${card.id}`} className={cn('scroll-mt-20', highlighted && 'ring-2 ring-[var(--accent)]')}>
      <CardHeader className="border-b border-[var(--line)] bg-[var(--surface2)]/35">
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink2)]">
              <span className="font-mono font-semibold">{card.id}</span><span>{card.section}</span>
            </div>
            <h3 className="font-editorial text-base font-bold sm:text-lg">{card.title}</h3>
          </div>
          <button type="button" aria-label="收藏模具卡" aria-pressed={starred} onClick={() => toggleStar(card.id)} className="cursor-pointer rounded-md p-1.5 hover:bg-[var(--surface)]">
            <Bookmark className={cn('h-4 w-4', starred && 'fill-[var(--warn)] text-[var(--warn)]')} />
          </button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3.5">
        <HandbookCardContent card={card} selfTest={selfTest} onRecite={() => onNavigate('recite', undefined, { card: card.id, autostart: '1', from: 'study' })} />
        {card.years.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {card.years.slice(0, 6).map((year) => (
              <button key={year} type="button" onClick={() => onNavigate('exams', String(year))} className="cursor-pointer rounded-md border border-[var(--line)] px-2 py-0.5 text-xs text-[var(--ink2)] hover:text-[var(--accent-ink)]">
                {year} 真题
              </button>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
