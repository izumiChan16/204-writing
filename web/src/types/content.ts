export type ErrorCategoryTag =
  | '[骨架/谓语]'
  | '[主谓/单复数]'
  | '[时态/语态]'
  | '[冠词]'
  | '[介词/搭配]'
  | '[词性]'
  | '[中式语序]'
  | '[拼写/标点]'

export interface ErrorCategoryMeta {
  tag: ErrorCategoryTag
  label: string
  commonPitfalls: string
  mnemonic: string
}

export interface GrammarErrorItem {
  id: string
  dateLabel: string
  sourceTitle: string
  tag: ErrorCategoryTag
  wrongSentence: string
  hint: string
  correctSentence: string
  rule: string
  clearedInDraft2: boolean
}

export interface ErrorCategoryStat {
  tag: ErrorCategoryTag
  label: string
  total: number
  uncleared: number
}

export interface WhitelistEntry {
  id: string
  label: string
  content: string
}

export interface WhitelistSection {
  title: string
  entries: WhitelistEntry[]
}

export interface WhitelistDay {
  dayLabel: string
  title: string
  sections: WhitelistSection[]
}

export interface ErrorsGeneratedData {
  syncedAt: string
  categories: ErrorCategoryMeta[]
  categoryStats: ErrorCategoryStat[]
  items: GrammarErrorItem[]
  whitelistDays: WhitelistDay[]
}

export interface SprintDayItem {
  day: number
  dayLabel: string
  date: string
  stage: string
  tasks: string
  draft1Done: string
  draft1Errors: string
  draft2Cleared: string
  estimatedScore: string
  reviewNotes: string
  completed: boolean
}

export interface ProgressGeneratedData {
  syncedAt: string
  completedDays: number
  currentDay: number
  totalDays: number
  days: SprintDayItem[]
}

export interface ExamTrapItem {
  id: string
  title: string
  years: string
  detail: string
}

export type PartBChartType = 'multi-bar' | 'pie' | 'trend' | 'table'

export type PartAFunctionType =
  | '邀请与活动通知'
  | '建议、推荐与介绍'
  | '计划汇报与征询'
  | '社交感谢与回复'
  | '道歉与改期'
  | '投诉与求解决'

export interface ExamPartAModel {
  metaTitle: string
  toneLabel: string
  signature: string
  paragraphs: string[]
}

export interface ExamPartBModel {
  metaTitle: string
  paragraphs: string[]
  reuseTags: string[]
}

export interface ExamYearEntry {
  year: number
  isKeyExam: boolean
  partA: {
    genreAndRecipient: string
    keyPoints: string
    toneAndSignature: string
    pitfallAndSchedule: string
    functionType: PartAFunctionType
    model: ExamPartAModel
  }
  partB: {
    topicTitle: string
    chartTypeLabel: string
    chartCategory: PartBChartType
    recommendedAngles: string
    pitfallAndSchedule: string
    model: ExamPartBModel
  }
}

export interface ExamsGeneratedData {
  syncedAt: string
  examTraps: ExamTrapItem[]
  exams: ExamYearEntry[]
}

export type SegmentRole = 'verb' | 'chunk' | 'data' | 'trap' | 'connector'

export interface HandbookSegment {
  text: string
  role?: SegmentRole
  maskable?: boolean
}

export interface HandbookCard {
  id: string
  part: 'partB' | 'partA'
  section: string
  title: string
  badge: string
  years: number[]
  summary: string
  segments: HandbookSegment[]
  benchmarkTitle?: string
  benchmarkEssay?: string[]
  pitfallNotes: string[]
  relatedAngles?: string[]
  deckRef?: string
}

export type FlashcardDeckId =
  | 'partB-intro'
  | 'partB-body'
  | 'partB-angles'
  | 'partA-core'
  | 'spelling'

export interface FlashcardItem {
  id: string
  deck: FlashcardDeckId
  title: string
  promptZh: string
  template: string
  hint: string
  sourceCardId?: string
  isSpelling?: boolean
}

export interface JudgeDrillItem {
  id: string
  category: '审题/数据' | '语法骨架' | '搭配/词性' | '格式/文风'
  statement: string
  isCorrect: boolean
  highlightPhrase: string
  explanation: string
  relatedCardId: string
}

export interface ExamChartData {
  year: number
  type: 'multi-bar' | 'pie' | 'trend-bar' | 'trend-line' | 'dual-line' | 'table'
  titleZh: string
  unit: string
  subtitle?: string
  warningBanner?: string
  labels?: string[]
  series: { key: string; name: string; color: string; yAxisId?: 'left' | 'right' }[]
  data: Record<string, string | number>[]
  tableHeaders?: string[]
  tableRows?: { group: string; values: string[] }[]
}
