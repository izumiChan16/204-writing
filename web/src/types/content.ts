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

export type AngleSlotKey =
  | '句2 特质'
  | '句3 赋能'
  | '插件A·受限'
  | '插件B·动力'
  | '插件B·定位'
  | '尾段·平衡'
  | '尾段②·目标'
  | '尾段②·举措'

export interface AngleMemoryRow {
  slot: AngleSlotKey
  zhCue: string
  enPhrase: string
  tip?: string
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
  topics?: string[]
  angleRows?: AngleMemoryRow[]
  benchmarkItems?: Array<{ tag: string; text: string }>
  pitfallNotes: string[]
  relatedAngles?: string[]
}

export type FlashcardDeckId = 'drills-partB' | 'drills-partA' | 'templates' | 'spelling'
export type FlashcardAngleId = 'B-A-01' | 'B-A-02' | 'B-A-03' | 'B-A-04' | 'B-A-05'
export type FlashcardSubGroup =
  | 'b-g1' | 'b-g2' | 'b-g3' | 'b-g4'
  | 'a-g1' | 'a-g2' | 'a-g3'
  | 'b-intro' | 'b-body' | 'a-shell'

export interface FlashcardItem {
  id: string
  deck: FlashcardDeckId
  title: string
  promptZh: string
  template: string
  hint: string
  sourceCardId?: string
  sourceCardIds?: string[]
  subGroup?: FlashcardSubGroup
  subGroupLabel?: string
  angleId?: FlashcardAngleId
  isSpelling?: boolean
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
